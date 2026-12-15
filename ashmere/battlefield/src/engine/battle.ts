/**
 * Headless 4-Phase Combat Engine (Patch 5.4 Pet Battle Rules + Ashmere Extensions).
 *
 * Zero DOM or Three.js imports. Pure deterministic simulation driven by Mulberry32 PRNG.
 *
 * Round Pipeline:
 * - Phase 1: Swaps (priority +100)
 * - Phase 2: Turn Order (Priority -> Effective Speed -> 50/50 PRNG Tie) & Actions
 * - Phase 3: Delayed Strikes, DoTs/HoTs, Weather End-of-Round, Humanoid Recovery
 * - Phase 4: Status Expiry (Stun -> 2rd Resilient, Undead Damned collapse), Cooldowns,
 *            KO / Forced Swap & Victory/Defeat Resolution
 */

import type { AbilityDef, ContentPack, FamilyId } from "../data/types.js";
import { chooseAiAction, chooseAiForcedSwap } from "./ai.js";
import { getEffectiveness, getTypeMultiplier } from "./families.js";
import {
  evaluateAttackRawDamage,
  evaluateMitigatedDamage,
  getFieldDraughtHealAmount,
  isHostileAbility
} from "./damage.js";
import {
  getActiveUnit,
  getEffectiveAccuracy,
  getEffectiveSpeed,
  getLegalActions,
  getLegalSwapIndices,
  getOpponentSide,
  getTeam,
  hasStatus,
  isUnitAlive,
  isUnitStunned,
  selfHpBelowPctMet,
  unitCountsAsStatus
} from "./queries.js";
import { createRng } from "./rng.js";
import { clampLevel, computeUnitStats, distributeEncounterXp } from "./stats.js";
import type {
  BattleAction,
  BattleState,
  CombatantState,
  CreateBattleOptions,
  RoundResolution,
  Side,
  TurnEvent
} from "./types.js";

let delayedStrikeCounter = 0;

/** Fraction of max HP lost at battle start by a `weathered` squad (Ashen exposure). */
export const WEATHERED_HP_LOSS = 0.1;

/**
 * Initializes a deterministic BattleState for an encounter and player squad.
 */
export function createBattle(
  pack: ContentPack,
  options: CreateBattleOptions
): BattleState {
  const encounter = pack.getEncounter(options.encounterId);
  if (options.playerSquad.length === 0) {
    throw new Error("Cannot start a battle with an empty player squad.");
  }

  const seed = (options.seed ?? 0x9e3779b9) >>> 0;
  const rng = createRng(seed);

  const levelCap = pack.getLevelCap();
  const playerUnits: CombatantState[] = options.playerSquad.slice(0, 3).map((member, index) => {
    const def = pack.getUnit(member.unitId);
    const level = clampLevel(member.level, levelCap);
    const rank = member.rank ?? 1.0;
    const stats = computeUnitStats(def.baseStats, level, rank, def.hpMultiplier ?? 1.0);
    const hp =
      member.hp !== undefined
        ? Math.max(0, Math.min(stats.maxHp, Math.floor(member.hp)))
        : stats.maxHp;
    const resolvedAbilities: [string, string, string] =
      member.loadout && member.loadout.length === 3
        ? [member.loadout[0], member.loadout[1], member.loadout[2]]
        : ([...def.abilities] as [string, string, string]);

    return {
      slotId: `player:${index}`,
      side: "player",
      teamIndex: index,
      unitId: def.id,
      name: def.name,
      family: def.family,
      level,
      xp: Math.max(0, Math.floor(member.xp ?? 0)),
      rank,
      hpMultiplier: def.hpMultiplier ?? 1.0,
      baseStats: { ...def.baseStats },
      maxHp: stats.maxHp,
      hp,
      power: stats.power,
      speed: stats.speed,
      abilities: resolvedAbilities,
      cooldowns: [0, 0, 0],
      healCooldown: 0,
      statuses: [],
      isBoss: false,
      bossDamageReduction: 0,
      invulnerable: false,
      isObjectiveTarget: false,
      phases: undefined,
      triggeredPhaseIds: [],
      pendingTelegraph: null,
      firedScriptRules: [],
      trinketId: member.trinketId ?? null,
      usedTrinketEndure: false,
      tallyPinBoostRound: 0,
      usedMechanicalRevive: false,
      usedUndeadPassive: false,
      usedHarvestBornReseeding: false,
      gustShellRound: -1,
      dealtDamageThisRound: false,
      actedThisRound: false,
      dragonkinBuffPending: false,
      dragonkinBuffActive: false,
      lastRampAbilityId: null,
      rampStacks: 0,
      sprite: def.sprite,
      scale: def.scale
    };
  });

  // Ashen-district exposure (Book 2): the Wyrm's Breath shaves 10% max HP off every
  // deployed unit that is still standing.
  const weathered = Boolean(options.weathered);
  if (weathered) {
    for (const u of playerUnits) {
      if (u.hp > 0) {
        u.hp = Math.max(1, u.hp - Math.round(u.maxHp * WEATHERED_HP_LOSS));
      }
    }
  }

  // Hard Mode anti-soft-lock safeguard: if all deployed player units start at 0 HP,
  // rally them at 1 HP.
  const firstLivingPlayer = playerUnits.findIndex((u) => u.hp > 0);
  if (firstLivingPlayer === -1) {
    for (const u of playerUnits) {
      u.hp = 1;
    }
  }
  const activePlayerIndex = Math.max(0, playerUnits.findIndex((u) => u.hp > 0));

  const isBossEncounter = Boolean(encounter.isBoss);
  const bossDR = isBossEncounter ? (encounter.bossDamageReduction ?? 0.5) : 0;

  // Dynamic encounter scaling: prevents early-area brick-walling when visiting a
  // harder district first or fighting with fewer than 3 recruited companions.
  const playerAvgLevel = Math.max(
    1,
    Math.round(playerUnits.reduce((sum, u) => sum + u.level, 0) / playerUnits.length)
  );
  const isUndersizedSquad = playerUnits.length < 3;
  const statTrim = isUndersizedSquad ? (isBossEncounter ? 0.85 : 0.75) : 1.0;

  const startHpFraction =
    typeof options.startHpPct === "number" && Number.isFinite(options.startHpPct)
      ? Math.max(0.05, Math.min(1, options.startHpPct))
      : 1;

  const enemyUnits: CombatantState[] = encounter.enemies.map((enemySpec, index) => {
    const def = pack.getUnit(enemySpec.unitId);
    const rawLevel = clampLevel(enemySpec.level, levelCap);
    const level = isBossEncounter
      ? Math.max(1, playerAvgLevel < rawLevel ? Math.max(playerAvgLevel, rawLevel - 1) : rawLevel)
      : Math.min(rawLevel, playerAvgLevel);
    const rank = enemySpec.rank;
    const stats = computeUnitStats(def.baseStats, level, rank, def.hpMultiplier ?? 1.0);
    const maxHp = Math.max(1, Math.round(stats.maxHp * statTrim));
    const startHp = Math.max(1, Math.round(maxHp * startHpFraction));
    const power = Math.max(1, Math.round(stats.power * statTrim));

    return {
      slotId: `enemy:${index}`,
      side: "enemy",
      teamIndex: index,
      unitId: def.id,
      name: def.name,
      family: def.family,
      level,
      xp: 0,
      rank,
      hpMultiplier: def.hpMultiplier ?? 1.0,
      baseStats: { ...def.baseStats },
      maxHp,
      hp: startHp,
      power,
      speed: stats.speed,
      abilities: [...def.abilities] as [string, string, string],
      cooldowns: [0, 0, 0],
      healCooldown: 0,
      statuses: [],
      isBoss: isBossEncounter,
      bossDamageReduction: bossDR,
      invulnerable: Boolean(enemySpec.invulnerable ?? def.invulnerable),
      isObjectiveTarget: Boolean(enemySpec.isObjectiveTarget ?? def.isObjectiveTarget),
      holdsStill: Boolean(enemySpec.holdsStill),
      restTurns: enemySpec.restTurns ?? 0,
      enteredRound: 0,
      aiProfile: enemySpec.aiProfile,
      script: enemySpec.script,
      phases: enemySpec.phases,
      triggeredPhaseIds: [],
      pendingTelegraph: null,
      firedScriptRules: [],
      trinketId: null,
      usedTrinketEndure: false,
      tallyPinBoostRound: 0,
      usedMechanicalRevive: false,
      usedUndeadPassive: false,
      usedHarvestBornReseeding: false,
      gustShellRound: -1,
      dealtDamageThisRound: false,
      actedThisRound: false,
      dragonkinBuffPending: false,
      dragonkinBuffActive: false,
      lastRampAbilityId: null,
      rampStacks: 0,
      sprite: def.sprite,
      scale: def.scale
    };
  });

  const initialWeather =
    options.startWeather && pack.core.weathers[options.startWeather]
      ? {
          id: options.startWeather,
          name: pack.getWeatherDisplayName(options.startWeather),
          roundsRemaining: pack.core.weathers[options.startWeather]!.duration
        }
      : null;

  const objectiveCount =
    typeof encounter.objectiveCount === "number" && encounter.objectiveCount > 0
      ? Math.floor(encounter.objectiveCount)
      : 0;
  const startObjectivesBroken =
    objectiveCount > 0 && typeof options.startObjectivesBroken === "number" && Number.isFinite(options.startObjectivesBroken)
      ? Math.max(0, Math.min(objectiveCount - 1, Math.floor(options.startObjectivesBroken)))
      : 0;

  const state: BattleState = {
    encounterId: encounter.id,
    encounterTitle: encounter.title,
    arenaId: encounter.arenaId,
    aiProfile: encounter.aiProfile,
    xpReward: encounter.xpReward,
    isBoss: isBossEncounter,
    bossDamageReduction: bossDR,
    bearingDuel: Boolean(encounter.bearingDuel),
    noRetry: Boolean(encounter.noRetry),
    enemyYielded: false,
    weathered,
    objectiveCount,
    objectivesBroken: startObjectivesBroken,
    objectiveLabel: encounter.objectiveLabel ?? "Lines broken",
    seed,
    rng,
    round: 1,
    phase: "AWAITING_ACTION",
    winner: null,
    weather: initialWeather,
    delayedStrikes: [],
    player: {
      side: "player",
      units: playerUnits,
      activeIndex: activePlayerIndex
    },
    enemy: {
      side: "enemy",
      units: enemyUnits,
      activeIndex: 0
    },
    lastEnemySwapRound: -99
  };
  // Book 4: lock-triggered phases already met by a head start (Pell Sworn) are spent silently.
  for (const u of enemyUnits) {
    for (const ph of u.phases ?? []) {
      if (ph.objectivesBrokenAtLeast !== undefined && ph.objectivesBrokenAtLeast <= startObjectivesBroken) {
        u.triggeredPhaseIds.push(ph.id);
      }
    }
  }
  return state;
}

