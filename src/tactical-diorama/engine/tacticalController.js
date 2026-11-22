import { useReducer, useMemo, useCallback, useEffect, useRef } from 'react';
import {
  FEET_PER_SQUARE,
  getCell,
  getDistanceFeet,
  getReachableTiles,
  findPath,
  getLineOfSightAndCover,
  coordKey,
} from './gridEngine.js';
import { resolveBiomeId, getTerrainTraits } from './biomeRegistry.js';
import { generateEncounterMap, findNearestValidSpawn } from './mapGenerator.js';
import { MOCK_ENCOUNTER } from './mockEncounter.js';

const STEP_HOP_MS = 180;

/**
 * Converts a D&D 5e speed value (e.g. 30 or "30 ft") into grid movement points (5 ft = 1 point).
 */
export function parseSpeedToMovePoints(speed = 30) {
  const feet =
    typeof speed === 'number'
      ? speed
      : parseInt(String(speed).replace(/[^0-9]/g, ''), 10) || 30;
  return Math.max(1, Math.floor(feet / FEET_PER_SQUARE));
}

/**
 * Rolls a standard D&D dice string like "1d8+3" or "1d6+2".
 * Doubles the number of rolled dice on a critical hit (nat 20).
 */
export function rollDiceFormula(formula = '1d6+2', isCrit = false, rng = Math.random) {
  const match = /^(\d+)d(\d+)\s*([+-]\s*\d+)?$/i.exec(String(formula).trim());
  if (!match) {
    return { total: isCrit ? 8 : 4, rolls: [4], modifier: 0, formula };
  }

  const baseCount = parseInt(match[1], 10);
  const sides = parseInt(match[2], 10);
  const modifier = match[3] ? parseInt(match[3].replace(/\s+/g, ''), 10) : 0;
  const diceCount = isCrit ? baseCount * 2 : baseCount;

  const rolls = [];
  let sum = 0;
  for (let i = 0; i < diceCount; i++) {
    const roll = Math.floor(rng() * sides) + 1;
    rolls.push(roll);
    sum += roll;
  }

  return {
    total: Math.max(1, sum + modifier),
    rolls,
    modifier,
    formula,
  };
}

/**
 * Default lightweight D&D 5e 1d20 attack resolver:
 * - Incorporates +2 AC for 'half' cover
 * - Handles Natural 20 critical hits and Natural 1 misses
 */
export function defaultResolveAttack({
  attacker,
  defender,
  weapon,
  cover = 'none',
  rng = Math.random,
}) {
  const d20 = Math.floor(rng() * 20) + 1;
  const isCrit = d20 === 20;
  const isCritMiss = d20 === 1;

  const toHitBonus = weapon?.toHit ?? weapon?.attackBonus ?? 4;
  const coverAcBonus = cover === 'half' ? 2 : cover === 'full' ? 5 : 0;
  const baseAc = defender?.ac ?? 12;
  const targetAc = baseAc + coverAcBonus;
  const totalAttack = d20 + toHitBonus;

  const hit = !isCritMiss && (isCrit || totalAttack >= targetAc);
  const damageFormula = weapon?.damage || '1d6+2';
  const damageRoll = hit
    ? rollDiceFormula(damageFormula, isCrit, rng)
    : { total: 0, rolls: [], modifier: 0, formula: damageFormula };

  const coverLabel = cover === 'half' ? ' (+2 Cover)' : '';
  const rollFormula = `d20(${d20}) + ${toHitBonus} = ${totalAttack} vs AC ${targetAc}${coverLabel}`;
  const outcomeLabel = hit
    ? `${isCrit ? 'CRIT! ' : 'HIT '}${damageRoll.total} dmg`
    : 'MISS';

  const summary = hit
    ? `${attacker?.name || 'Attacker'} hits ${defender?.name || 'Target'} with ${
        weapon?.name || 'Attack'
      }${isCrit ? ' (CRIT!)' : ''} [${rollFormula}] -> ${damageRoll.total} dmg!`
    : `${attacker?.name || 'Attacker'} misses ${defender?.name || 'Target'} with ${
        weapon?.name || 'Attack'
      } [${rollFormula}].`;

  return {
    d20,
    toHitBonus,
    totalAttack,
    baseAc,
    cover,
    coverAcBonus,
    targetAc,
    hit,
    isCrit,
    isCritMiss,
    damage: damageRoll.total,
    damageRolls: damageRoll.rolls,
    weaponName: weapon?.name || 'Attack',
    rollBreakdown: `${rollFormula} -> ${outcomeLabel}`,
    summary,
  };
}

/**
 * Normalizes an encounter object into a structured list of units and initial positions.
 */
