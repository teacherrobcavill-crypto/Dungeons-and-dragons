/**
 * Pure read-only queries on BattleState for the Engine, AI, and HUD.
 * Zero DOM or Three.js imports.
 */

import type { AbilityDef, ContentPack } from "../data/types.js";
import { computeSandstormFlatReduction, evaluateAttackHit } from "./damage.js";
import { getEffectiveness, type Effectiveness } from "./families.js";
import type {
  AbilitySlot,
  BattleState,
  CombatantState,
  LegalActionsInfo,
  Side,
  TeamState
} from "./types.js";

export function getOpponentSide(side: Side): Side {
  return side === "player" ? "enemy" : "player";
}

export function getTeam(state: BattleState, side: Side): TeamState {
  return side === "player" ? state.player : state.enemy;
}

export function getActiveUnit(state: BattleState, side: Side): CombatantState {
  const team = getTeam(state, side);
  return team.units[team.activeIndex]!;
}

export function isUnitAlive(unit: CombatantState): boolean {
  return unit.hp > 0;
}

export function hasStatus(unit: CombatantState, statusId: string): boolean {
  return unit.statuses.some((s) => s.id === statusId);
}

export function isUnitStunned(unit: CombatantState, pack: ContentPack): boolean {
  return unit.statuses.some((s) => {
    const def = pack.core.statuses[s.id];
    return Boolean(def?.preventsAbilities);
  });
}

/**
 * Checks whether a unit has `statusId` directly OR via active weather's `countsAsStatus`
 * (e.g. Scorched Earth makes non-Elemental units count as Burning).
 */
export function unitCountsAsStatus(
  state: BattleState,
  unit: CombatantState,
  statusId: string,
  pack: ContentPack
): boolean {
  if (hasStatus(unit, statusId)) return true;
  if (!state.weather) return false;
  if (unit.family === "elemental") return false;
  const weatherDef = pack.core.weathers[state.weather.id];
  return weatherDef?.countsAsStatus === statusId;
}

/**
 * Effective speed including Flying passive (+50% Speed while above 50% HP)
 * Tarnished Tally-Pin Field Trinket (+2 Speed on Round 1 or swap-in round), and
 * status Speed multipliers (Quickened, Borrowed Haste) when a pack is given.
 */
export function getEffectiveSpeed(
  unit: CombatantState,
  round?: number,
  pack?: ContentPack
): number {
  let spd =
    unit.family === "flying" && unit.hp > unit.maxHp * 0.5
      ? Math.round(unit.speed * 1.5)
      : unit.speed;
  if (
    unit.trinketId === "tarnished-tally-pin" &&
    (round === 1 || (round !== undefined && round === unit.tallyPinBoostRound))
  ) {
    spd += 2;
  }
  if (pack) {
    for (const s of unit.statuses) {
      const mult = pack.core.statuses[s.id]?.speedMult;
      if (mult) spd = Math.round(spd * mult);
    }
  }
  return spd;
}

/**
 * Flat damage reduction per hit during Sandstorm.
 */
export function getSandstormFlatReduction(defenderLevel: number): number {
  return computeSandstormFlatReduction(defenderLevel);
}

/**
 * Computes effective hit chance (0–100) for an attacker using an ability,
 * accounting for Darkness/Sandstorm accuracyMod, Elemental Weatherproof passive,
 * and Nocturnal Strike's guaranteed hit in Darkness.
 */
export function getEffectiveAccuracy(
  state: BattleState,
  attacker: CombatantState,
  ability: AbilityDef,
  pack: ContentPack,
  defender?: CombatantState
): number {
  if (ability.ignoresAccuracyMods) {
    return Math.max(0, Math.min(100, ability.accuracy));
  }

  // Nocturnal Strike (or any conditionalBonus requiring current weather with <100 base accuracy)
  // always hits when its required weather is active.
  for (const eff of ability.effects) {
    if (
      eff.kind === "conditionalBonus" &&
      eff.requires.weather &&
      state.weather?.id === eff.requires.weather
    ) {
      return 100;
    }
  }

  let acc = ability.accuracy;

  // Apply weather accuracy penalty unless attacker is Elemental (Weatherproof)
  const attackerIgnoresWeather = attacker.statuses.some((s) => pack.core.statuses[s.id]?.ignoresWeather);
  if (state.weather && attacker.family !== "elemental" && !attackerIgnoresWeather) {
    const weatherDef = pack.core.weathers[state.weather.id];
    if (weatherDef?.accuracyMod) {
      acc += Math.round(weatherDef.accuracyMod * 100);
    }
  }

  // Status accuracy/evasion mods (Shrieked, Blinded on the attacker; Husk-Veiled on the defender)
  for (const s of attacker.statuses) {
    const mod = pack.core.statuses[s.id]?.accuracyMod;
    if (mod) acc += Math.round(mod * 100);
  }
  // Book 4 Undertow: a rooted defender can't use its evasion buffs (Glide-Dodge, Updraught).
  const defenderRooted = Boolean(defender && defender.statuses.some((s) => pack.core.statuses[s.id]?.roots));
  if (defender && !defenderRooted) {
    for (const s of defender.statuses) {
      const mod = pack.core.statuses[s.id]?.evasionMod;
      if (mod) acc -= Math.round(mod * 100);
    }
  }

  return Math.max(0, Math.min(100, acc));
}