/**
 * Resolves a single combat round given the player's chosen action
 * (or auto-skips if the player's active unit is stunned with no reserves).
 * Optionally accepts an explicit `enemyActionOverride` for deterministic testing.
 */
export function resolveRound(
  state: BattleState,
  pack: ContentPack,
  playerAction?: BattleAction,
  enemyActionOverride?: BattleAction
): RoundResolution {
  if (state.phase !== "AWAITING_ACTION") {
    throw new Error(`Cannot resolve round in phase "${state.phase}".`);
  }

  const events: TurnEvent[] = [];

  // Reset per-round flags
  for (const u of state.player.units) {
    u.dealtDamageThisRound = false;
    u.actedThisRound = false;
  }
  for (const u of state.enemy.units) {
    u.dealtDamageThisRound = false;
    u.actedThisRound = false;
  }

  // Determine effective player action (handle stunned auto-skip)
  const playerLegal = getLegalActions(state, "player", pack);
  let resolvedPlayerAction: BattleAction;
  let playerAutoSkipped = false;

  if (playerLegal.autoSkip) {
    resolvedPlayerAction = { type: "PASS" };
    playerAutoSkipped = true;
  } else {
    if (!playerAction) {
      throw new Error("Player action is required when not auto-skipping.");
    }
    validateAction(state, "player", playerAction, pack);
    resolvedPlayerAction = playerAction;
  }

  // Determine enemy action
  const enemyLegal = getLegalActions(state, "enemy", pack);
  let resolvedEnemyAction: BattleAction;
  let enemyAutoSkipped = false;

  if (enemyLegal.autoSkip) {
    resolvedEnemyAction = { type: "PASS" };
    enemyAutoSkipped = true;
  } else if (enemyActionOverride) {
    validateAction(state, "enemy", enemyActionOverride, pack);
    resolvedEnemyAction = enemyActionOverride;
  } else {
    resolvedEnemyAction = chooseAiAction(state, "enemy", pack);
  }

  // Determine turn order for Phase 2 (and swap tiebreak for Phase 1)
  const { firstSide, speedTie } = determineTurnOrder(
    state,
    resolvedPlayerAction,
    resolvedEnemyAction,
    pack
  );
  const secondSide = getOpponentSide(firstSide);

  events.push({
    type: "ROUND_START",
    round: state.round,
    firstSide,
    speedTie
  });

  // Tarnished Tally-Pin speed boost callout on Round 1 or swap-in round
  for (const side of [firstSide, secondSide] as const) {
    const unit = getActiveUnit(state, side);
    if (
      isUnitAlive(unit) &&
      unit.trinketId === "tarnished-tally-pin" &&
      (state.round === 1 || state.round === unit.tallyPinBoostRound)
    ) {
      const tDef = pack.getTrinket("tarnished-tally-pin");
      events.push({
        type: "TRINKET_TRIGGERED",
        side,
        unitId: unit.unitId,
        unitName: unit.name,
        trinketId: "tarnished-tally-pin",
        trinketName: tDef?.name ?? "Tarnished Tally-Pin",
        detail: "+2 Speed"
      });
    }
  }

  // =========================================================================
  // PHASE 1: Swaps (Priority +100)
  // =========================================================================
  const actionBySide: Record<Side, BattleAction> = {
    player: resolvedPlayerAction,
    enemy: resolvedEnemyAction
  };
  const autoSkipBySide: Record<Side, boolean> = {
    player: playerAutoSkipped,
    enemy: enemyAutoSkipped
  };
  const swappedThisRound: Record<Side, boolean> = {
    player: false,
    enemy: false
  };

  for (const side of [firstSide, secondSide] as const) {
    const act = actionBySide[side];
    if (act.type === "SWAP") {
      executeSwap(state, side, act.targetIndex, false, events, pack);
      swappedThisRound[side] = true;
      if (side === "enemy") {
        state.lastEnemySwapRound = state.round;
      }
    }
  }

  // =========================================================================
  // PHASE 2: Actions (Abilities / Pass / Stunned Auto-Skip)
  // =========================================================================
  for (const side of [firstSide, secondSide] as const) {
    if (swappedThisRound[side]) continue;

    const actor = getActiveUnit(state, side);
    if (!isUnitAlive(actor)) continue;
    actor.actedThisRound = true;

    // Book 4: a resting unit (lantern pin, rearing back after a lock) loses this action.
    if ((actor.restTurns ?? 0) > 0) {
      actor.restTurns = (actor.restTurns ?? 0) - 1;
      events.push({
        type: "PASSIVE_TRIGGERED",
        side,
        unitId: actor.unitId,
        unitName: actor.name,
        passive: "rears_back",
        detail: "Rears back — loses its turn"
      });
      continue;
    }

    const act = actionBySide[side];

    // Re-check stun dynamically (e.g. if faster opponent just stunned us this round!)
    if (isUnitStunned(actor, pack)) {
      if (actor.pendingTelegraph) {
        const cancelled = actor.pendingTelegraph;
        actor.pendingTelegraph = null;
        events.push({
          type: "TELEGRAPH_CANCELLED",
          side,
          unitId: actor.unitId,
          unitName: actor.name,
          abilityId: cancelled.abilityId,
          label: cancelled.label,
          reason: "stunned"
        });
      }
      if (act.type === "PASS" && !autoSkipBySide[side]) {
        events.push({
          type: "TURN_PASSED",
          side,
          unitId: actor.unitId,
          unitName: actor.name
        });
      } else {
        events.push({
          type: "TURN_SKIPPED",
          side,
          unitId: actor.unitId,
          unitName: actor.name,
          reason: "stunned"
        });
      }
      continue;
    }

    if (act.type === "PASS") {
      events.push({
        type: "TURN_PASSED",
        side,
        unitId: actor.unitId,
        unitName: actor.name
      });
      continue;
    }

    if (act.type === "TELEGRAPH") {
      actor.pendingTelegraph = { abilityId: act.abilityId, label: act.label };
      events.push({
        type: "TELEGRAPH_STARTED",
        side,
        unitId: actor.unitId,
        unitName: actor.name,
        abilityId: act.abilityId,
        label: act.label
      });
      continue;
    }

    if (act.type === "HEAL") {
      executeUniversalHeal(state, side, pack, events);
      continue;
    }

    if (act.type === "SCRIPT_ABILITY") {
      actor.pendingTelegraph = null;
      const ability = pack.getAbility(act.abilityId);
      executeAbilityByDef(state, side, ability, pack, events);
      if (checkBattleEnd(state, pack, events)) {
        return { events, phase: state.phase, winner: state.winner };
      }
      continue;
    }

    if (act.type === "ABILITY") {
      executeAbility(state, side, act.abilityIndex, pack, events, act.allyTargetIndex);
      if (checkBattleEnd(state, pack, events)) {
        return { events, phase: state.phase, winner: state.winner };
      }
    }
  }

  // =========================================================================
  // PHASE 3: Delayed Strikes, DoTs/HoTs, Weather EOR, Humanoid Recovery
  // =========================================================================
  resolveDelayedStrikes(state, pack, events);
  if (checkBattleEnd(state, pack, events)) {
    return { events, phase: state.phase, winner: state.winner };
  }

  resolveDotsAndHots(state, firstSide, secondSide, pack, events);
  if (checkBattleEnd(state, pack, events)) {
    return { events, phase: state.phase, winner: state.winner };
  }

  resolveWeatherEndOfRound(state, firstSide, secondSide, pack, events);
  if (checkBattleEnd(state, pack, events)) {
    return { events, phase: state.phase, winner: state.winner };
  }

  resolveHumanoidRecovery(state, firstSide, secondSide, pack, events);

  // =========================================================================
  // PHASE 4: Status Expiry, Cooldowns, Undead Collapse, Forced Swaps
  // =========================================================================
  resolveEndOfRoundCleanup(state, pack, events);
  if (checkBattleEnd(state, pack, events)) {
    return { events, phase: state.phase, winner: state.winner };
  }

  // Handle KOs / Forced Swaps
  const enemyActive = getActiveUnit(state, "enemy");
  if (!isUnitAlive(enemyActive)) {
    const nextEnemyIdx = chooseAiForcedSwap(state, "enemy", pack);
    executeSwap(state, "enemy", nextEnemyIdx, true, events);
  }

  const playerActive = getActiveUnit(state, "player");
  if (!isUnitAlive(playerActive)) {
    const legalPlayerSwaps = getLegalSwapIndices(state, "player");
    if (legalPlayerSwaps.length === 1) {
      executeSwap(state, "player", legalPlayerSwaps[0]!, true, events);
    } else if (legalPlayerSwaps.length > 1) {
      state.phase = "AWAITING_FORCED_SWAP";
      events.push({
        type: "FORCED_SWAP_REQUIRED",
        side: "player",
        legalSwapIndices: legalPlayerSwaps
      });
      return { events, phase: state.phase, winner: state.winner };
    }
  }

  state.round += 1;
  return { events, phase: state.phase, winner: state.winner };
}