export function normalizeEncounterUnits(encounter = MOCK_ENCOUNTER) {
  const rawUnits = [];

  if (Array.isArray(encounter?.units) && encounter.units.length > 0) {
    rawUnits.push(...encounter.units);
  } else {
    if (encounter?.player) {
      rawUnits.push({ ...encounter.player, team: 'ally', isEnemy: false });
    } else if (MOCK_ENCOUNTER?.player) {
      rawUnits.push({ ...MOCK_ENCOUNTER.player, team: 'ally', isEnemy: false });
    }
    if (Array.isArray(encounter?.companions)) {
      for (const comp of encounter.companions) {
        rawUnits.push({ ...comp, team: 'ally', isEnemy: false });
      }
    }
    const enemyList =
      encounter?.enemies ||
      encounter?.monsters ||
      encounter?.encounter?.monsters ||
      [];
    let enemyCounter = 1;
    enemyList.forEach((enemy) => {
      const copies = Math.max(1, Number(enemy?.count) || 1);
      for (let c = 0; c < copies; c++) {
        const suffix = copies > 1 ? ` ${c + 1}` : '';
        rawUnits.push({
          ...enemy,
          id:
            copies > 1
              ? `${enemy.monsterId || 'enemy'}_${enemyCounter}`
              : enemy.id || `${enemy.monsterId || 'enemy'}_${enemyCounter}`,
          name: `${enemy.name || 'Enemy'}${suffix}`,
          team: 'enemy',
          isEnemy: true,
        });
        enemyCounter += 1;
      }
    });
  }

  const units = rawUnits.map((u, idx) => {
    const isEnemy = Boolean(u.isEnemy || u.team === 'enemy' || u.monsterId);
    const weapons = u.weapons || u.actions || [];
    return {
      ...u,
      id: u.id || `unit_${idx + 1}`,
      team: isEnemy ? 'enemy' : 'ally',
      isEnemy,
      hp: u.hp ?? u.maxHp ?? 10,
      maxHp: u.maxHp ?? u.hp ?? 10,
      ac: u.ac ?? 12,
      speed: u.speed ?? 30,
      movePoints: parseSpeedToMovePoints(u.speed ?? 30),
      weapons,
      actions: u.actions || weapons,
    };
  });

  const positions = {};
  const fallbackCoords = [
    { x: 1, z: 6 },
    { x: 2, z: 5 },
    { x: 5, z: 4 },
    { x: 6, z: 7 },
    { x: 8, z: 3 },
    { x: 8, z: 6 },
  ];

  units.forEach((u, idx) => {
    const pos =
      encounter?.initialPositions?.[u.id] ||
      u.position ||
      fallbackCoords[idx % fallbackCoords.length];
    positions[u.id] = { x: pos.x, z: pos.z };
  });

  return { units, positions };
}

/**
 * Builds fresh per-unit turn resources (`remainingMovePoints` and `hasActed`) for a new round.
 */
export function buildRoundUnitTurnState(units = []) {
  const map = {};
  for (const u of units) {
    map[u.id] = {
      remainingMovePoints: u.hp > 0 ? parseSpeedToMovePoints(u.speed ?? 30) : 0,
      hasActed: u.hp <= 0,
    };
  }
  return map;
}

/**
 * Selects a unit's weapon for the requested mode ('melee' or 'ranged').
 */
export function getUnitWeaponForMode(unit, mode = 'melee') {
  const list = unit?.weapons || unit?.actions || [];
  if (list.length === 0) {
    return mode === 'ranged'
      ? { id: 'shortbow', name: 'Shortbow', type: 'ranged', range: 80, toHit: 4, damage: '1d6+2' }
      : { id: 'scimitar', name: 'Scimitar', type: 'melee', range: 5, toHit: 4, damage: '1d6+2' };
  }

  if (mode === 'ranged') {
    return (
      list.find((w) => w.type === 'ranged' || (w.range && w.range > 10)) ||
      list[list.length - 1]
    );
  }

  return (
    list.find((w) => w.type === 'melee' || !w.range || w.range <= 10) || list[0]
  );
}

/**
 * Pure Goblin AI turn planner using A* `findPath`.
 */
