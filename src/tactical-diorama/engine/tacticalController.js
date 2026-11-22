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
import {
  parseSpellTacticalProfile,
  canCastSpellAtTile,
  getAffectedSpellTiles,
  getSpellDamageTheme,
} from './spellTemplates.js';
import { MOCK_ENCOUNTER } from './mockEncounter.js';
import { getScenePresetById } from './scenePresets.js';
import {
  describePendingTouchAction,
  resolveBoardPointerInteraction,
} from './touchInteraction.js';

const STEP_HOP_MS = 180;
export const FEATURE_COOLDOWN_ROUNDS = 4;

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
  useDivineSmite = false,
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
  const smiteExtra = hit && useDivineSmite ? rollDiceFormula('2d8', isCrit, rng).total : 0;
  const finalDamage = damageRoll.total + smiteExtra;

  const coverLabel = cover === 'half' ? ' (+2 Cover)' : '';
  const rollFormula = `d20(${d20}) + ${toHitBonus} = ${totalAttack} vs AC ${targetAc}${coverLabel}`;
  const outcomeLabel = hit
    ? `${isCrit ? 'CRIT! ' : 'HIT '}${finalDamage} dmg`
    : 'MISS';

  const summary = hit
    ? `${attacker?.name || 'Attacker'} hits ${defender?.name || 'Target'} with ${
        weapon?.name || 'Attack'
      }${isCrit ? ' (CRIT!)' : ''} [${rollFormula}] -> ${finalDamage} dmg!`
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
    damage: finalDamage,
    damageRolls: damageRoll.rolls,
    smiteConsumedSlot: hit && useDivineSmite ? 1 : 0,
    weaponName: weapon?.name || 'Attack',
    rollBreakdown: `${rollFormula} -> ${outcomeLabel}`,
    summary,
  };
}

function defaultResolveSpellFallback({ caster, spell, targetTile, aoeTiles, affectedUnits }) {
  const profile = spell?.tactical || parseSpellTacticalProfile(spell);
  if (spell.type === 'heal') {
    const amount = rollDiceFormula(spell.healDice || spell.damageDice || '1d8+3').total;
    const targets = affectedUnits.length > 0 ? affectedUnits : [caster];
    return {
      kind: 'heal',
      spellId: spell.id,
      spellName: spell.name,
      castingTime: profile.castingTime,
      damageType: 'heal',
      hit: true,
      totalHeal: amount * targets.length,
      totalDamage: 0,
      impacts: targets.map((u) => ({
        unitId: u.id,
        unitName: u.name,
        isHeal: true,
        hit: true,
        amount,
        label: `+${amount} HP`,
        subLabel: spell.name.toUpperCase(),
      })),
      aoeTiles,
      targetTile,
      summary: `${caster.name} casts ${spell.name}, restoring +${amount} HP!`,
    };
  }
  if (spell.type === 'buff' || spell.type === 'utility') {
    const cond =
      spell.id === 'shield'
        ? 'shielded'
        : spell.id === 'hunters-mark'
          ? 'hunters_mark'
          : spell.id === 'hex'
            ? 'hexed'
            : 'blessed';
    const bonusMovePoints = spell.id === 'misty-step' ? 6 : 0;
    return {
      kind: 'buff',
      spellId: spell.id,
      spellName: spell.name,
      castingTime: profile.castingTime,
      damageType: spell.damageType || 'Force',
      hit: true,
      conditionAdded: bonusMovePoints > 0 ? null : cond,
      bonusMovePoints,
      totalHeal: 0,
      totalDamage: 0,
      impacts: [
        {
          unitId: caster.id,
          unitName: caster.name,
          isBuff: true,
          hit: true,
          amount: 0,
          label: bonusMovePoints > 0 ? '+30 FT STEP' : spell.name.toUpperCase(),
          subLabel: 'BUFF ACTIVE',
        },
      ],
      aoeTiles,
      targetTile,
      summary: `${caster.name} casts ${spell.name}!`,
    };
  }

  const impacts = affectedUnits
    .filter((u) => u.isEnemy && u.hp > 0)
    .map((foe) => {
      const dmg = rollDiceFormula(spell.damageDice || '1d10').total;
      return {
        unitId: foe.id,
        unitName: foe.name,
        hit: true,
        amount: dmg,
        conditionApplied: spell.conditionApplied || null,
        label: `-${dmg} DMG`,
        subLabel: spell.name.toUpperCase(),
      };
    });
  const totalDamage = impacts.reduce((s, i) => s + i.amount, 0);
  return {
    kind: 'damage',
    spellId: spell.id,
    spellName: spell.name,
    castingTime: profile.castingTime,
    damageType: spell.damageType || 'Force',
    hit: impacts.length > 0,
    totalDamage,
    totalHeal: 0,
    impacts,
    aoeTiles,
    targetTile,
    summary: `${caster.name} casts ${spell.name} for ${totalDamage} damage!`,
  };
}

function defaultResolveConsumableFallback({ actor, targetUnit, item }) {
  const recipient = targetUnit || actor;
  const amount = rollDiceFormula(item?.healDice || '2d4+2').total;
  return {
    kind: 'heal',
    itemName: item?.name || 'Healing Potion',
    targetId: recipient.id,
    totalHeal: amount,
    impacts: [
      {
        unitId: recipient.id,
        unitName: recipient.name,
        isHeal: true,
        hit: true,
        amount,
        label: `+${amount} HP`,
        subLabel: (item?.name || 'POTION').toUpperCase(),
      },
    ],
    summary: `${actor.name} uses ${item?.name || 'Potion'} on ${recipient.name} (+${amount} HP)!`,
  };
}

function defaultResolveFeatureFallback({ actor, feature, targetUnit, roundNumber, featureCooldowns }) {
  if (feature.id === 'dodge') {
    return {
      kind: 'buff',
      featureId: 'dodge',
      actionType: 'action',
      conditionAdded: 'dodging',
      featureCooldowns,
      impacts: [
        {
          unitId: actor.id,
          unitName: actor.name,
          isBuff: true,
          hit: true,
          amount: 0,
          label: 'DODGING',
          subLabel: 'DISADV TO HIT',
        },
      ],
      summary: `${actor.name} takes the Dodge Action!`,
    };
  }
  const featKey =
    feature.featKey ||
    String(feature.id || feature.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '_');
  const nextCooldowns = { ...(featureCooldowns || {}), [featKey]: roundNumber };
  const fname = String(feature.name || '').toLowerCase();
  if (fname.includes('action surge')) {
    return {
      kind: 'buff',
      featureId: feature.id,
      featKey,
      actionType: 'free',
      refreshAction: true,
      featureCooldowns: nextCooldowns,
      impacts: [
        {
          unitId: actor.id,
          unitName: actor.name,
          isBuff: true,
          hit: true,
          amount: 0,
          label: 'ACTION SURGE!',
          subLabel: '+1 ACTION',
        },
      ],
      summary: `${actor.name} activates Action Surge!`,
    };
  }
  if (fname.includes('second wind') || fname.includes('lay on hands')) {
    const recipient = targetUnit && !targetUnit.isEnemy ? targetUnit : actor;
    const heal = rollDiceFormula('1d10+2').total;
    return {
      kind: 'heal',
      featureId: feature.id,
      featKey,
      actionType: feature.actionType || 'bonus',
      totalHeal: heal,
      featureCooldowns: nextCooldowns,
      impacts: [
        {
          unitId: recipient.id,
          unitName: recipient.name,
          isHeal: true,
          hit: true,
          amount: heal,
          label: `+${heal} HP`,
          subLabel: feature.name.toUpperCase(),
        },
      ],
      summary: `${actor.name} uses ${feature.name} (+${heal} HP)!`,
    };
  }
  return {
    kind: 'buff',
    featureId: feature.id,
    featKey,
    actionType: feature.actionType || 'bonus',
    bonusMovePoints: fname.includes('cunning') ? 3 : 0,
    conditionAdded: fname.includes('rage') ? 'raging' : 'hidden',
    featureCooldowns: nextCooldowns,
    impacts: [
      {
        unitId: actor.id,
        unitName: actor.name,
        isBuff: true,
        hit: true,
        amount: 0,
        label: feature.name.toUpperCase(),
        subLabel: 'ACTIVE',
      },
    ],
    summary: `${actor.name} activates ${feature.name}!`,
  };
}