/**
 * Completes a forced swap for the player when their active unit was KO'd
 * and 2+ living reserves remain.
 */
export function submitForcedSwap(
  state: BattleState,
  targetIndex: number
): RoundResolution {
  if (state.phase !== "AWAITING_FORCED_SWAP") {
    throw new Error(`Cannot submit forced swap in phase "${state.phase}".`);
  }
  const legal = getLegalSwapIndices(state, "player");
  if (!legal.includes(targetIndex)) {
    throw new Error(`Invalid forced swap target index ${targetIndex}.`);
  }

  const events: TurnEvent[] = [];
  executeSwap(state, "player", targetIndex, true, events);
  state.phase = "AWAITING_ACTION";
  state.round += 1;

  return { events, phase: state.phase, winner: state.winner };
}

// ============================================================================
// Internal Helpers
// ============================================================================

function validateAction(
  state: BattleState,
  side: Side,
  action: BattleAction,
  pack: ContentPack
): void {
  const legal = getLegalActions(state, side, pack);

  if (action.type === "ABILITY") {
    if (!legal.canUseAbility[action.abilityIndex]) {
      throw new Error(
        `Illegal ABILITY action: slot ${action.abilityIndex} is not usable for ${side}.`
      );
    }
    return;
  }

  if (action.type === "SWAP") {
    if (!legal.legalSwapIndices.includes(action.targetIndex)) {
      throw new Error(
        `Illegal SWAP action: target index ${action.targetIndex} is not a living reserve for ${side}.`
      );
    }
    return;
  }

  if (action.type === "HEAL") {
    if (!legal.canHeal) {
      throw new Error(`Illegal HEAL action: Field Draught is on cooldown or unit is stunned for ${side}.`);
    }
    return;
  }

  if (action.type === "TELEGRAPH" || action.type === "SCRIPT_ABILITY") {
    if (!pack.core.abilities[action.abilityId]) {
      throw new Error(`Illegal ${action.type}: ability "${action.abilityId}" not found.`);
    }
    return;
  }

  if (action.type === "PASS") {
    if (!legal.canPass && !legal.autoSkip) {
      throw new Error(`Illegal PASS action for ${side} when abilities are available.`);
    }
  }
}

function getActionPriority(
  state: BattleState,
  side: Side,
  action: BattleAction,
  pack: ContentPack
): number {
  if (action.type === "SWAP") return 100;
  if (action.type === "HEAL") return 0;
  if (action.type === "TELEGRAPH") return 0;
  if (action.type === "PASS") return -1;
  if (action.type === "SCRIPT_ABILITY") {
    return pack.getAbility(action.abilityId).priority;
  }
  const active = getActiveUnit(state, side);
  const ability = pack.getAbility(active.abilities[action.abilityIndex]);
  return ability.priority;
}

function determineTurnOrder(
  state: BattleState,
  playerAction: BattleAction,
  enemyAction: BattleAction,
  pack: ContentPack
): { firstSide: Side; speedTie: boolean } {
  const pPrio = getActionPriority(state, "player", playerAction, pack);
  const ePrio = getActionPriority(state, "enemy", enemyAction, pack);

  if (pPrio > ePrio) return { firstSide: "player", speedTie: false };
  if (ePrio > pPrio) return { firstSide: "enemy", speedTie: false };

  const pSpeed = getEffectiveSpeed(getActiveUnit(state, "player"), state.round, pack);
  const eSpeed = getEffectiveSpeed(getActiveUnit(state, "enemy"), state.round, pack);

  if (pSpeed > eSpeed) return { firstSide: "player", speedTie: false };
  if (eSpeed > pSpeed) return { firstSide: "enemy", speedTie: false };

  // 50/50 Mulberry32 PRNG speed tiebreak
  const firstSide: Side = state.rng.chance(50) ? "player" : "enemy";
  return { firstSide, speedTie: true };
}

function executeSwap(
  state: BattleState,
  side: Side,
  targetIndex: number,
  forced: boolean,
  events: TurnEvent[],
  pack?: ContentPack
): void {
  const team = getTeam(state, side);
  const fromIndex = team.activeIndex;
  const outgoing = team.units[fromIndex]!;

  // Reset ramp stacks when swapping out
  outgoing.lastRampAbilityId = null;
  outgoing.rampStacks = 0;

  team.activeIndex = targetIndex;
  const incoming = team.units[targetIndex]!;
  incoming.enteredRound = state.round;
  incoming.tallyPinBoostRound = state.round + 1;
  if (!forced) {
    incoming.actedThisRound = true;
  }

  events.push({
    type: "UNIT_SWAPPED",
    side,
    fromIndex,
    toIndex: targetIndex,
    unitId: incoming.unitId,
    unitName: incoming.name,
    forced
  });

  // Voluntary swap grants Braced (50% DR on the swap-in round)
  if (!forced && pack) {
    applyOrRefreshStatus(incoming, pack, events, {
      id: "braced",
      duration: 1
    });
  }
}

function executeUniversalHeal(
  state: BattleState,
  side: Side,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  const actor = getActiveUnit(state, side);
  const ability = pack.core.abilities["field_draught"];
  const cd = ability?.cooldown ?? 3;

  actor.healCooldown = cd + 1;
  actor.lastRampAbilityId = null;
  actor.rampStacks = 0;

  events.push({
    type: "ABILITY_USED",
    side,
    unitId: actor.unitId,
    unitName: actor.name,
    abilityId: ability?.id ?? "field_draught",
    abilityName: ability?.name ?? "Field Draught",
    family: ability?.family ?? actor.family,
    style: ability?.style ?? "buff"
  });

  const rawHeal = getFieldDraughtHealAmount(actor, pack);
  applyHeal(state, actor, rawHeal, "ability", pack, events, {
    abilityId: ability?.id ?? "field_draught",
    healer: actor
  });

  if (actor.trinketId === "cloister-ash-beads") {
    const cleansed = cleanseHostileStatuses(actor, 1, pack, events);
    const tDef = pack.getTrinket("cloister-ash-beads");
    events.push({
      type: "TRINKET_TRIGGERED",
      side,
      unitId: actor.unitId,
      unitName: actor.name,
      trinketId: "cloister-ash-beads",
      trinketName: tDef?.name ?? "Cloister Ash-Beads",
      detail: cleansed > 0 ? "+25% heal & cleansed 1 debuff" : "+25% heal"
    });
  }
}

function cleanseHostileStatuses(
  target: CombatantState,
  count: number,
  pack: ContentPack,
  events: TurnEvent[]
): number {
  let removed = 0;
  const kept = [];
  for (const status of target.statuses) {
    const def = pack.core.statuses[status.id];
    const isHostile = def?.kind === "debuff" || def?.kind === "dot";
    if (isHostile && removed < count) {
      removed += 1;
      events.push({
        type: "STATUS_EXPIRED",
        side: target.side,
        unitId: target.unitId,
        unitName: target.name,
        statusId: status.id,
        statusName: def?.name ?? status.id
      });
    } else {
      kept.push(status);
    }
  }
  target.statuses = kept;
  return removed;
}

function executeAbility(
  state: BattleState,
  side: Side,
  abilityIndex: 0 | 1 | 2,
  pack: ContentPack,
  events: TurnEvent[],
  allyTargetIndex?: number
): void {
  const actor = getActiveUnit(state, side);
  const ability = pack.getAbility(actor.abilities[abilityIndex]);

  // Set cooldown (+1 because Phase 4 ticks all cooldowns down by 1 at end of round)
  if (ability.cooldown > 0) {
    actor.cooldowns[abilityIndex] = ability.cooldown + 1;
  }

  executeAbilityByDef(state, side, ability, pack, events, allyTargetIndex);
}