export function planGoblinAiTurn({
  goblin,
  units,
  unitPositions,
  grid,
  maxMovePoints = 6,
}) {
  const startPos = unitPositions[goblin.id];
  if (!startPos) {
    return { movePath: [], finalPos: startPos, targetId: null, weapon: null };
  }

  const allies = units.filter((u) => !u.isEnemy && u.hp > 0 && unitPositions[u.id]);
  if (allies.length === 0) {
    return { movePath: [], finalPos: startPos, targetId: null, weapon: null };
  }

  const occupiedSet = new Set();
  for (const u of units) {
    if (u.hp > 0 && u.id !== goblin.id && unitPositions[u.id]) {
      occupiedSet.add(coordKey(unitPositions[u.id].x, unitPositions[u.id].z));
    }
  }

  const meleeWeapon = getUnitWeaponForMode(goblin, 'melee');
  const candidateRanged = getUnitWeaponForMode(goblin, 'ranged');
  const hasRangedCapability =
    candidateRanged &&
    (candidateRanged.type === 'ranged' || (candidateRanged.range ?? 5) > 10);
  const rangedWeapon = hasRangedCapability ? candidateRanged : null;

  const findTargetFromPos = (pos) => {
    let bestAlly = null;
    let bestWeapon = null;
    let bestScore = -Infinity;

    for (const ally of allies) {
      const allyPos = unitPositions[ally.id];
      const dist = getDistanceFeet(pos, allyPos);
      const los = getLineOfSightAndCover(grid, pos, allyPos);
      if (!los.hasLOS) continue;

      if (dist <= (meleeWeapon.range || 5)) {
        const score = 100 - ally.hp;
        if (score > bestScore) {
          bestScore = score;
          bestAlly = ally;
          bestWeapon = meleeWeapon;
        }
      } else if (rangedWeapon && dist <= (rangedWeapon.range || 80)) {
        const coverPenalty = los.cover === 'half' ? 10 : 0;
        const score = 70 - dist * 0.5 - coverPenalty - ally.hp * 0.5;
        if (score > bestScore) {
          bestScore = score;
          bestAlly = ally;
          bestWeapon = rangedWeapon;
        }
      }
    }

    return bestAlly ? { target: bestAlly, weapon: bestWeapon } : null;
  };

  const reachable = getReachableTiles(grid, startPos, maxMovePoints, occupiedSet);
  const startCell = getCell(grid, startPos.x, startPos.z);
  const initialAttack = findTargetFromPos(startPos);

  const startInCover = getTerrainTraits(startCell?.terrain).cover === 'half';

  if (initialAttack && !startInCover) {
    const coverCandidates = reachable
      .filter((t) => getTerrainTraits(t.terrain).cover === 'half')
      .sort((a, b) => a.cost - b.cost);

    for (const coverTile of coverCandidates) {
      const pathToCover = findPath(grid, startPos, coverTile, occupiedSet);
      if (pathToCover.length > 0) {
        return {
          attackFirst: true,
          targetId: initialAttack.target.id,
          weapon: initialAttack.weapon,
          movePath: pathToCover,
          finalPos: { x: coverTile.x, z: coverTile.z },
        };
      }
    }
  }

  let bestCandidate = null;
  let bestCandidateScore = -Infinity;

  if (initialAttack) {
    bestCandidate = {
      pos: startPos,
      path: [],
      target: initialAttack.target,
      weapon: initialAttack.weapon,
    };
    bestCandidateScore = startInCover ? 45 : 15;
  }

  for (const tile of reachable) {
    const attackInfo = findTargetFromPos(tile);
    if (!attackInfo) continue;

    const path = findPath(grid, startPos, { x: tile.x, z: tile.z }, occupiedSet);
    if (path.length === 0) continue;

    const isHalfCoverTerrain = getTerrainTraits(tile.terrain).cover === 'half';
    const isMelee = attackInfo.weapon.id === meleeWeapon.id;
    const score = (isHalfCoverTerrain ? 50 : 20) + (isMelee ? 15 : 10) - tile.cost * 2;

    if (score > bestCandidateScore) {
      bestCandidateScore = score;
      bestCandidate = {
        pos: { x: tile.x, z: tile.z },
        path,
        target: attackInfo.target,
        weapon: attackInfo.weapon,
      };
    }
  }

  if (bestCandidate) {
    return {
      attackFirst: false,
      targetId: bestCandidate.target.id,
      weapon: bestCandidate.weapon,
      movePath: bestCandidate.path,
      finalPos: bestCandidate.pos,
    };
  }

  const nearestAlly = [...allies].sort(
    (a, b) =>
      getDistanceFeet(startPos, unitPositions[a.id]) -
      getDistanceFeet(startPos, unitPositions[b.id])
  )[0];
  const allyPos = unitPositions[nearestAlly.id];

  const sortedReachable = [...reachable].sort(
    (a, b) => getDistanceFeet(a, allyPos) - getDistanceFeet(b, allyPos)
  );

  for (const dest of sortedReachable) {
    const path = findPath(grid, startPos, { x: dest.x, z: dest.z }, occupiedSet);
    if (path.length > 0) {
      const postMoveAttack = findTargetFromPos(dest);
      return {
        attackFirst: false,
        targetId: postMoveAttack ? postMoveAttack.target.id : null,
        weapon: postMoveAttack ? postMoveAttack.weapon : null,
        movePath: path,
        finalPos: { x: dest.x, z: dest.z },
      };
    }
  }

  return {
    attackFirst: false,
    targetId: null,
    weapon: null,
    movePath: [],
    finalPos: startPos,
  };
}

/**
 * Creates the initial Shared Party Initiative state for `tacticalBattleReducer`.
 */