/** True when no threshold is set, or the unit's HP is strictly below `pct`% of max. */
export function selfHpBelowPctMet(unit: CombatantState, pct: number | undefined): boolean {
  return pct === undefined || unit.hp < unit.maxHp * (pct / 100);
}

export function getLegalSwapIndices(state: BattleState, side: Side): number[] {
  const team = getTeam(state, side);
  const indices: number[] = [];
  // Book 4 Undertow: a rooted active unit can't be swapped out (a KO'd one always can).
  const active = team.units[team.activeIndex];
  if (active && isUnitAlive(active) && active.statuses.some((st) => st.id === "rooted")) {
    return indices;
  }
  for (let i = 0; i < team.units.length; i++) {
    if (i !== team.activeIndex && isUnitAlive(team.units[i]!)) {
      indices.push(i);
    }
  }
  return indices;
}

export function getLegalActions(
  state: BattleState,
  side: Side,
  pack: ContentPack
): LegalActionsInfo {
  const active = getActiveUnit(state, side);
  const legalSwapIndices = getLegalSwapIndices(state, side);
  const stunned = isUnitAlive(active) && isUnitStunned(active, pack);

  const canUseAbility: [boolean, boolean, boolean] = [false, false, false];
  if (isUnitAlive(active) && !stunned) {
    for (let i = 0; i < 3; i++) {
      canUseAbility[i] = active.cooldowns[i]! <= 0;
    }
  }
  const canHeal = isUnitAlive(active) && !stunned && active.healCooldown <= 0;

  const anyAbilityUsable = canUseAbility[0] || canUseAbility[1] || canUseAbility[2] || canHeal;
  const autoSkip = stunned && legalSwapIndices.length === 0;
  // Pass is legal when stunned with reserves (so player can choose to absorb a hit)
  // or if somehow all abilities are on cooldown.
  const canPass =
    (stunned && legalSwapIndices.length > 0) ||
    (!stunned && !anyAbilityUsable) ||
    // Book 4: a Tension-Lock never acts; a resting unit (lantern pin, rearing back) loses its turn.
    Boolean(active.holdsStill) ||
    (active.restTurns ?? 0) > 0;

  return {
    canUseAbility,
    canHeal,
    legalSwapIndices,
    canPass,
    isStunned: stunned,
    autoSkip
  };
}

export interface AbilityDamagePreview {
  estimatedDamage: number;
  effectiveness: Effectiveness;
  accuracy: number;
  conditionMet: boolean;
}

/**
 * Estimates expected damage of an ability slot for AI scoring and HUD tooltips.
 */
export function previewAbilityDamage(
  state: BattleState,
  attacker: CombatantState,
  defender: CombatantState,
  ability: AbilityDef,
  pack: ContentPack
): AbilityDamagePreview {
  const effectiveness = getEffectiveness(ability.family, defender.family);
  const accuracy = getEffectiveAccuracy(state, attacker, ability, pack, defender);

  let totalBase = 0;
  let hits = 1;
  let conditionMet = false;

  for (const eff of ability.effects) {
    if (eff.kind === "damage") {
      totalBase += eff.base;
    } else if (eff.kind === "multiHit") {
      totalBase += eff.base;
      hits = (eff.minHits + eff.maxHits) / 2;
    } else if (eff.kind === "ramp") {
      const nextStack =
        attacker.lastRampAbilityId === ability.id
          ? Math.min(eff.maxStacks - 1, attacker.rampStacks)
          : 0;
      totalBase += eff.base + nextStack * eff.stepBase;
    } else if (eff.kind === "conditionalBonus") {
      const weatherOk = !eff.requires.weather || state.weather?.id === eff.requires.weather;
      const statusOk =
        !eff.requires.targetStatus ||
        unitCountsAsStatus(state, defender, eff.requires.targetStatus, pack);
      const selfHpOk = selfHpBelowPctMet(attacker, eff.requires.selfHpBelowPct);
      conditionMet = weatherOk && statusOk && selfHpOk;
      totalBase += conditionMet ? eff.base + eff.bonusBase : eff.base;
    }
  }

  if (totalBase <= 0) {
    return { estimatedDamage: 0, effectiveness, accuracy, conditionMet };
  }

  const hitResult = evaluateAttackHit({
    state,
    attacker,
    defender,
    family: ability.family,
    base: totalBase,
    pack
  });

  return {
    estimatedDamage: Math.round(hitResult.unroundedAmount * hits),
    effectiveness: hitResult.effectiveness,
    accuracy,
    conditionMet
  };
}

export function findAbilitySlot(unit: CombatantState, abilityId: string): AbilitySlot | null {
  for (let i = 0; i < 3; i++) {
    if (unit.abilities[i] === abilityId) return i as AbilitySlot;
  }
  return null;
}