function executeAbilityByDef(
  state: BattleState,
  side: Side,
  ability: AbilityDef,
  pack: ContentPack,
  events: TurnEvent[],
  allyTargetIndex?: number
): void {
  const actor = getActiveUnit(state, side);
  const opponentSide = getOpponentSide(side);
  const target = getActiveUnit(state, opponentSide);

  // Track consecutive ramp casts (reset if casting a non-ramp or different ability)
  const hasRamp = ability.effects.some((e) => e.kind === "ramp");
  if (!hasRamp || actor.lastRampAbilityId !== ability.id) {
    actor.lastRampAbilityId = hasRamp ? ability.id : null;
    actor.rampStacks = 0;
  }

  events.push({
    type: "ABILITY_USED",
    side,
    unitId: actor.unitId,
    unitName: actor.name,
    abilityId: ability.id,
    abilityName: ability.name,
    family: ability.family,
    style: ability.style
  });

  // Determine whether this ability targets the opponent offensively
  const isHostile = isHostileAbility(ability);

  // Check Deflect & Accuracy for hostile abilities
  if (isHostile && isUnitAlive(target)) {
    if (avoidsAllAttacks(target, pack)) {
      events.push({
        type: "ATTACK_MISSED",
        attackerSide: side,
        attackerId: actor.unitId,
        targetSide: opponentSide,
        targetId: target.unitId,
        abilityId: ability.id,
        reason: "deflected"
      });
      // Note: weather effects (like Call Darkness) still change weather even if damage deflected?
      // In WoW Pet Battles, weather-setting abilities still set weather on cast; let's check:
      // Actually if deflected/missed, hostile effects don't land, but let's apply weather if present?
      // Keeping it clean: if deflected or missed, the attack fails cleanly.
      return;
    }

    const effAcc = getEffectiveAccuracy(state, actor, ability, pack, target);
    if (!state.rng.chance(effAcc)) {
      events.push({
        type: "ATTACK_MISSED",
        attackerSide: side,
        attackerId: actor.unitId,
        targetSide: opponentSide,
        targetId: target.unitId,
        abilityId: ability.id,
        reason: "accuracy"
      });
      return;
    }
  }

  // Execute each effect in order
  for (const eff of ability.effects) {
    if (eff.kind === "damage") {
      if (!isUnitAlive(target)) continue;
      applyAttackDamage(state, actor, target, ability, eff.base, pack, events);
    } else if (eff.kind === "multiHit") {
      if (!isUnitAlive(target)) continue;
      const totalHits = state.rng.int(eff.minHits, eff.maxHits);
      for (let h = 1; h <= totalHits; h++) {
        if (!isUnitAlive(target)) break;
        applyAttackDamage(state, actor, target, ability, eff.base, pack, events, {
          hitIndex: h,
          totalHits
        });
      }
    } else if (eff.kind === "ramp") {
      if (!isUnitAlive(target)) continue;
      const stackIndex = Math.min(eff.maxStacks - 1, actor.rampStacks);
      const effectiveBase = eff.base + stackIndex * eff.stepBase;
      actor.rampStacks = Math.min(eff.maxStacks, actor.rampStacks + 1);
      applyAttackDamage(state, actor, target, ability, effectiveBase, pack, events);
    } else if (eff.kind === "conditionalBonus") {
      if (!isUnitAlive(target)) continue;
      const weatherOk = !eff.requires.weather || state.weather?.id === eff.requires.weather;
      const statusOk =
        !eff.requires.targetStatus ||
        unitCountsAsStatus(state, target, eff.requires.targetStatus, pack);
      const selfHpOk = selfHpBelowPctMet(actor, eff.requires.selfHpBelowPct);
      const buffOk =
        !eff.requires.targetHasBuff ||
        target.statuses.some((s) => pack.core.statuses[s.id]?.kind === "buff");
      const slowerOk =
        !eff.requires.targetSlower ||
        getEffectiveSpeed(target, state.round, pack) < getEffectiveSpeed(actor, state.round, pack);
      const effectiveBase =
        weatherOk && statusOk && selfHpOk && buffOk && slowerOk
          ? eff.base + eff.bonusBase
          : eff.base;
      applyAttackDamage(state, actor, target, ability, effectiveBase, pack, events);
    } else if (eff.kind === "heal") {
      const team = getTeam(state, side);
      const chosen =
        ability.targetAlly && allyTargetIndex !== undefined
          ? team.units[allyTargetIndex]
          : undefined;
      const healTarget = chosen && isUnitAlive(chosen) ? chosen : actor;
      const rawHeal =
        eff.healPct !== undefined
          ? Math.max(1, Math.round(healTarget.maxHp * eff.healPct))
          : eff.base * (1 + actor.power / 20);
      applyHeal(state, healTarget, rawHeal, "ability", pack, events, {
        abilityId: ability.id,
        healer: actor
      });
    } else if (eff.kind === "cleanse") {
      const team = getTeam(state, side);
      const chosen =
        ability.targetAlly && allyTargetIndex !== undefined
          ? team.units[allyTargetIndex]
          : undefined;
      const cleanseTarget = chosen && isUnitAlive(chosen) ? chosen : actor;
      cleanseHostileStatuses(cleanseTarget, eff.count, pack, events);
    } else if (eff.kind === "dot") {
      if (!isUnitAlive(target)) continue;
      let duration = eff.duration;
      if (state.weather) {
        const wDef = pack.core.weathers[state.weather.id];
        if (wDef?.shortenHostileDotsBy) {
          duration = Math.max(1, duration - wDef.shortenHostileDotsBy);
        }
      }
      applyOrRefreshStatus(target, pack, events, {
        id: eff.statusId,
        duration,
        base: eff.base,
        family: ability.family,
        sourcePower: actor.power,
        sourceUnitId: actor.unitId
      });
    } else if (eff.kind === "hot") {
      const team = getTeam(state, side);
      const chosen =
        ability.targetAlly && allyTargetIndex !== undefined
          ? team.units[allyTargetIndex]
          : undefined;
      const hotTarget = chosen && isUnitAlive(chosen) ? chosen : actor;
      if (eff.hitsAllAllies) {
        for (const unit of team.units) {
          if (!isUnitAlive(unit)) continue;
          applyOrRefreshStatus(unit, pack, events, {
            id: eff.statusId,
            duration: eff.duration,
            base: eff.base,
            healPct: eff.healPct,
            sourcePower: actor.power,
            sourceUnitId: actor.unitId
          });
        }
        continue;
      }
      applyOrRefreshStatus(hotTarget, pack, events, {
        id: eff.statusId,
        duration: eff.duration,
        base: eff.base,
        healPct: eff.healPct,
        sourcePower: actor.power,
        sourceUnitId: actor.unitId
      });
    } else if (eff.kind === "deflect") {
      applyOrRefreshStatus(actor, pack, events, {
        id: "deflecting",
        duration: 1
      });
    } else if (eff.kind === "setWeather") {
      const displayName = pack.getWeatherDisplayName(eff.weatherId);
      state.weather = {
        id: eff.weatherId,
        name: displayName,
        roundsRemaining: eff.duration
      };
      events.push({
        type: "WEATHER_CHANGED",
        weatherId: eff.weatherId,
        weatherName: displayName,
        duration: eff.duration,
        sourceSide: side
      });
    } else if (eff.kind === "delayedHit") {
      delayedStrikeCounter += 1;
      state.delayedStrikes.push({
        id: `delayed:${state.round}:${delayedStrikeCounter}`,
        abilityId: ability.id,
        abilityName: ability.name,
        family: ability.family,
        base: eff.base,
        sourcePower: actor.power,
        sourceSide: side,
        sourceUnitId: actor.unitId,
        targetSide: opponentSide,
        roundsRemaining: eff.delayRounds
      });
      events.push({
        type: "DELAYED_STRIKE_QUEUED",
        sourceSide: side,
        targetSide: opponentSide,
        abilityId: ability.id,
        abilityName: ability.name,
        roundsRemaining: eff.delayRounds
      });
    } else if (eff.kind === "applyStatus") {
      if (eff.target === "enemy" && eff.hitsAllEnemies) {
        const opponentTeam = getTeam(state, opponentSide);
        for (const unit of opponentTeam.units) {
          if (isUnitAlive(unit)) {
            tryApplyStatus(state, unit, eff.statusId, eff.duration, pack, events);
          }
        }
        continue;
      }
      if (eff.target === "self" && eff.hitsAllAllies) {
        for (const unit of getTeam(state, side).units) {
          if (isUnitAlive(unit)) {
            tryApplyStatus(state, unit, eff.statusId, eff.duration, pack, events);
          }
        }
        continue;
      }
      const recipient = eff.target === "self" ? actor : target;
      if (!isUnitAlive(recipient)) continue;
      tryApplyStatus(state, recipient, eff.statusId, eff.duration, pack, events);
    } else if (eff.kind === "extendStatus") {
      // Lengthens an already-active status (e.g. Dead-Fall Snare on a Snared target); no-op otherwise.
      const recipient = eff.target === "self" ? actor : target;
      if (!isUnitAlive(recipient)) continue;
      const existing = recipient.statuses.find((s) => s.id === eff.statusId);
      if (existing) {
        existing.duration += eff.by;
      }
    } else if (eff.kind === "dispel") {
      if (!isUnitAlive(target)) continue;
      let removed = 0;
      const kept = [];
      for (const status of target.statuses) {
        const def = pack.core.statuses[status.id];
        if (def?.kind === "buff" && removed < eff.count) {
          removed += 1;
          events.push({
            type: "STATUS_EXPIRED",
            side: target.side,
            unitId: target.unitId,
            unitName: target.name,
            statusId: status.id,
            statusName: def?.name ?? status.id
          });
        } else {
          kept.push(status);
        }
      }
      target.statuses = kept;
    }
  }
}