export function createInitialBattleState(initialEncounter = MOCK_ENCOUNTER) {
  const environment = resolveBiomeId(
    initialEncounter?.environment || initialEncounter?.encounter?.environment || 'forest'
  );
  const encounterTitle =
    initialEncounter?.title ||
    initialEncounter?.encounter?.title ||
    initialEncounter?.name ||
    'Tactical Encounter';
  const terrainFeature =
    initialEncounter?.terrainFeature ||
    initialEncounter?.encounter?.terrainFeature ||
    '';
  const seed = initialEncounter?.id || encounterTitle || 'default_encounter';

  const hasExplicitGrid = Boolean(initialEncounter?.grid);
  const grid =
    initialEncounter?.grid ||
    generateEncounterMap({
      seed,
      environment,
      terrainFeature,
      preset: initialEncounter?.preset || null,
    });

  const { units, positions } = normalizeEncounterUnits(initialEncounter);

  // When generating a map dynamically (no prebuilt grid), ensure no unit spawns inside a prop/hazard
  if (!hasExplicitGrid) {
    const takenKeys = new Set();
    for (const u of units) {
      positions[u.id] = findNearestValidSpawn(grid, positions[u.id], takenKeys, u.isEnemy);
    }
  }

  const firstAlly = units.find((u) => !u.isEnemy && u.hp > 0) || units[0];

  return {
    environment,
    encounterTitle,
    terrainFeature,
    grid,
    units,
    unitPositions: positions,
    turnOrder: units.map((u) => u.id),
    turnPhase: 'party', // 'party' | 'enemy'
    roundNumber: 1,
    activeUnitId: firstAlly?.id || 'player',
    lastSelectedAllyId: firstAlly?.id || 'player',
    unitTurnState: buildRoundUnitTurnState(units),
    selectedMode: 'move',
    hoveredTile: null,
    isAnimating: false,
    lastMovePath: [],
    lastMoveEvent: null,
    lastAttack: null,
    battleStatus: 'ongoing',
    combatLog: [
      {
        id: 'init',
        type: 'system',
        text: `${encounterTitle} — Party Turn.`,
      },
    ],
  };
}

function makeLogEntry(text, type = 'info', details = null) {
  return {
    id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    text,
    type,
    details,
  };
}

function evaluateOutcome(units) {
  const alliesAlive = units.some((u) => !u.isEnemy && u.hp > 0);
  const enemiesAlive = units.some((u) => u.isEnemy && u.hp > 0);
  if (!enemiesAlive) return 'victory';
  if (!alliesAlive) return 'defeat';
  return 'ongoing';
}

/**
 * Pure reducer for Shared Party Initiative combat:
 * - Preserves per-ally `{ remainingMovePoints, hasActed }` across free mid-turn ally switching.
 * - Supports enemy phase transitions and round resets.
 */