function defaultResolveDeathSaveFallback({ deathSaves }) {
  const roll = Math.floor(Math.random() * 20) + 1;
  const prevS = deathSaves?.successes || 0;
  const prevF = deathSaves?.failures || 0;
  if (roll === 20) {
    return {
      roll,
      success: true,
      revived: true,
      regainedHp: 1,
      dead: false,
      stabilized: false,
      deathSaves: { successes: 0, failures: 0 },
      summary: 'Natural 20! Heroic Revival to 1 HP!',
    };
  }
  if (roll === 1) {
    const f = Math.min(3, prevF + 2);
    return {
      roll,
      success: false,
      revived: false,
      regainedHp: 0,
      dead: f >= 3,
      stabilized: false,
      deathSaves: { successes: prevS, failures: f },
      summary: `Natural 1! Two Death Save failures (${f}/3).`,
    };
  }
  if (roll >= 10) {
    const s = Math.min(3, prevS + 1);
    return {
      roll,
      success: true,
      revived: false,
      regainedHp: 0,
      dead: false,
      stabilized: s >= 3,
      deathSaves: { successes: s, failures: prevF },
      summary: `Death Save rolled ${roll}: Success (${s}/3).`,
    };
  }
  const f = Math.min(3, prevF + 1);
  return {
    roll,
    success: false,
    revived: false,
    regainedHp: 0,
    dead: f >= 3,
    stabilized: false,
    deathSaves: { successes: prevS, failures: f },
    summary: `Death Save rolled ${roll}: Failure (${f}/3).`,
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

export function makeUnitTurnEntry(remainingMovePoints, hasActed, bonusUsed = false) {
  const entry = {
    remainingMovePoints: Math.max(0, Number(remainingMovePoints) || 0),
    hasActed: Boolean(hasActed),
  };
  Object.defineProperty(entry, 'bonusUsed', {
    value: Boolean(bonusUsed),
    enumerable: false,
    configurable: true,
    writable: true,
  });
  return entry;
}

export function findHeroUnit(units = []) {
  return units.find((u) => u.id === 'player') || units.find((u) => !u.isEnemy) || null;
}

export function getStableEncounterId(encounter) {
  if (!encounter) return 'default_encounter';
  return String(
    encounter.encounterId ||
      encounter.encounterKey ||
      encounter.id ||
      encounter.nodeId ||
      encounter.title ||
      encounter.name ||
      'default_encounter'
  );
}

export function getSpellSlotCount(spellSlots, level) {
  const lvl = Number(level) || 0;
  if (lvl <= 0) return Infinity;
  if (!spellSlots) return 0;
  const raw = spellSlots[`level${lvl}`] ?? spellSlots[lvl];
  if (typeof raw === 'number') return Math.max(0, raw);
  if (raw && typeof raw === 'object') return Math.max(0, Number(raw.current) || 0);
  return 0;
}

export function hasSpellSlotInState(spellSlots, spell) {
  const lvl = Number(spell?.level) || 0;
  if (lvl <= 0) return true;
  return getSpellSlotCount(spellSlots, lvl) > 0;
}

export function decrementSpellSlotInState(spellSlots, level) {
  const lvl = Number(level) || 0;
  if (lvl <= 0 || !spellSlots) return spellSlots;
  const key =
    spellSlots[`level${lvl}`] !== undefined
      ? `level${lvl}`
      : spellSlots[lvl] !== undefined
        ? String(lvl)
        : `level${lvl}`;
  const raw = spellSlots[key];
  if (raw === undefined) return spellSlots;
  if (typeof raw === 'number') {
    return {
      ...spellSlots,
      [key]: Math.max(0, raw - 1),
    };
  }
  return {
    ...spellSlots,
    [key]: {
      ...raw,
      current: Math.max(0, (Number(raw?.current) || 0) - 1),
    },
  };
}

/**
 * Builds fresh per-unit turn resources (`remainingMovePoints` and `hasActed`) for a new round.
 * Shape strictly preserved (`{ remainingMovePoints, hasActed }`) for test contracts,
 * with non-enumerable `bonusUsed` mirrored on each entry.
 */
export function buildRoundUnitTurnState(units = []) {
  const map = {};
  for (const u of units) {
    const down = u.hp <= 0;
    map[u.id] = makeUnitTurnEntry(
      !down ? parseSpeedToMovePoints(u.speed ?? 30) : 0,
      down,
      down
    );
  }
  return map;
}

export function buildRoundBonusTurnState(units = []) {
  const map = {};
  for (const u of units) {
    map[u.id] = u.hp <= 0;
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
 * Pure Goblin / Monster AI turn planner using A* `findPath`.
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

function hydrateSpellList(rawSpells = []) {
  return (rawSpells || []).map((s) =>
    s?.tactical ? s : { ...s, tactical: parseSpellTacticalProfile(s) }
  );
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
  const encounterId = getStableEncounterId(initialEncounter);
  const scenePresetId = initialEncounter?.preset || null;
  const sceneTheme =
    initialEncounter?.sceneTheme || getScenePresetById(scenePresetId)?.theme || null;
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

  if (!hasExplicitGrid) {
    const takenKeys = new Set();
    for (const u of units) {
      positions[u.id] = findNearestValidSpawn(grid, positions[u.id], takenKeys, u.isEnemy);
    }
  }

  const playerUnit = findHeroUnit(units);
  const availableSpells = hydrateSpellList(
    initialEncounter?.availableSpells || playerUnit?.spells || []
  );
  const consumables = initialEncounter?.consumables || [];
  const classFeatures =
    initialEncounter?.classFeatures || playerUnit?.classFeatures || [];
  const spellSlots = initialEncounter?.spellSlots || {
    level1: { current: 2, max: 2 },
    level2: { current: 0, max: 0 },
    level3: { current: 0, max: 0 },
  };
  const enableDeathSaves = Boolean(initialEncounter?.enableDeathSaves);
  const deathSaves = initialEncounter?.deathSaves || { successes: 0, failures: 0 };
  const canDivineSmite = Boolean(
    initialEncounter?.canDivineSmite || playerUnit?.canDivineSmite
  );

  const firstAlly = units.find((u) => !u.isEnemy && u.hp > 0) || units[0];

  return {
    encounterId,
    environment,
    encounterTitle,
    terrainFeature,
    scenePresetId,
    sceneTheme,
    grid,
    units,
    unitPositions: positions,
    turnOrder: units.map((u) => u.id),
    turnPhase: 'party', // 'party' | 'enemy'
    roundNumber: 1,
    activeUnitId: firstAlly?.id || 'player',
    lastSelectedAllyId: firstAlly?.id || 'player',
    unitTurnState: buildRoundUnitTurnState(units),
    bonusUsedByUnit: buildRoundBonusTurnState(units),
    selectedMode: 'move',
    selectedSpellId: availableSpells[0]?.id || null,
    selectedItemId: consumables[0]?.id || null,
    selectedFeatureId: null,
    useDivineSmite: false,
    enableDeathSaves,
    availableSpells,
    spellSlots,
    consumables,
    classFeatures,
    canDivineSmite,
    featureCooldowns: initialEncounter?.featureCooldowns || {},
    deathSaves,
    deathSaveRolledThisRound: false,
    playerConditions: initialEncounter?.conditions || playerUnit?.conditions || [],
    spellSaveDc: initialEncounter?.spellSaveDc ?? null,
    spellAttackBonus: initialEncounter?.spellAttackBonus ?? null,
    hoveredTile: null,
    pendingTouchAction: null,
    isAnimating: false,
    lastMovePath: [],
    lastMoveEvent: null,
    lastAttack: null,
    lastBoardEffect: null,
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

function evaluateOutcome(units, deathSaves = null, enableDeathSaves = false) {
  const enemiesAlive = units.some((u) => u.isEnemy && u.hp > 0);
  if (!enemiesAlive) return 'victory';

  if (enableDeathSaves) {
    if ((deathSaves?.failures ?? 0) >= 3) return 'defeat';
    return 'ongoing';
  }

  const alliesAlive = units.some((u) => !u.isEnemy && u.hp > 0);
  if (!alliesAlive) return 'defeat';
  return 'ongoing';
}

/**
 * Pure reducer for Shared Party Initiative combat:
 * - Preserves per-ally `{ remainingMovePoints, hasActed }` + `bonusUsedByUnit`
 * - Tracks 5e spells, spellSlots, consumables, 4-round featureCooldowns, and Death Saves
 */
export function tacticalBattleReducer(state, action) {
  switch (action.type) {
    case 'SELECT_ALLY': {
      const { unitId } = action;
      if (state.battleStatus !== 'ongoing' || state.turnPhase !== 'party' || state.isAnimating) {
        return state;
      }
      const heroUnit = findHeroUnit(state.units);
      const heroId = heroUnit?.id || 'player';
      const targetAlly = state.units.find(
        (u) =>
          u.id === unitId &&
          !u.isEnemy &&
          (u.hp > 0 || (u.id === heroId && state.enableDeathSaves))
      );
      if (!targetAlly) return state;

      const nextTurnInfo = state.unitTurnState[unitId] || {
        remainingMovePoints: 0,
        hasActed: false,
      };
      const isWeaponMode = state.selectedMode === 'melee' || state.selectedMode === 'ranged';
      const isPlayerOnlyMode = state.selectedMode === 'spell' || state.selectedMode === 'skill';
      let nextMode = state.selectedMode;
      if (nextTurnInfo.hasActed && isWeaponMode) {
        nextMode = 'move';
      } else if (
        unitId !== heroId &&
        isPlayerOnlyMode &&
        !(state.selectedMode === 'spell' && targetAlly.spells?.length > 0)
      ) {
        nextMode = 'move';
      }

      return {
        ...state,
        activeUnitId: unitId,
        lastSelectedAllyId: targetAlly.hp > 0 ? unitId : state.lastSelectedAllyId,
        selectedMode: nextMode,
        pendingTouchAction: null,
      };
    }

    case 'SET_SELECTED_MODE': {
      if (state.battleStatus !== 'ongoing' || state.turnPhase !== 'party') return state;
      const curState = state.unitTurnState[state.activeUnitId];
      const curBonus = Boolean(
        state.bonusUsedByUnit[state.activeUnitId] || curState?.bonusUsed
      );
      if ((action.mode === 'melee' || action.mode === 'ranged') && curState?.hasActed) {
        return state;
      }
      if (action.mode === 'item' && curBonus) {
        return state;
      }
      return {
        ...state,
        selectedMode: action.mode,
        pendingTouchAction: null,
      };
    }

    case 'SELECT_SPELL': {
      if (state.battleStatus !== 'ongoing' || state.turnPhase !== 'party') return state;
      const targetSpell = state.availableSpells.find((s) => s.id === action.spellId);
      if (!targetSpell) return state;
      const profile = targetSpell.tactical || parseSpellTacticalProfile(targetSpell);
      const heroUnit = findHeroUnit(state.units);
      const curActive = state.units.find((u) => u.id === state.activeUnitId);
      const casterUnit =
        curActive &&
        !curActive.isEnemy &&
        (curActive.id === heroUnit?.id ||
          (Array.isArray(curActive.spells) && curActive.spells.length > 0))
          ? curActive
          : heroUnit;
      if (!casterUnit || casterUnit.hp <= 0) return state;
      const casterId = casterUnit.id;
      const casterTurn = state.unitTurnState[casterId] || { hasActed: false };
      const casterBonus = Boolean(
        state.bonusUsedByUnit[casterId] || casterTurn.bonusUsed
      );
      if (profile.castingTime === 'bonus' && casterBonus) return state;
      if (profile.castingTime !== 'bonus' && casterTurn.hasActed) return state;
      if (!hasSpellSlotInState(state.spellSlots, targetSpell)) return state;
      return {
        ...state,
        activeUnitId: casterId,
        selectedSpellId: action.spellId,
        selectedMode: 'spell',
        pendingTouchAction: null,
      };
    }

    case 'SELECT_ITEM': {
      if (state.battleStatus !== 'ongoing' || state.turnPhase !== 'party') return state;
      return {
        ...state,
        selectedItemId: action.itemId,
        selectedMode: 'item',
        pendingTouchAction: null,
      };
    }

    case 'SELECT_FEATURE': {
      if (state.battleStatus !== 'ongoing' || state.turnPhase !== 'party') return state;
      return {
        ...state,
        selectedFeatureId: action.featureId,
        selectedMode: 'skill',
        pendingTouchAction: null,
      };
    }

    case 'SET_PENDING_TOUCH_ACTION': {
      const nextPending = action.pending || null;
      const nextHover = nextPending?.tile
        ? { x: nextPending.tile.x, z: nextPending.tile.z }
        : action.clearHover
          ? null
          : state.hoveredTile;
      return {
        ...state,
        pendingTouchAction: nextPending,
        hoveredTile: nextHover,
      };
    }

    case 'TOGGLE_DIVINE_SMITE': {
      return {
        ...state,
        useDivineSmite:
          action.value !== undefined ? Boolean(action.value) : !state.useDivineSmite,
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
      const prevBonus = Boolean(
        state.bonusUsedByUnit[unitId] || prevUnitTurn.bonusUsed
      );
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
          [unitId]: makeUnitTurnEntry(
            Math.max(0, prevUnitTurn.remainingMovePoints - spentCost),
            prevUnitTurn.hasActed,
            prevBonus
          ),
        },
        lastMovePath: waypoints,
        pendingTouchAction: null,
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
      if (state.turnPhase === 'party' && state.unitTurnState[attackerId]?.hasActed) {
        return state;
      }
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
      const prevBonus = Boolean(
        state.bonusUsedByUnit[attackerId] || prevAttackerState.bonusUsed
      );

      const nextDeathSaves = result?.deathSaves || state.deathSaves;
      const nextStatus = evaluateOutcome(updatedUnits, nextDeathSaves, state.enableDeathSaves);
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

      // Deduct spell slot locally if Divine Smite fired in standalone mode
      let nextSpellSlots = result?.spellSlots || state.spellSlots;
      if (!result?.spellSlots && result?.smiteConsumedSlot > 0) {
        nextSpellSlots = decrementSpellSlotInState(
          nextSpellSlots,
          result.smiteConsumedSlot
        );
      }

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
        spellSlots: nextSpellSlots,
        useDivineSmite: result?.smiteConsumedSlot > 0 ? false : state.useDivineSmite,
        deathSaves: nextDeathSaves,
        battleStatus: nextStatus,
        isAnimating: nextStatus !== 'ongoing' ? false : state.isAnimating,
        lastSelectedAllyId: nextSelectedAlly,
        selectedMode:
          state.turnPhase === 'party' && attackerId === state.activeUnitId
            ? 'move'
            : state.selectedMode,
        pendingTouchAction: null,
        unitTurnState: {
          ...state.unitTurnState,
          [attackerId]: makeUnitTurnEntry(
            prevAttackerState.remainingMovePoints,
            true,
            prevBonus
          ),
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

    case 'APPLY_SPELL': {
      const { casterId, spell, fromPos, targetPos, aoeTiles, result } = action;
      const profile = spell?.tactical || parseSpellTacticalProfile(spell);
      const isBonus = profile.castingTime === 'bonus';
      const prevTurn = state.unitTurnState[casterId] || {
        remainingMovePoints: 0,
        hasActed: false,
      };
      const prevBonus = Boolean(
        state.bonusUsedByUnit[casterId] || prevTurn.bonusUsed
      );

      if (state.turnPhase === 'party') {
        if (isBonus && prevBonus) return state;
        if (!isBonus && prevTurn.hasActed) return state;
        if ((spell?.level || 0) > 0 && !hasSpellSlotInState(state.spellSlots, spell)) {
          return state;
        }
      }

      const heroUnit = findHeroUnit(state.units);
      const heroId = heroUnit?.id || 'player';
      const impacts = result?.impacts || [];

      const impactMap = new Map(impacts.map((imp) => [imp.unitId, imp]));
      let revivedPlayer = false;
      const updatedUnits = state.units.map((u) => {
        const imp = impactMap.get(u.id);
        if (!imp) return u;
        if (imp.isHeal && imp.amount > 0) {
          if (u.id === heroId && u.hp <= 0) revivedPlayer = true;
          return { ...u, hp: Math.min(u.maxHp, u.hp + imp.amount) };
        }
        if (!imp.isHeal && imp.amount > 0) {
          return { ...u, hp: Math.max(0, u.hp - imp.amount) };
        }
        return u;
      });

      let nextSpellSlots = result?.spellSlots || state.spellSlots;
      if (!result?.spellSlots && (spell?.level || 0) > 0) {
        nextSpellSlots = decrementSpellSlotInState(nextSpellSlots, spell.level);
      }

      const bonusMove = result?.bonusMovePoints || 0;
      const nextCasterBonus = isBonus ? true : prevBonus;
      const nextCasterHasActed = isBonus ? prevTurn.hasActed : true;

      const nextTurnState = {
        ...state.unitTurnState,
        [casterId]: makeUnitTurnEntry(
          prevTurn.remainingMovePoints + bonusMove,
          nextCasterHasActed,
          nextCasterBonus
        ),
      };
      if (revivedPlayer && casterId !== heroId) {
        nextTurnState[heroId] = makeUnitTurnEntry(
          parseSpeedToMovePoints(
            updatedUnits.find((u) => u.id === heroId)?.speed ?? 30
          ),
          false,
          false
        );
      }

      const nextBonusUsed = {
        ...state.bonusUsedByUnit,
        [casterId]: nextCasterBonus,
        ...(revivedPlayer && casterId !== heroId ? { [heroId]: false } : {}),
      };

      const nextConditions = result?.conditionAdded
        ? Array.from(new Set([...state.playerConditions, result.conditionAdded]))
        : state.playerConditions;
      const nextDeathSaves = revivedPlayer
        ? { successes: 0, failures: 0 }
        : state.deathSaves;
      const nextStatus = evaluateOutcome(updatedUnits, nextDeathSaves, state.enableDeathSaves);
      const theme = getSpellDamageTheme(
        result?.damageType || spell?.damageType,
        spell?.type
      );

      return {
        ...state,
        activeUnitId: casterId,
        units: updatedUnits,
        spellSlots: nextSpellSlots,
        unitTurnState: nextTurnState,
        bonusUsedByUnit: nextBonusUsed,
        playerConditions: nextConditions,
        deathSaves: nextDeathSaves,
        battleStatus: nextStatus,
        isAnimating: nextStatus !== 'ongoing' ? false : state.isAnimating,
        selectedMode: 'move',
        pendingTouchAction: null,
        lastBoardEffect: {
          id: `vfx_spl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          kind: result?.kind === 'heal' ? 'heal' : result?.kind === 'buff' ? 'buff' : 'spell',
          spellName: spell?.name || 'Spell',
          damageType: result?.damageType || spell?.damageType || 'Force',
          themeHex: theme.hex,
          glowHex: theme.glowHex,
          calloutRGB: theme.calloutRGB,
          fromPos: fromPos ? { ...fromPos } : null,
          targetPos: targetPos ? { ...targetPos } : fromPos ? { ...fromPos } : null,
          aoeTiles: aoeTiles || [],
          impacts: impacts.map((imp) => ({
            ...imp,
            pos: state.unitPositions[imp.unitId] || targetPos || fromPos,
          })),
        },
        combatLog: [
          ...state.combatLog,
          makeLogEntry(result?.summary || `${spell?.name} cast.`, 'spell', result),
        ],
      };
    }

    case 'APPLY_CONSUMABLE': {
      const { actorId, targetId, item, result } = action;
      const prevActorTurn = state.unitTurnState[actorId] || {
        remainingMovePoints: 0,
        hasActed: false,
      };
      if (
        state.turnPhase === 'party' &&
        (state.bonusUsedByUnit[actorId] || prevActorTurn.bonusUsed)
      ) {
        return state;
      }

      const heroUnit = findHeroUnit(state.units);
      const heroId = heroUnit?.id || 'player';
      const healAmount = result?.totalHeal ?? 0;
      const revivedAlly =
        (state.units.find((u) => u.id === targetId)?.hp ?? 0) <= 0 && healAmount > 0;

      const updatedUnits = state.units.map((u) =>
        u.id === targetId ? { ...u, hp: Math.min(u.maxHp, u.hp + healAmount) } : u
      );

      let nextConsumables = result?.consumables;
      if (!nextConsumables) {
        nextConsumables = state.consumables
          .map((c) =>
            c.id === item?.id ? { ...c, quantity: (c.quantity ?? 1) - 1 } : c
          )
          .filter((c) => (c.quantity ?? 0) > 0);
      }

      const nextTurnState = {
        ...state.unitTurnState,
        [actorId]: makeUnitTurnEntry(
          prevActorTurn.remainingMovePoints,
          prevActorTurn.hasActed,
          true
        ),
      };
      const nextBonusUsed = {
        ...state.bonusUsedByUnit,
        [actorId]: true,
      };

      if (revivedAlly) {
        const revivedUnit = updatedUnits.find((u) => u.id === targetId);
        nextTurnState[targetId] = makeUnitTurnEntry(
          parseSpeedToMovePoints(revivedUnit?.speed ?? 30),
          false,
          targetId === actorId
        );
        if (targetId !== actorId) {
          nextBonusUsed[targetId] = false;
        }
      }

      const nextDeathSaves =
        targetId === heroId && healAmount > 0
          ? { successes: 0, failures: 0 }
          : state.deathSaves;
      const targetPos = state.unitPositions[targetId] || state.unitPositions[actorId];

      return {
        ...state,
        units: updatedUnits,
        consumables: nextConsumables,
        selectedItemId: nextConsumables.some((c) => c.id === state.selectedItemId)
          ? state.selectedItemId
          : nextConsumables[0]?.id || null,
        unitTurnState: nextTurnState,
        bonusUsedByUnit: nextBonusUsed,
        deathSaves: nextDeathSaves,
        pendingTouchAction: null,
        playerConditions:
          targetId === heroId && healAmount > 0
            ? state.playerConditions.filter((c) => c !== 'unconscious')
            : state.playerConditions,
        lastBoardEffect: {
          id: `vfx_itm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          kind: 'heal',
          spellName: item?.name || 'Potion',
          damageType: 'heal',
          themeHex: '#34d399',
          glowHex: '#fde047',
          calloutRGB: [74, 222, 128],
          fromPos: state.unitPositions[actorId] || targetPos,
          targetPos,
          aoeTiles: [],
          impacts: (result?.impacts || []).map((imp) => ({
            ...imp,
            pos: state.unitPositions[imp.unitId] || targetPos,
          })),
        },
        combatLog: [
          ...state.combatLog,
          makeLogEntry(result?.summary || 'Used potion.', 'heal', result),
        ],
      };
    }

    case 'APPLY_FEATURE': {
      const { actorId, feature, result } = action;
      const actionType = result?.actionType || feature?.actionType || 'action';
      const prevTurn = state.unitTurnState[actorId] || {
        remainingMovePoints: 0,
        hasActed: false,
      };
      const prevBonus = Boolean(
        state.bonusUsedByUnit[actorId] || prevTurn.bonusUsed
      );
      if (state.turnPhase === 'party') {
        if (actionType === 'action' && prevTurn.hasActed) return state;
        if (actionType === 'bonus' && prevBonus) return state;
      }

      const impacts = result?.impacts || [];
      const impactMap = new Map(impacts.map((imp) => [imp.unitId, imp]));

      const updatedUnits = state.units.map((u) => {
        const imp = impactMap.get(u.id);
        if (!imp) return u;
        if (imp.isHeal && imp.amount > 0) {
          return { ...u, hp: Math.min(u.maxHp, u.hp + imp.amount) };
        }
        if (!imp.isHeal && imp.amount > 0) {
          return { ...u, hp: Math.max(0, u.hp - imp.amount) };
        }
        return u;
      });

      const bonusMove = result?.bonusMovePoints || 0;
      const nextHasActed = result?.refreshAction
        ? false
        : actionType === 'action'
          ? true
          : prevTurn.hasActed;
      const nextActorBonus = actionType === 'bonus' ? true : prevBonus;

      const nextBonusUsed = {
        ...state.bonusUsedByUnit,
        [actorId]: nextActorBonus,
      };

      const nextConditions = result?.conditionAdded
        ? Array.from(new Set([...state.playerConditions, result.conditionAdded]))
        : state.playerConditions;
      const nextStatus = evaluateOutcome(
        updatedUnits,
        state.deathSaves,
        state.enableDeathSaves
      );
      const actorPos = state.unitPositions[actorId];
      const isHeal = result?.kind === 'heal';
      const theme = getSpellDamageTheme(
        result?.damageType || 'Force',
        isHeal ? 'heal' : 'buff'
      );

      return {
        ...state,
        units: updatedUnits,
        unitTurnState: {
          ...state.unitTurnState,
          [actorId]: makeUnitTurnEntry(
            prevTurn.remainingMovePoints + bonusMove,
            nextHasActed,
            nextActorBonus
          ),
        },
        bonusUsedByUnit: nextBonusUsed,
        featureCooldowns: result?.featureCooldowns || state.featureCooldowns,
        playerConditions: nextConditions,
        selectedFeatureId: null,
        selectedMode: bonusMove > 0 || actionType === 'action' ? 'move' : state.selectedMode,
        pendingTouchAction: null,
        battleStatus: nextStatus,
        isAnimating: nextStatus !== 'ongoing' ? false : state.isAnimating,
        lastBoardEffect: {
          id: `vfx_ft_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          kind: isHeal ? 'heal' : result?.kind === 'damage' ? 'spell' : 'buff',
          spellName: feature?.name || 'Skill',
          damageType: result?.damageType || (isHeal ? 'heal' : 'Radiant'),
          themeHex: isHeal ? '#34d399' : theme.hex,
          glowHex: theme.glowHex,
          calloutRGB: isHeal ? [74, 222, 128] : [253, 224, 71],
          fromPos: actorPos,
          targetPos: actorPos,
          aoeTiles: [],
          impacts: impacts.map((imp) => ({
            ...imp,
            pos: state.unitPositions[imp.unitId] || actorPos,
          })),
        },
        combatLog: [
          ...state.combatLog,
          makeLogEntry(result?.summary || `Activated ${feature?.name}.`, 'skill', result),
        ],
      };
    }

    case 'APPLY_DEATH_SAVE': {
      const { result } = action;
      const revived = Boolean(result?.revived);
      const dead = Boolean(result?.dead);
      const heroUnit = findHeroUnit(state.units);
      const heroId = heroUnit?.id || 'player';

      const updatedUnits = revived
        ? state.units.map((u) =>
            u.id === heroId ? { ...u, hp: Math.max(1, result?.regainedHp || 1) } : u
          )
        : state.units;

      const nextDeathSaves = result?.deathSaves || state.deathSaves;
      const nextStatus = dead
        ? 'defeat'
        : evaluateOutcome(updatedUnits, nextDeathSaves, state.enableDeathSaves);
      const playerPos = state.unitPositions[heroId];

      const nextTurnState = revived
        ? {
            ...state.unitTurnState,
            [heroId]: makeUnitTurnEntry(
              parseSpeedToMovePoints(
                updatedUnits.find((u) => u.id === heroId)?.speed ?? 30
              ),
              false,
              false
            ),
          }
        : state.unitTurnState;

      const nextBonusUsed = revived
        ? { ...state.bonusUsedByUnit, [heroId]: false }
        : state.bonusUsedByUnit;

      return {
        ...state,
        units: updatedUnits,
        unitTurnState: nextTurnState,
        bonusUsedByUnit: nextBonusUsed,
        deathSaves: nextDeathSaves,
        deathSaveRolledThisRound: !revived,
        playerConditions: revived
          ? state.playerConditions.filter((c) => c !== 'unconscious')
          : state.playerConditions,
        battleStatus: nextStatus,
        lastBoardEffect: playerPos
          ? {
              id: `vfx_ds_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              kind: revived ? 'heal' : 'buff',
              spellName: 'Death Save',
              damageType: revived ? 'heal' : 'Force',
              themeHex: revived ? '#34d399' : result?.success ? '#fbbf24' : '#ef4444',
              glowHex: '#fde047',
              calloutRGB: revived
                ? [74, 222, 128]
                : result?.success
                  ? [253, 224, 71]
                  : [248, 113, 113],
              fromPos: playerPos,
              targetPos: playerPos,
              aoeTiles: [],
              impacts: [
                {
                  unitId: heroId,
                  unitName: heroUnit?.name || 'Hero',
                  isHeal: revived,
                  isBuff: !revived,
                  hit: true,
                  amount: revived ? 1 : 0,
                  pos: playerPos,
                  label: revived
                    ? 'NAT 20! +1 HP'
                    : result?.success
                      ? `SAVE ${result.roll} (OK)`
                      : `FAIL (${result.roll})`,
                  subLabel: revived
                    ? 'HEROIC REVIVAL'
                    : `${nextDeathSaves.successes}S / ${nextDeathSaves.failures}F`,
                },
              ],
            }
          : state.lastBoardEffect,
        combatLog: [
          ...state.combatLog,
          makeLogEntry(result?.summary || 'Rolled Death Save.', 'death-save', result),
        ],
      };
    }

    case 'SYNC_UNIT_VITALS': {
      if (!action.encounter) return state;
      const enc = action.encounter;
      const prevEnc = action.prevEncounter || null;
      const { units: incomingUnits } = normalizeEncounterUnits(enc);
      if (!incomingUnits.length) return state;

      const prevUnits = prevEnc ? normalizeEncounterUnits(prevEnc).units : [];
      const prevUnitsById = new Map(prevUnits.map((u) => [u.id, u]));
      const incomingById = new Map(incomingUnits.map((u) => [u.id, u]));

      let unitsChanged = false;
      const mergedUnits = state.units.map((u) => {
        const inc = incomingById.get(u.id);
        if (!inc) return u;
        const prevInc = prevUnitsById.get(u.id);
        const hpChangedExternally = !prevInc || inc.hp !== prevInc.hp;
        // Never revive dead enemies mid-combat; only apply external HP deltas
        const nextHp =
          u.isEnemy && u.hp <= 0
            ? 0
            : hpChangedExternally
              ? inc.hp
              : u.hp;
        const nextMaxHp = inc.maxHp ?? u.maxHp;
        const nextAc = inc.ac ?? u.ac;
        const nextPortrait = inc.portrait !== undefined ? inc.portrait : u.portrait;
        const nextConds = inc.conditions || u.conditions;
        const condsChanged =
          (nextConds || []).join('|') !== (u.conditions || []).join('|');
        if (
          nextHp === u.hp &&
          nextMaxHp === u.maxHp &&
          nextAc === u.ac &&
          nextPortrait === u.portrait &&
          !condsChanged
        ) {
          return u;
        }
        unitsChanged = true;
        return {
          ...u,
          hp: nextHp,
          maxHp: nextMaxHp,
          ac: nextAc,
          portrait: nextPortrait,
          weapons: inc.weapons?.length ? inc.weapons : u.weapons,
          actions: inc.actions?.length ? inc.actions : u.actions,
          conditions: nextConds,
        };
      });

      const finalUnits = unitsChanged ? mergedUnits : state.units;
      const heroUnit = findHeroUnit(finalUnits);
      const heroId = heroUnit?.id || 'player';

      // Delta-sync spellSlots so untouched static props never overwrite spent slots
      let mergedSpellSlots = state.spellSlots;
      let slotsChanged = false;
      if (enc.spellSlots) {
        const candidateSlots = { ...(state.spellSlots || {}) };
        for (const [slotKey, incSlot] of Object.entries(enc.spellSlots)) {
          const prevSlot = prevEnc?.spellSlots?.[slotKey];
          const prevCur =
            typeof prevSlot === 'number' ? prevSlot : prevSlot?.current;
          const incCur =
            typeof incSlot === 'number' ? incSlot : incSlot?.current;
          const curStateSlot = candidateSlots[slotKey];
          const curStateVal =
            typeof curStateSlot === 'number' ? curStateSlot : curStateSlot?.current;
          const slotChangedExternally = prevCur === undefined || incCur !== prevCur;
          if (slotChangedExternally) {
            if (curStateVal !== incCur) {
              candidateSlots[slotKey] = incSlot;
              slotsChanged = true;
            }
          } else if (curStateSlot === undefined) {
            candidateSlots[slotKey] = incSlot;
            slotsChanged = true;
          }
        }
        if (slotsChanged) {
          mergedSpellSlots = candidateSlots;
        }
      }

      // Delta-sync consumables so spending a potion locally isn't clobbered by stale props
      let nextConsumables = state.consumables;
      let consumablesChanged = false;
      if (enc.consumables) {
        const sig = (list) =>
          (list || []).map((c) => `${c.id}:${c.quantity ?? 1}`).join('|');
        const nextSig = sig(enc.consumables);
        if (
          (!prevEnc?.consumables || nextSig !== sig(prevEnc.consumables)) &&
          nextSig !== sig(state.consumables)
        ) {
          nextConsumables = enc.consumables;
          consumablesChanged = true;
        }
      }

      // Strictly preserve current-round unitTurnState & bonusUsedByUnit (only one-way lock if sidebar spent an action in same round)
      let nextTurnState = state.unitTurnState;
      let nextBonusUsed = state.bonusUsedByUnit;
      const sameCombatRound =
        enc.combatRound === undefined || enc.combatRound === state.roundNumber;
      if (sameCombatRound && state.turnPhase === 'party') {
        const externalActionSpent =
          enc.actionUsed === true && Boolean(prevEnc && !prevEnc.actionUsed);
        const externalBonusSpent =
          enc.bonusActionUsed === true &&
          Boolean(prevEnc && !prevEnc.bonusActionUsed);
        if (externalActionSpent || externalBonusSpent) {
          const curHeroTurn = state.unitTurnState[heroId] || {
            remainingMovePoints: parseSpeedToMovePoints(heroUnit?.speed ?? 30),
            hasActed: false,
          };
          const nextHeroBonus =
            externalBonusSpent ||
            Boolean(state.bonusUsedByUnit[heroId] || curHeroTurn.bonusUsed);
          const nextHeroActed = externalActionSpent || curHeroTurn.hasActed;
          nextTurnState = {
            ...state.unitTurnState,
            [heroId]: makeUnitTurnEntry(
              curHeroTurn.remainingMovePoints,
              nextHeroActed,
              nextHeroBonus
            ),
          };
          nextBonusUsed = {
            ...state.bonusUsedByUnit,
            [heroId]: nextHeroBonus,
          };
        }
      }

      const incDeathSaves = enc.deathSaves;
      const deathSavesChanged =
        Boolean(incDeathSaves) &&
        (incDeathSaves.successes !== state.deathSaves?.successes ||
          incDeathSaves.failures !== state.deathSaves?.failures);
      const nextDeathSaves = deathSavesChanged ? incDeathSaves : state.deathSaves;

      const nextStatus = evaluateOutcome(
        finalUnits,
        nextDeathSaves,
        state.enableDeathSaves
      );
      let nextActiveId = state.activeUnitId;
      if (state.turnPhase === 'party') {
        const curActive = finalUnits.find((u) => u.id === nextActiveId);
        if (
          !curActive ||
          curActive.isEnemy ||
          (curActive.hp <= 0 && !(curActive.id === heroId && state.enableDeathSaves))
        ) {
          nextActiveId =
            finalUnits.find((u) => !u.isEnemy && u.hp > 0)?.id || heroId;
        }
      }

      const spellSig = (list) => (list || []).map((s) => s?.id || s).join('|');
      const spellsChanged =
        Boolean(enc.availableSpells) &&
        spellSig(enc.availableSpells) !== spellSig(state.availableSpells);
      const nextSpells = spellsChanged
        ? hydrateSpellList(enc.availableSpells)
        : state.availableSpells;

      const nextConditions =
        enc.conditions &&
        enc.conditions.join('|') !== (state.playerConditions || []).join('|')
          ? enc.conditions
          : state.playerConditions;
      const nextCanDivineSmite =
        enc.canDivineSmite !== undefined ? enc.canDivineSmite : state.canDivineSmite;
      const nextSpellSaveDc = enc.spellSaveDc ?? state.spellSaveDc;
      const nextSpellAttackBonus = enc.spellAttackBonus ?? state.spellAttackBonus;
      const nextAnimating = nextStatus !== 'ongoing' ? false : state.isAnimating;

      if (
        !unitsChanged &&
        !slotsChanged &&
        !consumablesChanged &&
        nextTurnState === state.unitTurnState &&
        nextBonusUsed === state.bonusUsedByUnit &&
        !spellsChanged &&
        !deathSavesChanged &&
        nextConditions === state.playerConditions &&
        nextActiveId === state.activeUnitId &&
        nextStatus === state.battleStatus &&
        nextCanDivineSmite === state.canDivineSmite &&
        nextSpellSaveDc === state.spellSaveDc &&
        nextSpellAttackBonus === state.spellAttackBonus &&
        nextAnimating === state.isAnimating
      ) {
        return state;
      }

      return {
        ...state,
        units: finalUnits,
        activeUnitId: nextActiveId,
        unitTurnState: nextTurnState,
        bonusUsedByUnit: nextBonusUsed,
        availableSpells: nextSpells,
        spellSlots: mergedSpellSlots,
        consumables: nextConsumables,
        selectedItemId: nextConsumables.some((c) => c.id === state.selectedItemId)
          ? state.selectedItemId
          : nextConsumables[0]?.id || null,
        classFeatures: enc.classFeatures || state.classFeatures,
        canDivineSmite: nextCanDivineSmite,
        featureCooldowns: enc.featureCooldowns || state.featureCooldowns,
        deathSaves: nextDeathSaves,
        pendingTouchAction: null,
        playerConditions: nextConditions,
        spellSaveDc: nextSpellSaveDc,
        spellAttackBonus: nextSpellAttackBonus,
        battleStatus: nextStatus,
        isAnimating: nextAnimating,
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
        pendingTouchAction: null,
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
      const heroUnit = findHeroUnit(state.units);
      const heroId = heroUnit?.id || 'player';
      const livingAlly =
        state.units.find(
          (u) => u.id === state.lastSelectedAllyId && !u.isEnemy && u.hp > 0
        ) || state.units.find((u) => !u.isEnemy && u.hp > 0);

      const nextActiveId =
        heroUnit && heroUnit.hp <= 0 && !livingAlly
          ? heroId
          : livingAlly?.id || heroId;

      return {
        ...state,
        turnPhase: 'party',
        roundNumber: nextRound,
        activeUnitId: nextActiveId,
        lastSelectedAllyId: livingAlly?.id || state.lastSelectedAllyId,
        unitTurnState: buildRoundUnitTurnState(state.units),
        bonusUsedByUnit: buildRoundBonusTurnState(state.units),
        deathSaveRolledThisRound: false,
        playerConditions: state.playerConditions.filter(
          (c) => !['dodging', 'shielded', 'hidden'].includes(c)
        ),
        selectedMode: 'move',
        pendingTouchAction: null,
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
 * React hook managing Shared Party Initiative D&D 5e combat on the 12x12 grid,
 * including Spells (single & AoE), Bonus Action Potions, Dodge, Class Features, and Death Saves.
 */
export function useTacticalBattle(
  initialEncounter = MOCK_ENCOUNTER,
  {
    onResolveAttack,
    onResolveSpell,
    onResolveConsumable,
    onResolveFeature,
    onResolveDeathSave,
    onRoundStart,
    onBattleComplete,
    autoRunEnemyTurns = true,
    enemyTurnDelayMs = 500,
  } = {}
) {
  const [state, rawDispatch] = useReducer(
    tacticalBattleReducer,
    initialEncounter,
    createInitialBattleState
  );

  // Live synchronous stateRef so rapid same-tick actions & async AI timers always read fresh state
  const stateRef = useRef(state);
  stateRef.current = state;

  const dispatch = useCallback((action) => {
    stateRef.current = tacticalBattleReducer(stateRef.current, action);
    rawDispatch(action);
  }, []);

  const callbacksRef = useRef({
    onResolveAttack,
    onResolveSpell,
    onResolveConsumable,
    onResolveFeature,
    onResolveDeathSave,
    onRoundStart,
    onBattleComplete,
  });
  callbacksRef.current = {
    onResolveAttack,
    onResolveSpell,
    onResolveConsumable,
    onResolveFeature,
    onResolveDeathSave,
    onRoundStart,
    onBattleComplete,
  };

  const enemyTurnDelayMsRef = useRef(enemyTurnDelayMs);
  enemyTurnDelayMsRef.current = enemyTurnDelayMs;

  // Strict per-round lock ensuring parent re-renders NEVER re-trigger runEnemyPhase in the same round
  const enemyPhaseLockRef = useRef(null);
  const enemyTimersRef = useRef([]);
  const unmountedRef = useRef(false);
  const resetEpochRef = useRef(0);

  const clearEnemyTimers = useCallback(() => {
    enemyTimersRef.current.forEach((id) => clearTimeout(id));
    enemyTimersRef.current = [];
  }, []);

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      clearEnemyTimers();
      enemyPhaseLockRef.current = null;
    };
  }, [clearEnemyTimers]);

  const {
    encounterId,
    environment,
    encounterTitle,
    terrainFeature,
    scenePresetId,
    sceneTheme,
    grid,
    units,
    unitPositions,
    turnOrder,
    turnPhase,
    roundNumber,
    activeUnitId,
    unitTurnState,
    bonusUsedByUnit,
    selectedMode,
    selectedSpellId,
    selectedItemId,
    selectedFeatureId,
    useDivineSmite,
    enableDeathSaves,
    availableSpells,
    spellSlots,
    consumables,
    classFeatures,
    canDivineSmite,
    featureCooldowns,
    deathSaves,
    deathSaveRolledThisRound,
    playerConditions,
    spellSaveDc,
    spellAttackBonus,
    hoveredTile,
    pendingTouchAction: rawPendingTouchAction,
    isAnimating,
    lastMovePath,
    lastMoveEvent,
    lastAttack,
    lastBoardEffect,
    battleStatus,
    combatLog,
  } = state;

  const prevEncounterPropRef = useRef(initialEncounter);
  const prevEncounterIdRef = useRef(getStableEncounterId(initialEncounter));

  useEffect(() => {
    const prevProp = prevEncounterPropRef.current;
    if (prevProp === initialEncounter) return;
    prevEncounterPropRef.current = initialEncounter;

    const nextEncounterId = getStableEncounterId(initialEncounter);
    if (nextEncounterId === prevEncounterIdRef.current) {
      dispatch({
        type: 'SYNC_UNIT_VITALS',
        encounter: initialEncounter,
        prevEncounter: prevProp,
      });
    } else {
      prevEncounterIdRef.current = nextEncounterId;
      resetEpochRef.current += 1;
      clearEnemyTimers();
      enemyPhaseLockRef.current = null;
      dispatch({ type: 'RESET_BATTLE', encounter: initialEncounter });
    }
  }, [initialEncounter, dispatch, clearEnemyTimers]);

  const activeUnit = useMemo(
    () => units.find((u) => u.id === activeUnitId) || units[0],
    [units, activeUnitId]
  );
  const playerUnit = useMemo(() => findHeroUnit(units), [units]);
  const heroId = playerUnit?.id || 'player';

  const activeUnitPos = unitPositions[activeUnitId];
  const currentUnitTurn = unitTurnState[activeUnitId] || {
    remainingMovePoints: 0,
    hasActed: false,
  };
  const remainingMovePoints = currentUnitTurn.remainingMovePoints;
  const hasActed = Boolean(currentUnitTurn.hasActed);
  const hasBonusActed = Boolean(
    bonusUsedByUnit[activeUnitId] || currentUnitTurn.bonusUsed
  );

  const selectedSpell = useMemo(
    () =>
      availableSpells.find((s) => s.id === selectedSpellId) ||
      availableSpells[0] ||
      null,
    [availableSpells, selectedSpellId]
  );

  const selectedItem = useMemo(
    () =>
      consumables.find((i) => i.id === selectedItemId) ||
      consumables[0] ||
      null,
    [consumables, selectedItemId]
  );

  const dodgeSkill = useMemo(
    () => ({
      id: 'dodge',
      featKey: 'dodge',
      name: 'Dodge',
      actionType: 'action',
      targetMode: 'self',
      rangeFeet: 0,
      description: 'Imposes Disadvantage on incoming attacks until next round.',
    }),
    []
  );

  const selectedFeature = useMemo(() => {
    if (selectedFeatureId === 'dodge') return dodgeSkill;
    return classFeatures.find((f) => f.id === selectedFeatureId) || null;
  }, [selectedFeatureId, classFeatures, dodgeSkill]);

  const hasAvailableSlotForSpell = useCallback(
    (spell) => hasSpellSlotInState(spellSlots, spell),
    [spellSlots]
  );

  const canCastSelectedSpellNow = useMemo(() => {
    if (!selectedSpell || !activeUnit || activeUnit.isEnemy || activeUnit.hp <= 0) {
      return false;
    }
    const isSpellCaster =
      activeUnit.id === heroId ||
      (Array.isArray(activeUnit.spells) && activeUnit.spells.length > 0);
    if (!isSpellCaster) return false;
    const profile = selectedSpell.tactical || parseSpellTacticalProfile(selectedSpell);
    if (!hasAvailableSlotForSpell(selectedSpell)) return false;
    if (profile.castingTime === 'bonus') return !hasBonusActed;
    return !hasActed;
  }, [
    selectedSpell,
    activeUnit,
    heroId,
    hasAvailableSlotForSpell,
    hasBonusActed,
    hasActed,
  ]);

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

  // AoE / Spell Target Tile Highlight Preview when hovering on the 12x12 grid in 'spell' mode
  const aoePreview = useMemo(() => {
    if (
      turnPhase !== 'party' ||
      selectedMode !== 'spell' ||
      isAnimating ||
      !canCastSelectedSpellNow ||
      !selectedSpell ||
      !activeUnitPos
    ) {
      return null;
    }
    const profile = selectedSpell.tactical || parseSpellTacticalProfile(selectedSpell);
    const originTile = profile.selfCenteredAoE ? activeUnitPos : hoveredTile;
    if (!originTile) return null;
    const tiles = getAffectedSpellTiles(grid, activeUnitPos, originTile, profile);
    if (tiles.length === 0) return null;
    return {
      tiles,
      themeHex: profile.themeHex,
      glowHex: profile.glowHex,
      isAoE: profile.isAoE,
    };
  }, [
    turnPhase,
    selectedMode,
    isAnimating,
    canCastSelectedSpellNow,
    selectedSpell,
    activeUnitPos,
    hoveredTile,
    grid,
  ]);

  // Valid target unit IDs across Weapon ('melee'/'ranged'), 'spell', 'item', and 'skill' modes
  const validTargetIds = useMemo(() => {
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

    if (selectedMode === 'spell') {
      if (!canCastSelectedSpellNow || !selectedSpell) return [];
      const profile = selectedSpell.tactical || parseSpellTacticalProfile(selectedSpell);
      if (profile.targetTeam === 'self') return [activeUnit.id];
      if (profile.targetTeam === 'ally') {
        return units
          .filter((u) => {
            if (u.isEnemy) return false;
            if (selectedSpell.type !== 'heal' && u.hp <= 0) return false;
            const tPos = unitPositions[u.id];
            if (!tPos) return false;
            return canCastSpellAtTile(grid, activeUnitPos, tPos, profile);
          })
          .map((u) => u.id);
      }
      return units
        .filter((u) => {
          if (!u.isEnemy || u.hp <= 0) return false;
          const tPos = unitPositions[u.id];
          if (!tPos) return false;
          return canCastSpellAtTile(grid, activeUnitPos, tPos, profile);
        })
        .map((u) => u.id);
    }

    if (selectedMode === 'item') {
      if (hasBonusActed || !selectedItem) return [];
      return units
        .filter((u) => {
          if (u.isEnemy) return false;
          const tPos = unitPositions[u.id];
          if (!tPos) return false;
          return getDistanceFeet(activeUnitPos, tPos) <= 5;
        })
        .map((u) => u.id);
    }

    if (selectedMode === 'skill') {
      if (!selectedFeature || activeUnitId !== heroId) return [];
      const aType = selectedFeature.actionType || 'action';
      if (aType === 'action' && hasActed) return [];
      if (aType === 'bonus' && hasBonusActed) return [];
      if (selectedFeature.targetMode === 'enemy') {
        return units
          .filter((u) => {
            if (!u.isEnemy || u.hp <= 0) return false;
            const tPos = unitPositions[u.id];
            return (
              tPos &&
              getDistanceFeet(activeUnitPos, tPos) <= (selectedFeature.rangeFeet || 5)
            );
          })
          .map((u) => u.id);
      }
      if (selectedFeature.targetMode === 'ally') {
        return units
          .filter((u) => {
            if (u.isEnemy) return false;
            const tPos = unitPositions[u.id];
            return (
              tPos &&
              getDistanceFeet(activeUnitPos, tPos) <= (selectedFeature.rangeFeet || 5)
            );
          })
          .map((u) => u.id);
      }
      return [heroId];
    }

    if (hasActed) return [];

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
    activeUnitId,
    activeUnitPos,
    heroId,
    hasActed,
    hasBonusActed,
    battleStatus,
    selectedMode,
    canCastSelectedSpellNow,
    selectedSpell,
    selectedItem,
    selectedFeature,
    units,
    unitPositions,
    grid,
  ]);

  const selectAlly = useCallback(
    (unitId) => {
      dispatch({ type: 'SELECT_ALLY', unitId });
    },
    [dispatch]
  );

  const setSelectedMode = useCallback(
    (mode) => {
      dispatch({ type: 'SET_SELECTED_MODE', mode });
    },
    [dispatch]
  );

  const selectSpell = useCallback(
    (spellId) => {
      dispatch({ type: 'SELECT_SPELL', spellId });
    },
    [dispatch]
  );

  const selectItem = useCallback(
    (itemId) => {
      dispatch({ type: 'SELECT_ITEM', itemId });
    },
    [dispatch]
  );

  const selectFeature = useCallback(
    (featureId) => {
      dispatch({ type: 'SELECT_FEATURE', featureId });
    },
    [dispatch]
  );

  const toggleDivineSmite = useCallback(
    (value) => {
      dispatch({ type: 'TOGGLE_DIVINE_SMITE', value });
    },
    [dispatch]
  );

  const setHoveredTile = useCallback(
    (tile) => {
      dispatch({ type: 'SET_HOVERED_TILE', tile });
    },
    [dispatch]
  );

  const moveUnit = useCallback(
    (targetTile) => {
      const cur = stateRef.current;
      const curActive = cur.units.find((u) => u.id === cur.activeUnitId);
      const curPos = cur.unitPositions[cur.activeUnitId];
      if (
        cur.turnPhase !== 'party' ||
        cur.isAnimating ||
        !targetTile ||
        !curActive ||
        curActive.isEnemy ||
        curActive.hp <= 0 ||
        !curPos ||
        cur.battleStatus !== 'ongoing'
      ) {
        return false;
      }

      const curTurn = cur.unitTurnState[curActive.id] || {
        remainingMovePoints: 0,
        hasActed: false,
      };
      if (curTurn.remainingMovePoints <= 0) return false;

      const curOccupied = new Set();
      for (const u of cur.units) {
        if (u.hp > 0 && u.id !== curActive.id && cur.unitPositions[u.id]) {
          curOccupied.add(coordKey(cur.unitPositions[u.id].x, cur.unitPositions[u.id].z));
        }
      }

      const curReachable = getReachableTiles(
        cur.grid,
        curPos,
        curTurn.remainingMovePoints,
        curOccupied
      );
      const isReachable = curReachable.some(
        (t) => t.x === targetTile.x && t.z === targetTile.z
      );
      if (!isReachable) return false;

      const path = findPath(cur.grid, curPos, targetTile, curOccupied);
      if (path.length === 0) return false;

      const spentCost = path.reduce((acc, step) => {
        const cell = getCell(cur.grid, step.x, step.z);
        return acc + (cell?.movementCost ?? 1);
      }, 0);
      if (spentCost > curTurn.remainingMovePoints) return false;

      const destCell = getCell(cur.grid, targetTile.x, targetTile.z);
      const terrainTag =
        getTerrainTraits(destCell?.terrain).cover === 'half' ? ' (+2 AC cover)' : '';

      dispatch({
        type: 'MOVE_UNIT',
        unitId: curActive.id,
        targetTile,
        path,
        spentCost,
        logText: `${curActive.name} moves to (${targetTile.x}, ${targetTile.z})${terrainTag}.`,
      });
      return true;
    },
    [dispatch]
  );

  const attackTarget = useCallback(
    (targetUnitId, explicitWeapon = null) => {
      const cur = stateRef.current;
      const curActive = cur.units.find((u) => u.id === cur.activeUnitId);
      const curHero = findHeroUnit(cur.units);
      const curTurn = curActive ? cur.unitTurnState[curActive.id] : null;

      if (
        cur.turnPhase !== 'party' ||
        cur.isAnimating ||
        !curActive ||
        curActive.isEnemy ||
        curActive.hp <= 0 ||
        curTurn?.hasActed ||
        cur.battleStatus !== 'ongoing'
      ) {
        return null;
      }

      const defender = cur.units.find((u) => u.id === targetUnitId && u.hp > 0);
      if (!defender) return null;

      const fromPos = cur.unitPositions[curActive.id];
      const toPos = cur.unitPositions[defender.id];
      if (!fromPos || !toPos) return null;

      const attackMode = cur.selectedMode === 'ranged' ? 'ranged' : 'melee';
      const weapon = explicitWeapon || getUnitWeaponForMode(curActive, attackMode);
      const distance = getDistanceFeet(fromPos, toPos);
      if (distance > (weapon?.range || 5)) return null;

      const { hasLOS, cover } = getLineOfSightAndCover(cur.grid, fromPos, toPos);
      if (!hasLOS) return null;

      const resolver = callbacksRef.current.onResolveAttack || defaultResolveAttack;
      const result = resolver({
        attacker: curActive,
        defender,
        weapon,
        cover,
        distance,
        useDivineSmite:
          curActive.id === (curHero?.id || 'player') &&
          attackMode === 'melee' &&
          cur.useDivineSmite,
      });

      dispatch({
        type: 'APPLY_ATTACK',
        attackerId: curActive.id,
        defenderId: defender.id,
        weapon,
        fromPos,
        toPos,
        cover,
        result,
      });
      return result;
    },
    [dispatch]
  );

  // Cast a D&D 5e spell at a specific grid tile or unit ID
  const castSpell = useCallback(
    (targetTileOrUnitId = null, explicitSpell = null) => {
      const cur = stateRef.current;
      if (
        cur.turnPhase !== 'party' ||
        cur.isAnimating ||
        cur.battleStatus !== 'ongoing'
      ) {
        return null;
      }

      // Support both castSpell(target, spell) and castSpell(spell, target)
      let resolvedArgTarget = targetTileOrUnitId;
      let resolvedArgSpell = explicitSpell;
      if (
        targetTileOrUnitId &&
        typeof targetTileOrUnitId === 'object' &&
        typeof targetTileOrUnitId.x !== 'number' &&
        (targetTileOrUnitId.name ||
          targetTileOrUnitId.level !== undefined ||
          targetTileOrUnitId.castingTime ||
          targetTileOrUnitId.damageDice ||
          targetTileOrUnitId.healDice ||
          targetTileOrUnitId.type)
      ) {
        resolvedArgSpell = targetTileOrUnitId;
        resolvedArgTarget = explicitSpell;
      }

      const curHero = findHeroUnit(cur.units);
      const curActive = cur.units.find((u) => u.id === cur.activeUnitId);
      const casterUnit =
        curActive &&
        !curActive.isEnemy &&
        (resolvedArgSpell ||
          curActive.id === curHero?.id ||
          (Array.isArray(curActive.spells) && curActive.spells.length > 0))
          ? curActive
          : curHero;

      if (!casterUnit || casterUnit.hp <= 0) return null;
      const casterId = casterUnit.id;

      const curSelectedSpell =
        cur.availableSpells.find((s) => s.id === cur.selectedSpellId) ||
        cur.availableSpells[0] ||
        null;
      const rawSpell =
        typeof resolvedArgSpell === 'string'
          ? cur.availableSpells.find((s) => s.id === resolvedArgSpell)
          : resolvedArgSpell || curSelectedSpell;
      if (!rawSpell) return null;

      const spell = rawSpell.tactical
        ? rawSpell
        : { ...rawSpell, tactical: parseSpellTacticalProfile(rawSpell) };
      const profile = spell.tactical;

      // Hard-block when leveled spell slot count is 0
      if (!hasSpellSlotInState(cur.spellSlots, spell)) return null;

      // Hard-block once Action (`hasActed`) or Bonus Action (`bonusUsed`) is already spent
      const casterTurn = cur.unitTurnState[casterId] || {
        remainingMovePoints: 0,
        hasActed: false,
      };
      const casterBonusUsed = Boolean(
        cur.bonusUsedByUnit[casterId] || casterTurn.bonusUsed
      );
      if (profile.castingTime === 'bonus' && casterBonusUsed) return null;
      if (profile.castingTime !== 'bonus' && casterTurn.hasActed) return null;

      const casterPos = cur.unitPositions[casterId];
      if (!casterPos) return null;

      let resolvedTile = casterPos;
      let directUnit = null;

      if (typeof resolvedArgTarget === 'string') {
        directUnit = cur.units.find((u) => u.id === resolvedArgTarget) || null;
        if (!directUnit || !cur.unitPositions[directUnit.id]) return null;
        resolvedTile = cur.unitPositions[directUnit.id];
      } else if (
        resolvedArgTarget &&
        typeof resolvedArgTarget.x === 'number' &&
        typeof resolvedArgTarget.z === 'number'
      ) {
        resolvedTile = resolvedArgTarget;
        directUnit =
          cur.units.find(
            (u) =>
              cur.unitPositions[u.id]?.x === resolvedTile.x &&
              cur.unitPositions[u.id]?.z === resolvedTile.z &&
              (profile.targetTeam === 'ally' ? !u.isEnemy : u.isEnemy && u.hp > 0)
          ) || null;
      } else if (resolvedArgTarget == null) {
        if (profile.targetTeam === 'self' || profile.selfCenteredAoE) {
          directUnit = casterUnit;
          resolvedTile = casterPos;
        } else if (profile.targetTeam === 'ally') {
          directUnit =
            cur.units.find(
              (u) =>
                !u.isEnemy &&
                (spell.type === 'heal' ? u.hp < u.maxHp : u.hp > 0) &&
                cur.unitPositions[u.id] &&
                canCastSpellAtTile(cur.grid, casterPos, cur.unitPositions[u.id], profile)
            ) || casterUnit;
          resolvedTile = cur.unitPositions[directUnit.id] || casterPos;
        } else {
          directUnit =
            cur.units.find(
              (u) =>
                u.isEnemy &&
                u.hp > 0 &&
                cur.unitPositions[u.id] &&
                canCastSpellAtTile(cur.grid, casterPos, cur.unitPositions[u.id], profile)
            ) || null;
          if (!directUnit) return null;
          resolvedTile = cur.unitPositions[directUnit.id];
        }
      }

      if (!canCastSpellAtTile(cur.grid, casterPos, resolvedTile, profile)) {
        return null;
      }

      const aoeTiles = getAffectedSpellTiles(cur.grid, casterPos, resolvedTile, profile);
      const aoeSet = new Set(aoeTiles.map((t) => coordKey(t.x, t.z)));

      let affectedUnits = [];
      if (profile.targetTeam === 'self' && !profile.isAoE) {
        affectedUnits = [casterUnit];
      } else if (profile.isAoE) {
        affectedUnits = cur.units.filter((u) => {
          const pos = cur.unitPositions[u.id];
          if (!pos || !aoeSet.has(coordKey(pos.x, pos.z))) return false;
          if (profile.targetTeam === 'ally') {
            return !u.isEnemy && (spell.type === 'heal' || u.hp > 0);
          }
          return u.isEnemy && u.hp > 0;
        });
      } else if (directUnit) {
        if (profile.targetTeam === 'enemy' && (!directUnit.isEnemy || directUnit.hp <= 0)) {
          return null;
        }
        affectedUnits = [directUnit];
      } else {
        return null;
      }

      if (!profile.isAoE && profile.targetTeam === 'enemy' && affectedUnits.length === 0) {
        return null;
      }

      const coverByUnitId = {};
      for (const u of affectedUnits) {
        const uPos = cur.unitPositions[u.id];
        if (uPos && (uPos.x !== casterPos.x || uPos.z !== casterPos.z)) {
          coverByUnitId[u.id] = getLineOfSightAndCover(cur.grid, casterPos, uPos).cover;
        }
      }

      const resolver = callbacksRef.current.onResolveSpell || defaultResolveSpellFallback;
      const result = resolver({
        caster: casterUnit,
        spell,
        targetTile: resolvedTile,
        aoeTiles,
        affectedUnits,
        coverByUnitId,
      });
      if (!result) return null;

      dispatch({
        type: 'APPLY_SPELL',
        casterId,
        spell,
        fromPos: casterPos,
        targetPos: resolvedTile,
        aoeTiles,
        result,
      });
      return result;
    },
    [dispatch]
  );

  // Drink or administer a Bonus Action Potion / Consumable (self or <= 5 ft adjacent ally)
  const consumeItem = useCallback(
    (targetUnitId = null, explicitItem = null) => {
      const cur = stateRef.current;
      const curActive = cur.units.find((u) => u.id === cur.activeUnitId);
      const curTurn = curActive ? cur.unitTurnState[curActive.id] : null;
      const curBonusUsed = Boolean(
        curActive && (cur.bonusUsedByUnit[curActive.id] || curTurn?.bonusUsed)
      );

      if (
        cur.turnPhase !== 'party' ||
        cur.isAnimating ||
        cur.battleStatus !== 'ongoing' ||
        !curActive ||
        curActive.isEnemy ||
        curActive.hp <= 0 ||
        curBonusUsed
      ) {
        return null;
      }

      const curSelectedItem =
        cur.consumables.find((i) => i.id === cur.selectedItemId) ||
        cur.consumables[0] ||
        null;
      const item = explicitItem || curSelectedItem;
      if (!item || (item.quantity ?? 1) <= 0) return null;

      const recipientId = targetUnitId || curActive.id;
      const recipient = cur.units.find((u) => u.id === recipientId && !u.isEnemy);
      if (!recipient) return null;

      const actorPos = cur.unitPositions[curActive.id];
      const recPos = cur.unitPositions[recipient.id];
      if (!actorPos || !recPos) return null;
      if (getDistanceFeet(actorPos, recPos) > 5) return null;

      const resolver =
        callbacksRef.current.onResolveConsumable || defaultResolveConsumableFallback;
      const result = resolver({
        actor: curActive,
        targetUnit: recipient,
        item,
      });
      if (!result) return null;

      dispatch({
        type: 'APPLY_CONSUMABLE',
        actorId: curActive.id,
        targetId: recipient.id,
        item,
        result,
      });
      return result;
    },
    [dispatch]
  );

  // Activate Dodge or a Class/Racial Feature
  const activateFeature = useCallback(
    (explicitFeature = null, targetUnitId = null) => {
      const cur = stateRef.current;
      const curActive = cur.units.find((u) => u.id === cur.activeUnitId);
      const curHero = findHeroUnit(cur.units);
      const curHeroId = curHero?.id || 'player';

      if (
        cur.turnPhase !== 'party' ||
        cur.isAnimating ||
        cur.battleStatus !== 'ongoing' ||
        !curActive ||
        curActive.isEnemy ||
        curActive.hp <= 0
      ) {
        return null;
      }

      const curSelectedFeature =
        cur.selectedFeatureId === 'dodge'
          ? dodgeSkill
          : cur.classFeatures.find((f) => f.id === cur.selectedFeatureId) || null;

      const feature =
        typeof explicitFeature === 'string'
          ? explicitFeature === 'dodge'
            ? dodgeSkill
            : cur.classFeatures.find((f) => f.id === explicitFeature)
          : explicitFeature || curSelectedFeature;
      if (!feature) return null;

      if (feature.id !== 'dodge' && curActive.id !== curHeroId) return null;

      const curTurn = cur.unitTurnState[curActive.id] || { hasActed: false };
      const curBonus = Boolean(
        cur.bonusUsedByUnit[curActive.id] || curTurn.bonusUsed
      );
      const aType = feature.actionType || 'action';
      if (aType === 'action' && curTurn.hasActed) return null;
      if (aType === 'bonus' && curBonus) return null;

      if (feature.id !== 'dodge') {
        const featKey =
          feature.featKey ||
          String(feature.id || feature.name || '')
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '_');
        const lastUsed = cur.featureCooldowns[featKey];
        if (
          lastUsed !== undefined &&
          cur.roundNumber - lastUsed < FEATURE_COOLDOWN_ROUNDS
        ) {
          return null;
        }
      }

      const actorPos = cur.unitPositions[curActive.id];
      if (!actorPos) return null;

      let targetUnit = null;
      let affectedUnits = [];

      if (feature.targetMode === 'enemy') {
        targetUnit = targetUnitId
          ? cur.units.find((u) => u.id === targetUnitId && u.isEnemy && u.hp > 0)
          : cur.units.find(
              (u) =>
                u.isEnemy &&
                u.hp > 0 &&
                cur.unitPositions[u.id] &&
                getDistanceFeet(actorPos, cur.unitPositions[u.id]) <=
                  (feature.rangeFeet || 5)
            );
        if (!targetUnit) return null;
        if (
          getDistanceFeet(actorPos, cur.unitPositions[targetUnit.id]) >
          (feature.rangeFeet || 5)
        ) {
          return null;
        }
        affectedUnits = [targetUnit];
      } else if (feature.targetMode === 'ally') {
        targetUnit = targetUnitId
          ? cur.units.find((u) => u.id === targetUnitId && !u.isEnemy)
          : curActive;
        if (
          targetUnit &&
          cur.unitPositions[targetUnit.id] &&
          getDistanceFeet(actorPos, cur.unitPositions[targetUnit.id]) >
            (feature.rangeFeet || 5)
        ) {
          return null;
        }
        affectedUnits = [targetUnit || curActive];
      } else if (feature.targetMode === 'aoe_enemy') {
        const maxRange = feature.rangeFeet || 15;
        affectedUnits = cur.units.filter(
          (u) =>
            u.isEnemy &&
            u.hp > 0 &&
            cur.unitPositions[u.id] &&
            getDistanceFeet(actorPos, cur.unitPositions[u.id]) <= maxRange
        );
      }

      const resolver =
        callbacksRef.current.onResolveFeature || defaultResolveFeatureFallback;
      const result = resolver({
        actor: curActive,
        feature,
        targetUnit,
        affectedUnits,
        roundNumber: cur.roundNumber,
        featureCooldowns: cur.featureCooldowns,
      });
      if (!result) return null;

      dispatch({
        type: 'APPLY_FEATURE',
        actorId: curActive.id,
        feature,
        result,
      });
      return result;
    },
    [dispatch, dodgeSkill]
  );

  // Roll DC 10 Death Save when Hero is at 0 HP
  const rollPlayerDeathSave = useCallback(
    (rollOverride = null) => {
      const cur = stateRef.current;
      const curHero = findHeroUnit(cur.units);
      if (
        cur.turnPhase !== 'party' ||
        cur.isAnimating ||
        cur.battleStatus !== 'ongoing' ||
        !curHero ||
        curHero.hp > 0 ||
        cur.deathSaveRolledThisRound
      ) {
        return null;
      }

      const resolver =
        callbacksRef.current.onResolveDeathSave || defaultResolveDeathSaveFallback;
      const result = resolver({
        deathSaves: cur.deathSaves,
        rollOverride,
      });
      if (!result) return null;

      dispatch({
        type: 'APPLY_DEATH_SAVE',
        result,
      });

      const livingCompanions = stateRef.current.units.filter(
        (u) => !u.isEnemy && u.id !== curHero.id && u.hp > 0
      );
      if (!result.revived && !result.dead && livingCompanions.length === 0) {
        const timerId = setTimeout(() => {
          enemyTimersRef.current = enemyTimersRef.current.filter((t) => t !== timerId);
          if (!unmountedRef.current) {
            dispatch({ type: 'START_ENEMY_PHASE' });
          }
        }, 420);
        enemyTimersRef.current.push(timerId);
      }

      return result;
    },
    [dispatch]
  );

  const endPartyTurn = useCallback(() => {
    const cur = stateRef.current;
    if (cur.turnPhase !== 'party' || cur.isAnimating || cur.battleStatus !== 'ongoing') {
      return;
    }
    dispatch({ type: 'START_ENEMY_PHASE' });
  }, [dispatch]);

  // Sequential Enemy Phase runner guarded by enemyPhaseLockRef (keyed by roundNumber)
  const runEnemyPhase = useCallback(
    async (lockedRound) => {
      const epoch = resetEpochRef.current;

      const isAborted = () => {
        const cur = stateRef.current;
        return (
          unmountedRef.current ||
          epoch !== resetEpochRef.current ||
          cur.battleStatus !== 'ongoing' ||
          cur.turnPhase !== 'enemy' ||
          cur.roundNumber !== lockedRound
        );
      };

      const wait = (ms) => {
        const delay = Math.max(0, Number(ms) || 0);
        if (delay <= 0) return Promise.resolve();
        return new Promise((resolve) => {
          const id = setTimeout(() => {
            enemyTimersRef.current = enemyTimersRef.current.filter((t) => t !== id);
            resolve();
          }, delay);
          enemyTimersRef.current.push(id);
        });
      };

      const stepDelay = Math.max(0, Number(enemyTurnDelayMsRef.current) || 0);
      await wait(Math.min(180, stepDelay));
      if (isAborted()) return;

      const enemyQueue = stateRef.current.units
        .filter((u) => u.isEnemy && u.hp > 0)
        .map((u) => u.id);
      const actedEnemies = new Set();

      for (const enemyId of enemyQueue) {
        if (actedEnemies.has(enemyId)) continue;
        if (isAborted()) return;

        const cur = stateRef.current;
        // Stop immediately if no conscious allies (hp > 0) remain — never repeatedly strike 0 HP downed allies
        const anyConsciousAlly = cur.units.some((u) => !u.isEnemy && u.hp > 0);
        if (!anyConsciousAlly) break;

        // Re-verify enemy is still alive in live stateRef
        const liveEnemy = cur.units.find(
          (u) => u.id === enemyId && u.isEnemy && u.hp > 0
        );
        if (!liveEnemy) continue;

        actedEnemies.add(enemyId);
        dispatch({ type: 'SET_ACTIVE_ENEMY', enemyId: liveEnemy.id });

        const planSnapshot = stateRef.current;
        const startPos = planSnapshot.unitPositions[liveEnemy.id];
        if (!startPos) continue;

        const maxMp = parseSpeedToMovePoints(liveEnemy.speed ?? 30);
        const plan = planGoblinAiTurn({
          goblin: liveEnemy,
          units: planSnapshot.units,
          unitPositions: planSnapshot.unitPositions,
          grid: planSnapshot.grid,
          maxMovePoints: maxMp,
        });

        let hasMovedThisTurn = false;
        let hasAttackedThisTurn = false;

        const executeSingleMove = () => {
          if (hasMovedThisTurn) return;
          if (!plan.movePath || plan.movePath.length === 0 || !plan.finalPos) return;
          const nowState = stateRef.current;
          const stillAlive = nowState.units.find(
            (u) => u.id === liveEnemy.id && u.isEnemy && u.hp > 0
          );
          if (!stillAlive) return;
          hasMovedThisTurn = true;

          const spentCost = plan.movePath.reduce((acc, step) => {
            const cell = getCell(nowState.grid, step.x, step.z);
            return acc + (cell?.movementCost ?? 1);
          }, 0);
          const destCell = getCell(
            nowState.grid,
            plan.finalPos.x,
            plan.finalPos.z
          );
          const coverNote =
            getTerrainTraits(destCell?.terrain).cover === 'half'
              ? ' to duck behind cover'
              : '';
          dispatch({
            type: 'MOVE_UNIT',
            unitId: liveEnemy.id,
            targetTile: plan.finalPos,
            path: plan.movePath,
            spentCost,
            logText: `${liveEnemy.name} moves to (${plan.finalPos.x}, ${plan.finalPos.z})${coverNote}.`,
          });
        };

        const executeSingleAttack = (fromOverride) => {
          if (hasAttackedThisTurn) return;
          if (!plan.targetId || !plan.weapon) return;
          const nowState = stateRef.current;
          const liveAttacker = nowState.units.find(
            (u) => u.id === liveEnemy.id && u.isEnemy && u.hp > 0
          );
          const liveDefender = nowState.units.find(
            (u) => u.id === plan.targetId && !u.isEnemy && u.hp > 0
          );
          if (!liveAttacker || !liveDefender) return;

          const fPos = fromOverride || nowState.unitPositions[liveAttacker.id];
          const tPos = nowState.unitPositions[liveDefender.id];
          if (!fPos || !tPos) return;

          const { hasLOS, cover } = getLineOfSightAndCover(
            nowState.grid,
            fPos,
            tPos
          );
          if (!hasLOS) return;

          hasAttackedThisTurn = true;
          const resolver =
            callbacksRef.current.onResolveAttack || defaultResolveAttack;
          const result = resolver({
            attacker: liveAttacker,
            defender: liveDefender,
            weapon: plan.weapon,
            cover,
            distance: getDistanceFeet(fPos, tPos),
          });
          dispatch({
            type: 'APPLY_ATTACK',
            attackerId: liveAttacker.id,
            defenderId: liveDefender.id,
            weapon: plan.weapon,
            fromPos: fPos,
            toPos: tPos,
            cover,
            result,
          });
        };

        if (plan.attackFirst && plan.targetId && plan.weapon) {
          executeSingleAttack(startPos);
          if (isAborted()) return;
          executeSingleMove();
        } else {
          executeSingleMove();
          if (isAborted()) return;
          executeSingleAttack(plan.finalPos || startPos);
        }

        if (isAborted()) return;
        await wait(stepDelay);
      }

      if (!isAborted() && stateRef.current.battleStatus === 'ongoing') {
        const nextRound = lockedRound + 1;
        callbacksRef.current.onRoundStart?.({ nextRound });
        dispatch({ type: 'START_PARTY_PHASE' });
      }
    },
    [dispatch]
  );

  useEffect(() => {
    if (
      !autoRunEnemyTurns ||
      turnPhase !== 'enemy' ||
      stateRef.current.battleStatus !== 'ongoing'
    ) {
      return;
    }
    if (enemyPhaseLockRef.current === roundNumber) {
      return;
    }
    enemyPhaseLockRef.current = roundNumber;
    runEnemyPhase(roundNumber);
  }, [autoRunEnemyTurns, turnPhase, roundNumber, runEnemyPhase]);

  const completeBattle = useCallback(() => {
    const cur = stateRef.current;
    const curHero = findHeroUnit(cur.units);
    const remainingPlayerHp = curHero?.hp ?? 0;
    callbacksRef.current.onBattleComplete?.({
      outcome: cur.battleStatus === 'defeat' ? 'defeat' : 'victory',
      units: cur.units,
      remainingPlayerHp,
    });
  }, []);

  const resetBattle = useCallback(() => {
    resetEpochRef.current += 1;
    clearEnemyTimers();
    enemyPhaseLockRef.current = null;
    dispatch({ type: 'RESET_BATTLE', encounter: initialEncounter });
  }, [initialEncounter, dispatch, clearEnemyTimers]);

  const executeTouchCandidate = useCallback(
    (cand) => {
      if (!cand) return null;
      if (cand.kind === 'select_ally' && cand.targetUnitId) {
        selectAlly(cand.targetUnitId);
        return true;
      }
      if (cand.kind === 'move' && cand.tile) {
        return moveUnit(cand.tile);
      }
      if (cand.kind === 'attack' && cand.targetUnitId) {
        return attackTarget(cand.targetUnitId);
      }
      if (cand.kind === 'spell') {
        return castSpell(cand.targetUnitId || cand.tile);
      }
      if (cand.kind === 'item' && cand.targetUnitId) {
        return consumeItem(cand.targetUnitId);
      }
      if (cand.kind === 'skill') {
        return activateFeature(null, cand.targetUnitId || null);
      }
      return null;
    },
    [selectAlly, moveUnit, attackTarget, castSpell, consumeItem, activateFeature]
  );

  const setPendingTouchAction = useCallback(
    (pending, clearHover = false) => {
      dispatch({ type: 'SET_PENDING_TOUCH_ACTION', pending, clearHover });
    },
    [dispatch]
  );

  const cancelTouchAction = useCallback(() => {
    dispatch({ type: 'SET_PENDING_TOUCH_ACTION', pending: null, clearHover: true });
  }, [dispatch]);

  const confirmTouchAction = useCallback(() => {
    const pending = stateRef.current.pendingTouchAction;
    if (!pending) return null;
    dispatch({ type: 'SET_PENDING_TOUCH_ACTION', pending: null, clearHover: false });
    return executeTouchCandidate(pending);
  }, [dispatch, executeTouchCandidate]);

  const handleBoardPointerAction = useCallback(
    ({ pointerType = 'mouse', dragDeltaPx = 0, multiTouch = false, candidate = null }) =>
      resolveBoardPointerInteraction({
        pointerType,
        dragDeltaPx,
        multiTouch,
        currentPending: stateRef.current.pendingTouchAction,
        candidate,
        executeAction: executeTouchCandidate,
        setPendingAction: (next) =>
          dispatch({
            type: 'SET_PENDING_TOUCH_ACTION',
            pending: next,
            clearHover: !next,
          }),
        setHoveredTile,
      }),
    [dispatch, executeTouchCandidate, setHoveredTile]
  );

  const pendingTouchAction = useMemo(
    () =>
      describePendingTouchAction(rawPendingTouchAction, {
        grid,
        units,
        unitPositions,
        activeUnitId,
        selectedSpell,
        selectedItem,
        selectedFeature,
      }),
    [
      rawPendingTouchAction,
      grid,
      units,
      unitPositions,
      activeUnitId,
      selectedSpell,
      selectedItem,
      selectedFeature,
    ]
  );

  return {
    encounterId,
    environment,
    encounterTitle,
    terrainFeature,
    scenePresetId,
    sceneTheme,
    grid,
    units,
    unitPositions,
    turnOrder,
    turnPhase,
    roundNumber,
    activeUnitId,
    activeUnit,
    playerUnit,
    unitTurnState,
    bonusUsedByUnit,
    remainingMovePoints,
    hasActed,
    hasBonusActed,
    bonusUsed: hasBonusActed,
    isAnimating,
    selectedMode,
    setSelectedMode,
    selectedSpellId,
    selectedSpell,
    selectSpell,
    canCastSelectedSpellNow,
    hasAvailableSlotForSpell,
    selectedItemId,
    selectedItem,
    selectItem,
    selectedFeatureId,
    selectedFeature,
    selectFeature,
    dodgeSkill,
    useDivineSmite,
    toggleDivineSmite,
    enableDeathSaves,
    availableSpells,
    spellSlots,
    consumables,
    classFeatures,
    canDivineSmite,
    featureCooldowns,
    deathSaves,
    deathSaveRolledThisRound,
    playerConditions,
    spellSaveDc,
    spellAttackBonus,
    selectAlly,
    hoveredTile,
    setHoveredTile,
    pendingTouchAction,
    setPendingTouchAction,
    confirmTouchAction,
    cancelTouchAction,
    handleBoardPointerAction,
    reachableTiles,
    hoveredPath,
    aoePreview,
    validTargetIds,
    combatLog,
    lastMovePath,
    lastMoveEvent,
    lastAttack,
    lastBoardEffect,
    battleStatus,
    moveUnit,
    attackTarget,
    resolveAttack: attackTarget,
    castSpell,
    consumeItem,
    activateFeature,
    rollPlayerDeathSave,
    endPartyTurn,
    endTurn: endPartyTurn,
    completeBattle,
    resetBattle,
  };
}

export default useTacticalBattle;