function applyAttackDamage(
  state: BattleState,
  attacker: CombatantState,
  defender: CombatantState,
  ability: AbilityDef,
  base: number,
  pack: ContentPack,
  events: TurnEvent[],
  hitMeta?: { hitIndex: number; totalHits: number }
): void {
  const raw = evaluateAttackRawDamage({
    state,
    attacker,
    defender,
    family: ability.family,
    base,
    pack
  });

  if (raw.beastEnrageTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      passive: "beast_enrage",
      detail: "+25% damage below 50% HP"
    });
  }

  if (raw.dragonkinExecTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      passive: "dragonkin_execution",
      detail: "+50% execution damage"
    });
  }

  if (raw.woundSpringTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      passive: "brass_automaton_wound_spring",
      detail: "+25% damage below 50% HP"
    });
  }

  if (raw.chimeWoundTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      passive: "court_clockwork_chime_wound",
      detail: "+20% damage below 50% HP"
    });
  }

  if (raw.brittleShellAttackTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      passive: "glass_frozen_brittle_shell",
      detail: "+15% damage while cracked below 50% HP"
    });
  }

  if (raw.borrowedNameTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      passive: "unnamed_echo_borrowed_name",
      detail: "+20% damage vs. a debuffed target"
    });
  }

  if (raw.markedBonusTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      passive: "marked_prey",
      detail: "+15% damage vs. a Marked target"
    });
  }

  if (raw.dragonsSignTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      passive: "dragons_sign",
      detail: "+20% damage from the rallying roar"
    });
  }

  if (raw.archiveLensTriggered) {
    const tDef = pack.getTrinket("archive-reading-lens");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      trinketId: "archive-reading-lens",
      trinketName: tDef?.name ?? "Archive Reading-Lens",
      detail: "+20% vs debuffed target"
    });
  }

  if (raw.sluiceClapperTriggered) {
    const tDef = pack.getTrinket("sluice-bell-clapper");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      trinketId: "sluice-bell-clapper",
      trinketName: tDef?.name ?? "Sluice-Bell Clapper",
      detail: "+15% in active weather"
    });
  }

  if (raw.wyrmScaleTriggered) {
    const tDef = pack.getTrinket("silt-wyrm-scale");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      trinketId: "silt-wyrm-scale",
      trinketName: tDef?.name ?? "Silt-Wyrm Scale",
      detail: "+15% vs Boss/Dragon/Undead"
    });
  }

  if (raw.chalkMarkTriggered) {
    const tDef = pack.getTrinket("tallymans-chalk-mark");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      trinketId: "tallymans-chalk-mark",
      trinketName: tDef?.name ?? "Tallyman's Chalk-Mark",
      detail: "+10% vs debuffed target"
    });
  }

  if (raw.titheScaleCoinTriggered) {
    const tDef = pack.getTrinket("tithe-scale-coin");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      trinketId: "tithe-scale-coin",
      trinketName: tDef?.name ?? "Tithe-Scale Coin",
      detail: "+20% vs Marked/Snared target"
    });
  }

  if (raw.poachersTwineTriggered) {
    const tDef = pack.getTrinket("poachers-twine");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      trinketId: "poachers-twine",
      trinketName: tDef?.name ?? "Poacher's Twine",
      detail: "+20% vs a wounded target"
    });
  }

  if (raw.solsticeBellCharmTriggered) {
    const tDef = pack.getTrinket("solstice-bell-charm");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: attacker.side,
      unitId: attacker.unitId,
      unitName: attacker.name,
      trinketId: "solstice-bell-charm",
      trinketName: tDef?.name ?? "Solstice Bell-Charm",
      detail: "+15% vs Court-Clockwork/Glass-Frozen/Unnamed Echo"
    });
  }

  const prevHpPct = defender.hp / defender.maxHp;

  const dealt = dealFinalDamage(state, {
    sourceSide: attacker.side,
    sourceId: attacker.unitId,
    target: defender,
    rawAmount: raw.rawAmount,
    effectiveness: raw.effectiveness,
    sourceKind: "ability",
    abilityId: ability.id,
    hitIndex: hitMeta?.hitIndex,
    totalHits: hitMeta?.totalHits,
    pack,
    events
  });

  if (dealt > 0) {
    attacker.dealtDamageThisRound = true;

    // Book 4 Drag-Wrought Undertow: a landed hit roots the target for a round.
    if (attacker.family === "drag_wrought" && isUnitAlive(defender)) {
      const rootRounds = state.weather?.id === "drag_tide" ? 2 : 1;
      if (tryApplyStatus(state, defender, "rooted", rootRounds, pack, events)) {
        events.push({
          type: "PASSIVE_TRIGGERED",
          side: attacker.side,
          unitId: attacker.unitId,
          unitName: attacker.name,
          passive: "drag_wrought_undertow",
          detail: "Undertow: target rooted"
        });
      }
    }

    // Dragonkin Execution trigger: bringing a target from >=50% HP to <50% HP
    if (
      attacker.family === "dragonkin" &&
      prevHpPct >= 0.5 &&
      defender.hp / defender.maxHp < 0.5
    ) {
      attacker.dragonkinBuffPending = true;
    }
  }
}

interface DealDamageParams {
  sourceSide: Side;
  sourceId: string;
  target: CombatantState;
  rawAmount: number;
  effectiveness: ReturnType<typeof getEffectiveness>;
  sourceKind: "ability" | "dot" | "weather" | "delayed";
  abilityId?: string;
  statusId?: string;
  hitIndex?: number;
  totalHits?: number;
  pack: ContentPack;
  events: TurnEvent[];
}

function dealFinalDamage(state: BattleState, params: DealDamageParams): number {
  const { target, pack, events } = params;

  if (target.invulnerable) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: target.side,
      unitId: target.unitId,
      unitName: target.name,
      passive: "invulnerable",
      detail: "Unmoved — cannot be harmed"
    });
    return 0;
  }

  // Book 4 Gust-Shell: the first attack each round against a shelled unit is halved.
  let rawAmount = params.rawAmount;
  if (params.sourceKind === "ability" && hasActiveGustShell(state, target, pack) && target.gustShellRound !== state.round) {
    target.gustShellRound = state.round;
    rawAmount *= 0.5;
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: target.side,
      unitId: target.unitId,
      unitName: target.name,
      passive: "wind_born_gust_shell",
      detail: "Gust-Shell: first hit this round halved"
    });
  }

  const mitigated = evaluateMitigatedDamage({
    state,
    defender: target,
    rawAmount,
    effectiveness: params.effectiveness,
    sourceKind: params.sourceKind
  });

  if (mitigated.aquaticPurityTriggered) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: target.side,
      unitId: target.unitId,
      unitName: target.name,
      passive: "aquatic_purity",
      detail: "-50% DoT damage"
    });
  }

  if (mitigated.cappedByMagic) {
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: target.side,
      unitId: target.unitId,
      unitName: target.name,
      passive: "magic_spellshield",
      detail: `Damage capped at ${mitigated.magicCapAmount} (35% Max HP)`
    });
  }

  if (mitigated.urnBandTriggered) {
    const tDef = pack.getTrinket("urn-keepers-band");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: target.side,
      unitId: target.unitId,
      unitName: target.name,
      trinketId: "urn-keepers-band",
      trinketName: tDef?.name ?? "Urn-Keeper's Band",
      detail: "-20% dmg below 50% HP"
    });
  }

  const amount = mitigated.amount;

  // Undead Damned immortality: cannot drop below 1 HP while undead_immortal is active
  if (hasStatus(target, "undead_immortal")) {
    target.hp = Math.max(1, target.hp - amount);
  } else {
    target.hp = Math.max(0, target.hp - amount);
  }

  events.push({
    type: "DAMAGE",
    sourceSide: params.sourceSide,
    sourceId: params.sourceId,
    targetSide: target.side,
    targetId: target.unitId,
    targetName: target.name,
    amount,
    effectiveness: params.effectiveness,
    sourceKind: params.sourceKind,
    abilityId: params.abilityId,
    statusId: params.statusId,
    hitIndex: params.hitIndex,
    totalHits: params.totalHits,
    cappedByMagic: mitigated.cappedByMagic || undefined,
    reducedByBoss: mitigated.reducedByBoss || undefined,
    reducedBySandstorm: mitigated.reducedBySandstorm || undefined,
    amplifiedByHowl: mitigated.amplifiedByHowl || undefined,
    targetHpAfter: target.hp,
    targetMaxHp: target.maxHp
  });

  // Check lethal damage -> Mechanical Fail-Safe / Undead Damned / Breakwater Rivet / KO
  if (target.hp <= 0) {
    handleLethalDamage(state, target, pack, events);
  } else {
    checkBorrowedTime(target, pack, events);
    checkBossPhaseTransitions(state, target, pack, events);
  }

  return amount;
}