export function tacticalBattleReducer(state, action) {
  switch (action.type) {
    case 'SELECT_ALLY': {
      const { unitId } = action;
      if (state.battleStatus !== 'ongoing' || state.turnPhase !== 'party' || state.isAnimating) {
        return state;
      }
      const targetAlly = state.units.find((u) => u.id === unitId && !u.isEnemy && u.hp > 0);
      if (!targetAlly) return state;

      const nextTurnInfo = state.unitTurnState[unitId] || {
        remainingMovePoints: 0,
        hasActed: false,
      };
      const nextMode =
        nextTurnInfo.hasActed && state.selectedMode !== 'move'
          ? 'move'
          : state.selectedMode;

      return {
        ...state,
        activeUnitId: unitId,
        lastSelectedAllyId: unitId,
        selectedMode: nextMode,
      };
    }

    case 'SET_SELECTED_MODE': {
      if (state.battleStatus !== 'ongoing' || state.turnPhase !== 'party') return state;
      const curState = state.unitTurnState[state.activeUnitId];
      if (action.mode !== 'move' && curState?.hasActed) return state;
      return {
        ...state,
        selectedMode: action.mode,
      };
    }

    case 'SET_HOVERED_TILE': {
      const nextTile =
        typeof action.tile === 'function' ? action.tile(state.hoveredTile) : action.tile;
      if (
        state.hoveredTile?.x === nextTile?.x &&
        state.hoveredTile?.z === nextTile?.z
      ) {
        return state;
      }
      return { ...state, hoveredTile: nextTile || null };
    }

    case 'SET_ANIMATING': {
      return { ...state, isAnimating: Boolean(action.value) };
    }

    case 'MOVE_UNIT': {
      const { unitId, targetTile, path, spentCost, logText } = action;
      const prevUnitTurn = state.unitTurnState[unitId] || {
        remainingMovePoints: 6,
        hasActed: false,
      };
      const startPos = state.unitPositions[unitId];
      const waypoints = [startPos, ...path];

      return {
        ...state,
        unitPositions: {
          ...state.unitPositions,
          [unitId]: { x: targetTile.x, z: targetTile.z },
        },
        unitTurnState: {
          ...state.unitTurnState,
          [unitId]: {
            ...prevUnitTurn,
            remainingMovePoints: Math.max(0, prevUnitTurn.remainingMovePoints - spentCost),
          },
        },
        lastMovePath: waypoints,
        lastMoveEvent: {
          id: `mv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          unitId,
          waypoints,
          stepDurationMs: STEP_HOP_MS,
        },
        combatLog: logText
          ? [...state.combatLog, makeLogEntry(logText, 'move', { unitId, path, cost: spentCost })]
          : state.combatLog,
      };
    }

    case 'APPLY_ATTACK': {
      const { attackerId, defenderId, weapon, fromPos, toPos, cover, result } = action;
      const damage = result?.damage ?? 0;
      const hit = Boolean(result?.hit);

      const updatedUnits =
        hit && damage > 0
          ? state.units.map((u) =>
              u.id === defenderId ? { ...u, hp: Math.max(0, u.hp - damage) } : u
            )
          : state.units;

      const prevAttackerState = state.unitTurnState[attackerId] || {
        remainingMovePoints: 0,
        hasActed: false,
      };

      const nextStatus = evaluateOutcome(updatedUnits);
      const logs = [
        ...state.combatLog,
        makeLogEntry(result.summary, hit ? 'attack-hit' : 'attack-miss', result),
      ];

      if (nextStatus === 'victory' && state.battleStatus === 'ongoing') {
        logs.push(
          makeLogEntry(
            `Victory! All enemies in ${state.encounterTitle} have been defeated.`,
            'victory'
          )
        );
      } else if (nextStatus === 'defeat' && state.battleStatus === 'ongoing') {
        logs.push(
          makeLogEntry(`Defeat! Your party fell during ${state.encounterTitle}.`, 'defeat')
        );
      }

      // If active ally fell during enemy turn, keep lastSelectedAllyId valid
      let nextSelectedAlly = state.lastSelectedAllyId;
      const preferredAlly = updatedUnits.find(
        (u) => u.id === nextSelectedAlly && !u.isEnemy && u.hp > 0
      );
      if (!preferredAlly) {
        nextSelectedAlly =
          updatedUnits.find((u) => !u.isEnemy && u.hp > 0)?.id || state.lastSelectedAllyId;
      }

      return {
        ...state,
        units: updatedUnits,
        battleStatus: nextStatus,
        isAnimating: nextStatus !== 'ongoing' ? false : state.isAnimating,
        lastSelectedAllyId: nextSelectedAlly,
        selectedMode:
          state.turnPhase === 'party' && attackerId === state.activeUnitId
            ? 'move'
            : state.selectedMode,
        unitTurnState: {
          ...state.unitTurnState,
          [attackerId]: {
            ...prevAttackerState,
            hasActed: true,
          },
        },
        lastAttack: {
          id: `atk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          attackerId,
          defenderId,
          weapon,
          fromPos: { ...fromPos },
          toPos: { ...toPos },
          cover,
          result,
        },
        combatLog: logs,
      };
    }

    case 'SYNC_UNIT_VITALS': {
      if (!action.encounter) return state;
      const { units: incomingUnits } = normalizeEncounterUnits(action.encounter);
      if (!incomingUnits.length) return state;

      const incomingById = new Map(incomingUnits.map((u) => [u.id, u]));
      let changed = false;

      const mergedUnits = state.units.map((u) => {
        const inc = incomingById.get(u.id);
        if (!inc) return u;
        const hpChanged = inc.hp !== u.hp || inc.maxHp !== u.maxHp || inc.ac !== u.ac;
        const portraitChanged = inc.portrait !== u.portrait;
        const weaponsChanged = (inc.weapons?.length || 0) !== (u.weapons?.length || 0) ||
          (inc.weapons?.[0]?.id !== u.weapons?.[0]?.id) ||
          (inc.weapons?.[0]?.toHit !== u.weapons?.[0]?.toHit);
        if (!hpChanged && !portraitChanged && !weaponsChanged) return u;
        changed = true;
        return {
          ...u,
          hp: inc.hp,
          maxHp: inc.maxHp,
          ac: inc.ac,
          portrait: inc.portrait,
          weapons: inc.weapons,
          actions: inc.actions,
        };
      });

      if (!changed) return state;

      const nextStatus = evaluateOutcome(mergedUnits);
      let nextActiveId = state.activeUnitId;
      if (state.turnPhase === 'party') {
        const curActive = mergedUnits.find((u) => u.id === nextActiveId);
        if (!curActive || curActive.isEnemy || curActive.hp <= 0) {
          nextActiveId =
            mergedUnits.find((u) => !u.isEnemy && u.hp > 0)?.id || nextActiveId;
        }
      }

      return {
        ...state,
        units: mergedUnits,
        activeUnitId: nextActiveId,
        battleStatus: nextStatus,
        isAnimating: nextStatus !== 'ongoing' ? false : state.isAnimating,
      };
    }

    case 'START_ENEMY_PHASE': {
      if (state.battleStatus !== 'ongoing' || state.turnPhase === 'enemy') return state;
      const firstEnemy = state.units.find((u) => u.isEnemy && u.hp > 0);
      if (!firstEnemy) return state;

      return {
        ...state,
        turnPhase: 'enemy',
        activeUnitId: firstEnemy.id,
        hoveredTile: null,
        selectedMode: 'move',
        isAnimating: true,
      };
    }

    case 'SET_ACTIVE_ENEMY': {
      return {
        ...state,
        activeUnitId: action.enemyId,
      };
    }

    case 'START_PARTY_PHASE': {
      if (state.battleStatus !== 'ongoing') return state;
      const nextRound = state.roundNumber + 1;
      const preferred =
        state.units.find(
          (u) => u.id === state.lastSelectedAllyId && !u.isEnemy && u.hp > 0
        ) || state.units.find((u) => !u.isEnemy && u.hp > 0);

      return {
        ...state,
        turnPhase: 'party',
        roundNumber: nextRound,
        activeUnitId: preferred?.id || 'player',
        lastSelectedAllyId: preferred?.id || 'player',
        unitTurnState: buildRoundUnitTurnState(state.units),
        selectedMode: 'move',
        isAnimating: false,
        combatLog: [
          ...state.combatLog,
          makeLogEntry(`Round ${nextRound} — Party Turn.`, 'system'),
        ],
      };
    }

    case 'RESET_BATTLE': {
      return createInitialBattleState(action.encounter);
    }

    default:
      return state;
  }
}