/**
 * Book 4 Gust-Shell: Wind-Born units (and anyone granted a Gust-Shell status) halve the first
 * hit each round, unless the shell is stripped (Grounding Shot) or the Becalm has killed the wind
 * (Chain-Song keeps it alive).
 */
function hasActiveGustShell(state: BattleState, unit: CombatantState, pack: ContentPack): boolean {
  const defs = unit.statuses.map((s) => pack.core.statuses[s.id]);
  const shelled = unit.family === "wind_born" || defs.some((d) => d?.gustShell);
  if (!shelled) return false;
  if (defs.some((d) => d?.stripsGustShell)) return false;
  if (state.weather?.id === "becalm" && !defs.some((d) => d?.ignoresWeatherHealing)) return false;
  return true;
}

/** True while the unit holds any status that avoids all attacks (Deflecting, Out of Time). */
function avoidsAllAttacks(unit: CombatantState, pack: ContentPack): boolean {
  return unit.statuses.some((s) => pack.core.statuses[s.id]?.avoidsAllAttacks);
}

/** Rounds a Hollowed Year stays out of reach (the rest of this round plus the next). */
export const BORROWED_TIME_SLIP_ROUNDS = 2;
/** Borrowed Haste lasts through the two rounds after the slip ends. */
export const BORROWED_TIME_HASTE_ROUNDS = 4;

/**
 * Hollowed Year Borrowed Time: once per battle, the first time the unit drops
 * below 50% HP it slips out of the present (avoids all attacks through next
 * round), then returns with +25% Speed for two rounds.
 */
function checkBorrowedTime(
  unit: CombatantState,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  if (
    unit.family !== "hollowed_year" ||
    unit.isObjectiveTarget ||
    unit.usedBorrowedTime ||
    !isUnitAlive(unit)
  ) {
    return;
  }
  if (unit.hp >= unit.maxHp * 0.5) return;
  unit.usedBorrowedTime = true;
  events.push({
    type: "PASSIVE_TRIGGERED",
    side: unit.side,
    unitId: unit.unitId,
    unitName: unit.name,
    passive: "hollowed_year_borrowed_time",
    detail: "Slips out of the present, then returns faster"
  });
  applyOrRefreshStatus(unit, pack, events, {
    id: "borrowed_time_slip",
    duration: BORROWED_TIME_SLIP_ROUNDS
  });
  applyOrRefreshStatus(unit, pack, events, {
    id: "borrowed_haste",
    duration: BORROWED_TIME_HASTE_ROUNDS
  });
}

function checkBossPhaseTransitions(
  state: BattleState,
  unit: CombatantState,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  if (!unit.phases || unit.phases.length === 0 || !isUnitAlive(unit)) return;
  const hpPct = (unit.hp / unit.maxHp) * 100;

  for (const phase of unit.phases) {
    if (unit.triggeredPhaseIds.includes(phase.id)) continue;
    if (phase.objectivesBrokenAtLeast !== undefined) {
      // Book 4 tension-locks: lock-triggered phases ignore HP (the guardian is invulnerable).
      if (state.objectivesBroken < phase.objectivesBrokenAtLeast) continue;
    } else if (hpPct > phase.hpBelowPct) continue;

    unit.triggeredPhaseIds.push(phase.id);
    events.push({
      type: "PHASE_CHANGED",
      side: unit.side,
      unitId: unit.unitId,
      unitName: unit.name,
      phaseId: phase.id,
      banner: phase.banner,
      phaseBackdrop: phase.backdrop,
      phaseSprite: phase.sprite
    });

    if (phase.purgeDebuffs) {
      cleanseHostileStatuses(unit, 99, pack, events);
    }

    if (phase.ensureWeather && state.weather?.id !== phase.ensureWeather) {
      const wDef = pack.core.weathers[phase.ensureWeather];
      if (wDef) {
        const displayName = pack.getWeatherDisplayName(phase.ensureWeather);
        state.weather = {
          id: phase.ensureWeather,
          name: displayName,
          roundsRemaining: wDef.duration
        };
        events.push({
          type: "WEATHER_CHANGED",
          weatherId: phase.ensureWeather,
          weatherName: displayName,
          duration: wDef.duration,
          sourceSide: unit.side
        });
      }
    }

    if (phase.script) {
      unit.script = phase.script;
      unit.firedScriptRules = [];
    }

    // Book 4 Deck Duel: the boss lowers their blade — the fight ends as a player win.
    if (phase.yieldsBattle && unit.side === "enemy") {
      state.enemyYielded = true;
    }
  }
}

function handleLethalDamage(
  state: BattleState,
  unit: CombatantState,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  // Mechanical Fail-Safe: once per battle, revive at 20% Max HP
  if (unit.family === "mechanical" && !unit.usedMechanicalRevive) {
    unit.usedMechanicalRevive = true;
    const reviveHp = Math.max(1, Math.round(unit.maxHp * 0.2));
    unit.hp = reviveHp;
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: unit.side,
      unitId: unit.unitId,
      unitName: unit.name,
      passive: "mechanical_failsafe",
      detail: `Revived with ${reviveHp} HP (20% Max HP)`
    });
    events.push({
      type: "HEAL",
      side: unit.side,
      unitId: unit.unitId,
      unitName: unit.name,
      amount: reviveHp,
      sourceKind: "passive",
      hpAfter: unit.hp,
      maxHp: unit.maxHp
    });
    return;
  }

  // Undead Damned: once per battle, survive at 1 HP for 1 full extra round
  if (unit.family === "undead" && !unit.usedUndeadPassive) {
    unit.usedUndeadPassive = true;
    unit.hp = 1;
    const expiresAfterRound = state.round + 1;
    applyOrRefreshStatus(unit, pack, events, {
      id: "undead_immortal",
      duration: 2,
      expiresAfterRound
    });
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: unit.side,
      unitId: unit.unitId,
      unitName: unit.name,
      passive: "undead_damned",
      detail: "Returns to unlife for 1 bonus round"
    });
    return;
  }

  // Harvest-Born Reseeding: once per battle, survive a lethal hit at 1 HP
  if (unit.family === "harvest_born" && !unit.usedHarvestBornReseeding) {
    unit.usedHarvestBornReseeding = true;
    unit.hp = 1;
    events.push({
      type: "PASSIVE_TRIGGERED",
      side: unit.side,
      unitId: unit.unitId,
      unitName: unit.name,
      passive: "harvest_born_reseeding",
      detail: "Reseeds and endures at 1 HP"
    });
    return;
  }

  // Field Trinket: Breakwater Rivet — once per battle, endure a lethal hit at 1 HP
  if (unit.trinketId === "breakwater-rivet" && !unit.usedTrinketEndure) {
    unit.usedTrinketEndure = true;
    unit.hp = 1;
    const tDef = pack.getTrinket("breakwater-rivet");
    events.push({
      type: "TRINKET_TRIGGERED",
      side: unit.side,
      unitId: unit.unitId,
      unitName: unit.name,
      trinketId: "breakwater-rivet",
      trinketName: tDef?.name ?? "Breakwater Rivet",
      detail: "Endured lethal hit at 1 HP!"
    });
    return;
  }

  // Objective target (e.g. Book 2 Act IV Collection-Line): breaking it advances the
  // objective counter; if more remain, the next tether snaps into place and a guardian steps forward.
  if (unit.side === "enemy" && unit.isObjectiveTarget && state.objectiveCount > 0) {
    state.objectivesBroken = Math.min(state.objectiveCount, state.objectivesBroken + 1);
    events.push({
      type: "OBJECTIVE_PROGRESS",
      broken: state.objectivesBroken,
      total: state.objectiveCount,
      unitId: unit.unitId,
      unitName: unit.name,
      label: state.objectiveLabel
    });
    // Book 4: lock-triggered phases on any enemy (banners, Cloud-Surge).
    for (const u of state.enemy.units) checkBossPhaseTransitions(state, u, pack, events);
    if (state.objectivesBroken < state.objectiveCount) {
      unit.hp = unit.maxHp;
      unit.statuses = [];
      unit.cooldowns = [0, 0, 0];
      unit.pendingTelegraph = null;
      const guardianIdx = state.enemy.units.findIndex(
        (u, idx) => idx !== unit.teamIndex && isUnitAlive(u) && u.invulnerable
      );
      const reserveIdx =
        guardianIdx !== -1
          ? guardianIdx
          : state.enemy.units.findIndex((u, idx) => idx !== unit.teamIndex && isUnitAlive(u));
      if (reserveIdx !== -1 && state.enemy.activeIndex === unit.teamIndex) {
        const nextUnit = state.enemy.units[reserveIdx]!;
        state.enemy.activeIndex = reserveIdx;
        nextUnit.enteredRound = state.round;
        // Book 4 Anchor-Wrought: dragged back in by the lock, it rears back before it strikes.
        if (unit.holdsStill) {
          // If the lock hadn't acted yet this round, its queued pass is spent by the guardian too.
          nextUnit.restTurns = unit.actedThisRound ? 1 : 2;
          nextUnit.pendingTelegraph = null;
        }
        events.push({
          type: "UNIT_SWAPPED",
          side: "enemy",
          fromIndex: unit.teamIndex,
          toIndex: reserveIdx,
          unitId: nextUnit.unitId,
          unitName: nextUnit.name,
          forced: true
        });
      }
      return;
    }
  }

  // Otherwise unit is KO'd
  unit.pendingTelegraph = null;
  unit.statuses = [];
  events.push({
    type: "UNIT_KO",
    side: unit.side,
    unitId: unit.unitId,
    unitName: unit.name,
    reason: "damage"
  });
}

function applyHeal(
  state: BattleState,
  unit: CombatantState,
  rawHeal: number,
  sourceKind: "ability" | "hot" | "passive",
  pack: ContentPack,
  events: TurnEvent[],
  meta?: { abilityId?: string; statusId?: string; healer?: CombatantState }
): void {
  if (!isUnitAlive(unit)) return;
  // Book 4 Foreclosed: a sealed unit can't be healed.
  if (unit.statuses.some((s) => pack.core.statuses[s.id]?.blocksHealing)) return;

  let heal = rawHeal;

  // Field Trinket: Cloister Ash-Beads (+25% healing dealt & received)
  const recipientHasBeads = unit.trinketId === "cloister-ash-beads";
  const healerHasBeads = Boolean(
    meta?.healer && meta.healer !== unit && meta.healer.trinketId === "cloister-ash-beads"
  );
  if (recipientHasBeads || healerHasBeads) {
    heal *= 1.25;
  }

  // Darkness reduces healing by 50% unless Elemental (Weatherproof)
  const shieldedFromWeatherHealing = unit.statuses.some((s) => {
    const def = pack.core.statuses[s.id];
    return def?.ignoresWeather || def?.ignoresWeatherHealing;
  });
  if (state.weather && unit.family !== "elemental" && !shieldedFromWeatherHealing) {
    const wDef = pack.core.weathers[state.weather.id];
    if (wDef?.healingMod) {
      heal *= 1 + wDef.healingMod;
    }
  }

  const amount = Math.max(0, Math.round(heal));
  const actualHeal = Math.min(unit.maxHp - unit.hp, amount);
  unit.hp = Math.min(unit.maxHp, unit.hp + amount);

  events.push({
    type: "HEAL",
    side: unit.side,
    unitId: unit.unitId,
    unitName: unit.name,
    amount: actualHeal,
    sourceKind,
    abilityId: meta?.abilityId,
    statusId: meta?.statusId,
    hpAfter: unit.hp,
    maxHp: unit.maxHp
  });
}

function tryApplyStatus(
  state: BattleState,
  target: CombatantState,
  statusId: string,
  duration: number,
  pack: ContentPack,
  events: TurnEvent[]
): boolean {
  if (statusId === "stunned") {
    // Invulnerable bosses (e.g. Book 2 Act IV Grey Knight) can be staggered even though they take 0 dmg.
    if (target.isBoss && !target.invulnerable) {
      events.push({
        type: "STATUS_IMMUNE",
        side: target.side,
        unitId: target.unitId,
        unitName: target.name,
        statusId,
        reason: "boss"
      });
      return false;
    }
    if (target.family === "critter") {
      events.push({
        type: "PASSIVE_TRIGGERED",
        side: target.side,
        unitId: target.unitId,
        unitName: target.name,
        passive: "critter_elusive",
        detail: "Immune to Stun"
      });
      events.push({
        type: "STATUS_IMMUNE",
        side: target.side,
        unitId: target.unitId,
        unitName: target.name,
        statusId,
        reason: "critter"
      });
      return false;
    }
    if (state.weather) {
      const wDef = pack.core.weathers[state.weather.id];
      if (wDef?.preventStunAndRoot) {
        events.push({
          type: "STATUS_IMMUNE",
          side: target.side,
          unitId: target.unitId,
          unitName: target.name,
          statusId,
          reason: "weather"
        });
        return false;
      }
    }
    // Book 4 Field Trinket: Rail-Knot Charm — the first Stun each battle doesn't land.
    if (target.trinketId === "rail-knot-charm" && !target.usedTrinketEndure) {
      target.usedTrinketEndure = true;
      events.push({
        type: "STATUS_IMMUNE",
        side: target.side,
        unitId: target.unitId,
        unitName: target.name,
        statusId,
        reason: "stun_immune"
      });
      return false;
    }
    if (hasStatus(target, "stun_immune")) {
      events.push({
        type: "STATUS_IMMUNE",
        side: target.side,
        unitId: target.unitId,
        unitName: target.name,
        statusId,
        reason: "stun_immune"
      });
      return false;
    }

    // If the target already acted this round (slower stunner vs faster target),
    // extend duration by +1 so the target actually loses their next round.
    const effectiveDuration = target.actedThisRound ? duration + 1 : duration;
    applyOrRefreshStatus(target, pack, events, { id: statusId, duration: effectiveDuration });
    return true;
  }

  const incomingDef = pack.core.statuses[statusId];
  // Book 4 Foreclosed: the Surveyor carries the same seal; Seal-Ward covers the squad.
  if (
    incomingDef?.blocksHealing &&
    (target.unitId === "ashmere:surveyor" || target.statuses.some((s) => pack.core.statuses[s.id]?.wardsSeal))
  ) {
    events.push({ type: "STATUS_IMMUNE", side: target.side, unitId: target.unitId, unitName: target.name, statusId, reason: "seal_bearer" });
    return false;
  }
  if (incomingDef?.roots) {
    const rootImmune =
      target.family === "critter" ||
      target.trinketId === "wrights-chalk" ||
      Boolean(state.weather && pack.core.weathers[state.weather.id]?.preventStunAndRoot) ||
      target.statuses.some((s) => pack.core.statuses[s.id]?.immuneToRoot);
    if (rootImmune) {
      events.push({
        type: "STATUS_IMMUNE",
        side: target.side,
        unitId: target.unitId,
        unitName: target.name,
        statusId,
        reason: "root_immune"
      });
      return false;
    }
  }

  applyOrRefreshStatus(target, pack, events, { id: statusId, duration });

  // Book 4 Message from Below: gaining root immunity throws off any current root.
  if (incomingDef?.immuneToRoot) {
    const kept = [];
    for (const s of target.statuses) {
      const def = pack.core.statuses[s.id];
      if (def?.roots) {
        events.push({
          type: "STATUS_EXPIRED",
          side: target.side,
          unitId: target.unitId,
          unitName: target.name,
          statusId: s.id,
          statusName: def.name ?? s.id
        });
      } else {
        kept.push(s);
      }
    }
    target.statuses = kept;
  }
  return true;
}

function applyOrRefreshStatus(
  target: CombatantState,
  pack: ContentPack,
  events: TurnEvent[],
  status: {
    id: string;
    duration: number;
    base?: number;
    healPct?: number;
    family?: FamilyId;
    sourcePower?: number;
    sourceUnitId?: string;
    expiresAfterRound?: number;
  }
): void {
  const existing = target.statuses.find((s) => s.id === status.id);
  if (existing) {
    existing.duration = status.duration;
    if (status.base !== undefined) existing.base = status.base;
    if (status.healPct !== undefined) existing.healPct = status.healPct;
    if (status.family !== undefined) existing.family = status.family;
    if (status.sourcePower !== undefined) existing.sourcePower = status.sourcePower;
    if (status.sourceUnitId !== undefined) existing.sourceUnitId = status.sourceUnitId;
    if (status.expiresAfterRound !== undefined) {
      existing.expiresAfterRound = status.expiresAfterRound;
    }
  } else {
    target.statuses.push({ ...status });
  }

  const def = pack.core.statuses[status.id];
  events.push({
    type: "STATUS_APPLIED",
    side: target.side,
    unitId: target.unitId,
    unitName: target.name,
    statusId: status.id,
    statusName: def?.name ?? status.id,
    duration: status.duration
  });
}

function resolveDelayedStrikes(
  state: BattleState,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  const remaining = [];
  for (const strike of state.delayedStrikes) {
    strike.roundsRemaining -= 1;
    if (strike.roundsRemaining > 0) {
      remaining.push(strike);
      continue;
    }

    const target = getActiveUnit(state, strike.targetSide);
    if (!isUnitAlive(target)) continue;

    if (avoidsAllAttacks(target, pack)) {
      events.push({
        type: "ATTACK_MISSED",
        attackerSide: strike.sourceSide,
        attackerId: strike.sourceUnitId,
        targetSide: strike.targetSide,
        targetId: target.unitId,
        abilityId: strike.abilityId,
        reason: "deflected"
      });
      continue;
    }

    const effectiveness = getEffectiveness(strike.family, target.family);
    const typeMult = getTypeMultiplier(strike.family, target.family);
    let rawDmg = strike.base * (1 + strike.sourcePower / 20) * typeMult;

    if (state.weather) {
      const wDef = pack.core.weathers[state.weather.id];
      const bonus = wDef?.familyDamageBonus?.[strike.family];
      if (bonus) rawDmg *= 1 + bonus;
    }

    dealFinalDamage(state, {
      sourceSide: strike.sourceSide,
      sourceId: strike.sourceUnitId,
      target,
      rawAmount: rawDmg,
      effectiveness,
      sourceKind: "delayed",
      abilityId: strike.abilityId,
      pack,
      events
    });
  }
  state.delayedStrikes = remaining;
}