/**
 * React hook managing Shared Party Initiative D&D 5e combat on the 12x12 grid.
 */
export function useTacticalBattle(
  initialEncounter = MOCK_ENCOUNTER,
  {
    onResolveAttack,
    onBattleComplete,
    autoRunEnemyTurns = true,
    enemyTurnDelayMs = 300,
  } = {}
) {
  const [state, dispatch] = useReducer(
    tacticalBattleReducer,
    initialEncounter,
    createInitialBattleState
  );

  const {
    environment,
    encounterTitle,
    terrainFeature,
    grid,
    units,
    unitPositions,
    turnOrder,
    turnPhase,
    roundNumber,
    activeUnitId,
    unitTurnState,
    selectedMode,
    hoveredTile,
    isAnimating,
    lastMovePath,
    lastMoveEvent,
    lastAttack,
    battleStatus,
    combatLog,
  } = state;

  const prevEncounterRef = useRef(initialEncounter);
  useEffect(() => {
    const prev = prevEncounterRef.current;
    if (prev === initialEncounter) return;
    prevEncounterRef.current = initialEncounter;

    const prevKey = prev?.encounterKey;
    const nextKey = initialEncounter?.encounterKey;
    if (prevKey && nextKey && prevKey === nextKey) {
      dispatch({ type: 'SYNC_UNIT_VITALS', encounter: initialEncounter });
    } else {
      dispatch({ type: 'RESET_BATTLE', encounter: initialEncounter });
    }
  }, [initialEncounter]);

  const animTimerRef = useRef(null);
  const lockAnimation = useCallback((durationMs) => {
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    dispatch({ type: 'SET_ANIMATING', value: true });
    animTimerRef.current = setTimeout(() => {
      dispatch({ type: 'SET_ANIMATING', value: false });
      animTimerRef.current = null;
    }, durationMs);
  }, []);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, []);

  const activeUnit = useMemo(
    () => units.find((u) => u.id === activeUnitId) || units[0],
    [units, activeUnitId]
  );

  const activeUnitPos = unitPositions[activeUnitId];
  const currentUnitTurn = unitTurnState[activeUnitId] || {
    remainingMovePoints: 0,
    hasActed: false,
  };
  const remainingMovePoints = currentUnitTurn.remainingMovePoints;
  const hasActed = currentUnitTurn.hasActed;

  // Occupied tiles excluding active unit
  const occupiedSet = useMemo(() => {
    const set = new Set();
    for (const u of units) {
      if (u.hp > 0 && u.id !== activeUnitId && unitPositions[u.id]) {
        set.add(coordKey(unitPositions[u.id].x, unitPositions[u.id].z));
      }
    }
    return set;
  }, [units, unitPositions, activeUnitId]);

  // Reachable tiles for currently selected ally during Party Phase
  const reachableTiles = useMemo(() => {
    if (
      turnPhase !== 'party' ||
      !activeUnit ||
      activeUnit.isEnemy ||
      activeUnit.hp <= 0 ||
      !activeUnitPos ||
      battleStatus !== 'ongoing'
    ) {
      return [];
    }
    return getReachableTiles(grid, activeUnitPos, remainingMovePoints, occupiedSet);
  }, [
    turnPhase,
    activeUnit,
    activeUnitPos,
    battleStatus,
    grid,
    remainingMovePoints,
    occupiedSet,
  ]);

  const hoveredPath = useMemo(() => {
    if (
      turnPhase !== 'party' ||
      selectedMode !== 'move' ||
      isAnimating ||
      !hoveredTile ||
      !activeUnitPos ||
      !reachableTiles.some((t) => t.x === hoveredTile.x && t.z === hoveredTile.z)
    ) {
      return [];
    }
    return findPath(grid, activeUnitPos, hoveredTile, occupiedSet);
  }, [
    turnPhase,
    selectedMode,
    isAnimating,
    hoveredTile,
    activeUnitPos,
    reachableTiles,
    grid,
    occupiedSet,
  ]);

  const validTargetIds = useMemo(() => {
    if (
      turnPhase !== 'party' ||
      !activeUnit ||
      activeUnit.isEnemy ||
      activeUnit.hp <= 0 ||
      !activeUnitPos ||
      hasActed ||
      battleStatus !== 'ongoing'
    ) {
      return [];
    }

    const attackMode = selectedMode === 'ranged' ? 'ranged' : 'melee';
    const weapon = getUnitWeaponForMode(activeUnit, attackMode);
    const maxRange = weapon?.range || (attackMode === 'ranged' ? 80 : 5);

    return units
      .filter((u) => {
        if (u.hp <= 0 || !u.isEnemy) return false;
        const targetPos = unitPositions[u.id];
        if (!targetPos) return false;
        const dist = getDistanceFeet(activeUnitPos, targetPos);
        if (dist > maxRange) return false;
        const { hasLOS } = getLineOfSightAndCover(grid, activeUnitPos, targetPos);
        return hasLOS;
      })
      .map((u) => u.id);
  }, [
    turnPhase,
    activeUnit,
    activeUnitPos,
    hasActed,
    battleStatus,
    selectedMode,
    units,
    unitPositions,
    grid,
  ]);

  // Select any living ally during Party Phase
  const selectAlly = useCallback((unitId) => {
    dispatch({ type: 'SELECT_ALLY', unitId });
  }, []);

  const setSelectedMode = useCallback((mode) => {
    dispatch({ type: 'SET_SELECTED_MODE', mode });
  }, []);

  const setHoveredTile = useCallback((tile) => {
    dispatch({ type: 'SET_HOVERED_TILE', tile });
  }, []);

  // Move currently selected ally
  const moveUnit = useCallback(
    (targetTile) => {
      if (
        turnPhase !== 'party' ||
        isAnimating ||
        !targetTile ||
        !activeUnit ||
        activeUnit.isEnemy ||
        !activeUnitPos ||
        battleStatus !== 'ongoing'
      ) {
        return false;
      }

      const isReachable = reachableTiles.some(
        (t) => t.x === targetTile.x && t.z === targetTile.z
      );
      if (!isReachable) return false;

      const path = findPath(grid, activeUnitPos, targetTile, occupiedSet);
      if (path.length === 0) return false;

      const spentCost = path.reduce((acc, step) => {
        const cell = getCell(grid, step.x, step.z);
        return acc + (cell?.movementCost ?? 1);
      }, 0);
      if (spentCost > remainingMovePoints) return false;

      const destCell = getCell(grid, targetTile.x, targetTile.z);
      const terrainTag =
        destCell?.terrain === 'briar' ? ' (briar +2 AC cover)' : '';

      dispatch({
        type: 'MOVE_UNIT',
        unitId: activeUnit.id,
        targetTile,
        path,
        spentCost,
        logText: `${activeUnit.name} moves to (${targetTile.x}, ${targetTile.z})${terrainTag}.`,
      });
      lockAnimation(path.length * STEP_HOP_MS + 70);
      return true;
    },
    [
      turnPhase,
      isAnimating,
      activeUnit,
      activeUnitPos,
      battleStatus,
      reachableTiles,
      grid,
      occupiedSet,
      remainingMovePoints,
      lockAnimation,
    ]
  );

  // Attack a target with the currently selected ally
  const attackTarget = useCallback(
    (targetUnitId, explicitWeapon = null) => {
      if (
        turnPhase !== 'party' ||
        isAnimating ||
        !activeUnit ||
        activeUnit.isEnemy ||
        hasActed ||
        battleStatus !== 'ongoing'
      ) {
        return null;
      }

      const defender = units.find((u) => u.id === targetUnitId && u.hp > 0);
      if (!defender) return null;

      const fromPos = unitPositions[activeUnit.id];
      const toPos = unitPositions[defender.id];
      if (!fromPos || !toPos) return null;

      const attackMode = selectedMode === 'ranged' ? 'ranged' : 'melee';
      const weapon = explicitWeapon || getUnitWeaponForMode(activeUnit, attackMode);
      const distance = getDistanceFeet(fromPos, toPos);
      if (distance > (weapon?.range || 5)) return null;

      const { hasLOS, cover } = getLineOfSightAndCover(grid, fromPos, toPos);
      if (!hasLOS) return null;

      const resolver = onResolveAttack || defaultResolveAttack;
      const result = resolver({
        attacker: activeUnit,
        defender,
        weapon,
        cover,
        distance,
      });

      dispatch({
        type: 'APPLY_ATTACK',
        attackerId: activeUnit.id,
        defenderId: defender.id,
        weapon,
        fromPos,
        toPos,
        cover,
        result,
      });
      lockAnimation(440);
      return result;
    },
    [
      turnPhase,
      isAnimating,
      activeUnit,
      hasActed,
      battleStatus,
      units,
      unitPositions,
      selectedMode,
      grid,
      onResolveAttack,
      lockAnimation,
    ]
  );

  // End Party Turn -> trigger sequential Goblin AI phase
  const endPartyTurn = useCallback(() => {
    if (turnPhase !== 'party' || isAnimating || battleStatus !== 'ongoing') return;
    dispatch({ type: 'START_ENEMY_PHASE' });
  }, [turnPhase, isAnimating, battleStatus]);

  // Keep latest state ref so sequential Goblin AI timeouts always read fresh positions & HPs
  const latestRef = useRef(state);
  latestRef.current = state;

  useEffect(() => {
    if (
      !autoRunEnemyTurns ||
      turnPhase !== 'enemy' ||
      battleStatus !== 'ongoing'
    ) {
      return undefined;
    }

    let cancelled = false;
    const timers = [];
    const wait = (ms) =>
      new Promise((resolve) => {
        const id = setTimeout(resolve, ms);
        timers.push(id);
      });

    (async () => {
      await wait(enemyTurnDelayMs);
      if (cancelled) return;

      const enemyIds = latestRef.current.units
        .filter((u) => u.isEnemy && u.hp > 0)
        .map((u) => u.id);

      for (const enemyId of enemyIds) {
        if (cancelled) return;
        const cur = latestRef.current;
        if (cur.battleStatus !== 'ongoing') return;

        const goblin = cur.units.find((u) => u.id === enemyId && u.hp > 0);
        if (!goblin) continue;

        dispatch({ type: 'SET_ACTIVE_ENEMY', enemyId: goblin.id });
        await wait(160);
        if (cancelled) return;

        const freshBeforePlan = latestRef.current;
        const startPos = freshBeforePlan.unitPositions[goblin.id];
        const maxMp = parseSpeedToMovePoints(goblin.speed ?? 30);
        const plan = planGoblinAiTurn({
          goblin,
          units: freshBeforePlan.units,
          unitPositions: freshBeforePlan.unitPositions,
          grid: freshBeforePlan.grid,
          maxMovePoints: maxMp,
        });

        const runEnemyMove = () => {
          if (!plan.movePath || plan.movePath.length === 0 || !plan.finalPos) return 0;
          const spentCost = plan.movePath.reduce((acc, step) => {
            const cell = getCell(freshBeforePlan.grid, step.x, step.z);
            return acc + (cell?.movementCost ?? 1);
          }, 0);
          const destCell = getCell(
            freshBeforePlan.grid,
            plan.finalPos.x,
            plan.finalPos.z
          );
          const coverNote =
            destCell?.terrain === 'briar' ? ' to duck behind briar cover' : '';
          dispatch({
            type: 'MOVE_UNIT',
            unitId: goblin.id,
            targetTile: plan.finalPos,
            path: plan.movePath,
            spentCost,
            logText: `${goblin.name} moves to (${plan.finalPos.x}, ${plan.finalPos.z})${coverNote}.`,
          });
          return plan.movePath.length * STEP_HOP_MS + 140;
        };

        const runEnemyAttack = (fromOverride) => {
          if (!plan.targetId || !plan.weapon) return 0;
          const nowState = latestRef.current;
          const defender = nowState.units.find(
            (u) => u.id === plan.targetId && u.hp > 0
          );
          if (!defender) return 0;
          const fPos = fromOverride || nowState.unitPositions[goblin.id];
          const tPos = nowState.unitPositions[defender.id];
          const { hasLOS, cover } = getLineOfSightAndCover(
            nowState.grid,
            fPos,
            tPos
          );
          if (!hasLOS) return 0;

          const resolver = onResolveAttack || defaultResolveAttack;
          const result = resolver({
            attacker: goblin,
            defender,
            weapon: plan.weapon,
            cover,
            distance: getDistanceFeet(fPos, tPos),
          });
          dispatch({
            type: 'APPLY_ATTACK',
            attackerId: goblin.id,
            defenderId: defender.id,
            weapon: plan.weapon,
            fromPos: fPos,
            toPos: tPos,
            cover,
            result,
          });
          return 520;
        };

        if (plan.attackFirst && plan.targetId && plan.weapon) {
          const atkWait = runEnemyAttack(startPos);
          if (atkWait > 0) await wait(atkWait);
          if (cancelled || latestRef.current.battleStatus !== 'ongoing') return;
          const mvWait = runEnemyMove();
          if (mvWait > 0) await wait(mvWait);
        } else {
          const mvWait = runEnemyMove();
          if (mvWait > 0) await wait(mvWait);
          if (cancelled || latestRef.current.battleStatus !== 'ongoing') return;
          const atkWait = runEnemyAttack(plan.finalPos || startPos);
          if (atkWait > 0) await wait(atkWait);
        }

        await wait(140);
      }

      if (!cancelled && latestRef.current.battleStatus === 'ongoing') {
        dispatch({ type: 'START_PARTY_PHASE' });
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach((id) => clearTimeout(id));
    };
  }, [autoRunEnemyTurns, turnPhase, battleStatus, enemyTurnDelayMs, onResolveAttack]);

  const completeBattle = useCallback(() => {
    const playerUnit = units.find((u) => u.id === 'player') || units.find((u) => !u.isEnemy);
    const remainingPlayerHp = playerUnit?.hp ?? 0;
    onBattleComplete?.({
      outcome: battleStatus === 'defeat' ? 'defeat' : 'victory',
      units,
      remainingPlayerHp,
    });
  }, [battleStatus, units, onBattleComplete]);

  const resetBattle = useCallback(() => {
    dispatch({ type: 'RESET_BATTLE', encounter: initialEncounter });
  }, [initialEncounter]);

  return {
    environment,
    encounterTitle,
    terrainFeature,
    grid,
    units,
    unitPositions,
    turnOrder,
    turnPhase,
    roundNumber,
    activeUnitId,
    activeUnit,
    unitTurnState,
    remainingMovePoints,
    hasActed,
    isAnimating,
    selectedMode,
    setSelectedMode,
    selectAlly,
    hoveredTile,
    setHoveredTile,
    reachableTiles,
    hoveredPath,
    validTargetIds,
    combatLog,
    lastMovePath,
    lastMoveEvent,
    lastAttack,
    battleStatus,
    moveUnit,
    attackTarget,
    endPartyTurn,
    endTurn: endPartyTurn,
    completeBattle,
    resetBattle,
  };
}

export default useTacticalBattle;