function resolveDotsAndHots(
  state: BattleState,
  firstSide: Side,
  secondSide: Side,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  for (const side of [firstSide, secondSide] as const) {
    const unit = getActiveUnit(state, side);
    if (!isUnitAlive(unit)) continue;

    const statusesSnapshot = [...unit.statuses];
    for (const status of statusesSnapshot) {
      if (!isUnitAlive(unit)) break;
      const def = pack.core.statuses[status.id];
      if (!def) continue;

      if (def.kind === "dot" && status.base !== undefined) {
        const dotFamily = status.family ?? "elemental";
        const eff = getEffectiveness(dotFamily, unit.family);
        const typeMult = getTypeMultiplier(dotFamily, unit.family);
        const rawDmg = status.base * (1 + (status.sourcePower ?? 0) / 20) * typeMult;

        dealFinalDamage(state, {
          sourceSide: getOpponentSide(side),
          sourceId: status.sourceUnitId ?? "dot",
          target: unit,
          rawAmount: rawDmg,
          effectiveness: eff,
          sourceKind: "dot",
          statusId: status.id,
          pack,
          events
        });
      } else if (def.kind === "hot" && (status.healPct !== undefined || status.base !== undefined)) {
        const rawHeal =
          status.healPct !== undefined
            ? Math.max(1, Math.round(unit.maxHp * status.healPct))
            : (status.base ?? 0) * (1 + (status.sourcePower ?? 0) / 20);
        applyHeal(state, unit, rawHeal, "hot", pack, events, { statusId: status.id });
      }
    }

    // Backline HoT ticks (e.g. Tidal Salve placed on a benched companion)
    const team = getTeam(state, side);
    for (let i = 0; i < team.units.length; i++) {
      if (i === team.activeIndex) continue;
      const reserve = team.units[i]!;
      if (!isUnitAlive(reserve)) continue;
      for (const status of [...reserve.statuses]) {
        const def = pack.core.statuses[status.id];
        if (!def || def.kind !== "hot") continue;
        if (status.healPct === undefined && status.base === undefined) continue;
        const rawHeal =
          status.healPct !== undefined
            ? Math.max(1, Math.round(reserve.maxHp * status.healPct))
            : (status.base ?? 0) * (1 + (status.sourcePower ?? 0) / 20);
        applyHeal(state, reserve, rawHeal, "hot", pack, events, { statusId: status.id });
      }
    }
  }
}

function resolveWeatherEndOfRound(
  state: BattleState,
  firstSide: Side,
  secondSide: Side,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  if (!state.weather) return;

  const wDef = pack.core.weathers[state.weather.id];
  if (wDef?.endOfRoundDamage) {
    for (const side of [firstSide, secondSide] as const) {
      const unit = getActiveUnit(state, side);
      if (!isUnitAlive(unit)) continue;

      // Elemental Weatherproof passive nullifies Scorched Earth EOR damage
      if (unit.family === "elemental") {
        events.push({
          type: "PASSIVE_TRIGGERED",
          side: unit.side,
          unitId: unit.unitId,
          unitName: unit.name,
          passive: "elemental_weatherproof",
          detail: `Ignored ${state.weather.name} damage`
        });
        continue;
      }

      const dmgFamily = wDef.endOfRoundDamage.family;
      const eff = getEffectiveness(dmgFamily, unit.family);
      const typeMult = getTypeMultiplier(dmgFamily, unit.family);
      const rawDmg = wDef.endOfRoundDamage.base * (1 + unit.level * 0.25) * typeMult;

      dealFinalDamage(state, {
        sourceSide: getOpponentSide(side),
        sourceId: `weather:${state.weather.id}`,
        target: unit,
        rawAmount: rawDmg,
        effectiveness: eff,
        sourceKind: "weather",
        pack,
        events
      });
    }
  }

  state.weather.roundsRemaining -= 1;
  if (state.weather.roundsRemaining <= 0) {
    events.push({
      type: "WEATHER_EXPIRED",
      weatherId: state.weather.id,
      weatherName: state.weather.name
    });
    state.weather = null;
  }
}

function resolveHumanoidRecovery(
  state: BattleState,
  firstSide: Side,
  secondSide: Side,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  for (const side of [firstSide, secondSide] as const) {
    const unit = getActiveUnit(state, side);
    if (!isUnitAlive(unit)) continue;
    if (unit.family === "humanoid" && unit.dealtDamageThisRound) {
      const recoveryHeal = Math.max(1, Math.round(unit.maxHp * 0.04));
      events.push({
        type: "PASSIVE_TRIGGERED",
        side: unit.side,
        unitId: unit.unitId,
        unitName: unit.name,
        passive: "humanoid_recovery",
        detail: "Recovered 4% Max HP after attacking"
      });
      applyHeal(state, unit, recoveryHeal, "passive", pack, events);
    }
  }
}

function resolveEndOfRoundCleanup(
  state: BattleState,
  pack: ContentPack,
  events: TurnEvent[]
): void {
  const allUnits = [...state.player.units, ...state.enemy.units];

  for (const unit of allUnits) {
    // Tick ability cooldowns
    for (let i = 0; i < 3; i++) {
      if (unit.cooldowns[i]! > 0) {
        unit.cooldowns[i] = Math.max(0, unit.cooldowns[i]! - 1);
      }
    }
    if (unit.healCooldown > 0) {
      unit.healCooldown = Math.max(0, unit.healCooldown - 1);
    }

    // Advance Dragonkin Execution buff state
    unit.dragonkinBuffActive = unit.dragonkinBuffPending;
    unit.dragonkinBuffPending = false;

    if (!isUnitAlive(unit)) continue;

    let grantStunImmunity = false;
    let undeadCollapsed = false;
    const keptStatuses = [];

    for (const status of unit.statuses) {
      if (status.id === "undead_immortal") {
        if (
          status.expiresAfterRound !== undefined &&
          state.round >= status.expiresAfterRound
        ) {
          undeadCollapsed = true;
          const def = pack.core.statuses[status.id];
          events.push({
            type: "STATUS_EXPIRED",
            side: unit.side,
            unitId: unit.unitId,
            unitName: unit.name,
            statusId: status.id,
            statusName: def?.name ?? status.id
          });
          continue;
        }
        keptStatuses.push(status);
        continue;
      }

      status.duration -= 1;
      if (status.duration <= 0) {
        const def = pack.core.statuses[status.id];
        events.push({
          type: "STATUS_EXPIRED",
          side: unit.side,
          unitId: unit.unitId,
          unitName: unit.name,
          statusId: status.id,
          statusName: def?.name ?? status.id
        });
        if (status.id === "stunned") {
          grantStunImmunity = true;
        }
      } else {
        keptStatuses.push(status);
      }
    }

    unit.statuses = keptStatuses;

    if (grantStunImmunity && !undeadCollapsed) {
      applyOrRefreshStatus(unit, pack, events, {
        id: "stun_immune",
        duration: 2
      });
    }

    if (undeadCollapsed) {
      unit.hp = 0;
      unit.statuses = [];
      events.push({
        type: "UNIT_KO",
        side: unit.side,
        unitId: unit.unitId,
        unitName: unit.name,
        reason: "undead_expired"
      });
    }
  }
}

function checkBattleEnd(state: BattleState, pack: ContentPack, events: TurnEvent[]): boolean {
  const playerAlive = state.player.units.some(isUnitAlive);
  const objectiveWon = state.objectiveCount > 0 && state.objectivesBroken >= state.objectiveCount;
  const enemyAlive = !objectiveWon && !state.enemyYielded && state.enemy.units.some(isUnitAlive);

  if (playerAlive && enemyAlive) return false;

  const winner: Side = !playerAlive ? "enemy" : "player";
  state.phase = "FINISHED";
  state.winner = winner;

  const levelCap = pack.getLevelCap();
  const xpResults =
    winner === "player"
      ? distributeEncounterXp(
          state.player.units.map((u) => ({
            unitId: u.unitId,
            baseStats: u.baseStats,
            level: u.level,
            xp: u.xp,
            rank: u.rank,
            hpMultiplier: u.hpMultiplier
          })),
          state.xpReward,
          levelCap
        ).map((res) => {
          const def = pack.book.units[res.unitId];
          if (def?.abilityPool && res.newLevel > res.oldLevel) {
            const unlocked = def.abilityPool
              .filter((e) => e.unlockLevel > res.oldLevel && e.unlockLevel <= res.newLevel)
              .map((e) => e.id);
            if (unlocked.length > 0) {
              return { ...res, unlockedAbilityIds: unlocked };
            }
          }
          return res;
        })
      : [];

  events.push({
    type: "BATTLE_END",
    winner,
    round: state.round,
    xpResults
  });

  return true;
}
