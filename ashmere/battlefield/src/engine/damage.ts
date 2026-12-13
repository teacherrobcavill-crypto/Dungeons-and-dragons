/**
 * Unified Combat Damage & Heal Evaluation Module.
 *
 * Single source of truth consumed by both live round resolution (`battle.ts`)
 * and preview/AI scoring queries (`queries.ts`), guaranteeing zero drift across
 * modifiers (Anatomy Family, Weather, Passives, Howl, Braced, Boss DR, Sandstorm,
 * Magic Spellshield).
 *
 * Zero DOM or Three.js imports.
 */

import type { AbilityDef, ContentPack, FamilyId } from "../data/types.js";
import { getEffectiveness, getTypeMultiplier, type Effectiveness } from "./families.js";
import type { BattleState, CombatantState } from "./types.js";

export type DamageSourceKind = "ability" | "dot" | "weather" | "delayed";

export interface AttackRawDamageResult {
  rawAmount: number;
  effectiveness: Effectiveness;
  typeMult: number;
  beastEnrageTriggered: boolean;
  dragonkinExecTriggered: boolean;
  archiveLensTriggered: boolean;
}

export interface MitigatedDamageResult {
  amount: number;
  unroundedAmount: number;
  effectiveness: Effectiveness;
  amplifiedByHowl: boolean;
  reducedByBraced: boolean;
  reducedByBoss: boolean;
  reducedBySandstorm: boolean;
  cappedByMagic: boolean;
  magicCapAmount: number;
  aquaticPurityTriggered: boolean;
}

function unitHasStatus(unit: CombatantState, statusId: string): boolean {
  return unit.statuses.some((s) => s.id === statusId);
}

/**
 * Flat damage reduction per hit during Sandstorm.
 */
export function computeSandstormFlatReduction(defenderLevel: number): number {
  return Math.round(5 + 2.5 * defenderLevel);
}

/**
 * True if an ability triggers offensive hit/deflect/accuracy checks against the enemy.
 */
export function isHostileAbility(ability: AbilityDef): boolean {
  return ability.effects.some(
    (e) =>
      e.kind === "damage" ||
      e.kind === "multiHit" ||
      e.kind === "ramp" ||
      e.kind === "conditionalBonus" ||
      e.kind === "dot" ||
      e.kind === "delayedHit" ||
      (e.kind === "applyStatus" && e.target === "enemy")
  );
}

/**
 * True if an ability deals direct/periodic damage (used for Strong ▲ / Weak ▼ badges).
 */
export function isDirectDamageAbility(ability: AbilityDef): boolean {
  return ability.effects.some(
    (e) =>
      e.kind === "damage" ||
      e.kind === "multiHit" ||
      e.kind === "ramp" ||
      e.kind === "conditionalBonus" ||
      e.kind === "delayedHit" ||
      e.kind === "dot"
  );
}

/**
 * Canonical Field Draught heal amount for a companion (reads `core.abilities["field_draught"]`).
 */
export function getFieldDraughtHealAmount(unit: CombatantState, pack: ContentPack): number {
  const ability = pack.core.abilities["field_draught"];
  const healEff = ability?.effects.find(
    (e): e is { kind: "heal"; base: number; healPct?: number } => e.kind === "heal"
  );
  const healPct = healEff?.healPct ?? 0.35;
  return Math.max(1, Math.round(unit.maxHp * healPct));
}

/**
 * Evaluates attacker-side attack damage (power scaling, Anatomy Family multiplier,
 * Beast Enrage, Dragonkin Execution, and Weather family bonus).
 */
export function evaluateAttackRawDamage(params: {
  state: BattleState;
  attacker: CombatantState;
  defender: CombatantState;
  family: FamilyId;
  base: number;
  pack: ContentPack;
}): AttackRawDamageResult {
  const { state, attacker, defender, family, base, pack } = params;
  const effectiveness = getEffectiveness(family, defender.family);
  const typeMult = getTypeMultiplier(family, defender.family);

  let dmg = base * (1 + attacker.power / 20) * typeMult;

  const beastEnrageTriggered = attacker.family === "beast" && attacker.hp < attacker.maxHp * 0.5;
  if (beastEnrageTriggered) {
    dmg *= 1.25;
  }

  const dragonkinExecTriggered = attacker.family === "dragonkin" && attacker.dragonkinBuffActive;
  if (dragonkinExecTriggered) {
    dmg *= 1.5;
  }

  if (state.weather) {
    const wDef = pack.core.weathers[state.weather.id];
    const bonus = wDef?.familyDamageBonus?.[family];
    if (bonus) {
      dmg *= 1 + bonus;
    }
  }

  // Field Trinket: Archive Reading-Lens (+20% damage vs targets with any active debuff or DoT)
  const defenderHasDebuffOrDot =
    defender.statuses.some((s) => {
      const kind = pack.core.statuses[s.id]?.kind;
      return kind === "debuff" || kind === "dot";
    }) ||
    Boolean(
      state.weather &&
        defender.family !== "elemental" &&
        pack.core.weathers[state.weather.id]?.countsAsStatus
    );
  const archiveLensTriggered =
    attacker.trinketId === "archive-reading-lens" && defenderHasDebuffOrDot;
  if (archiveLensTriggered) {
    dmg *= 1.2;
  }

  return {
    rawAmount: dmg,
    effectiveness,
    typeMult,
    beastEnrageTriggered,
    dragonkinExecTriggered,
    archiveLensTriggered
  };
}

/**
 * Evaluates defender-side damage mitigation:
 * Aquatic Purity (-50% DoT), Howl (2x), Braced (50% DR), Boss DR, Sandstorm flat DR,
 * and Magic Spellshield (35% Max HP cap).
 */
export function evaluateMitigatedDamage(params: {
  state: BattleState;
  defender: CombatantState;
  rawAmount: number;
  effectiveness: Effectiveness;
  sourceKind: DamageSourceKind;
}): MitigatedDamageResult {
  const { state, defender, effectiveness, sourceKind } = params;
  let dmg = params.rawAmount;

  const aquaticPurityTriggered = sourceKind === "dot" && defender.family === "aquatic";
  if (aquaticPurityTriggered) {
    dmg *= 0.5;
  }

  const amplifiedByHowl = unitHasStatus(defender, "howl_amp");
  if (amplifiedByHowl) {
    dmg *= 2.0;
  }

  const reducedByBraced = unitHasStatus(defender, "braced");
  if (reducedByBraced) {
    dmg *= 0.5;
  }

  const reducedByBoss = defender.isBoss && defender.bossDamageReduction > 0;
  if (reducedByBoss) {
    dmg *= 1 - defender.bossDamageReduction;
  }

  const reducedBySandstorm = state.weather?.id === "sandstorm";
  if (reducedBySandstorm) {
    const flatDr = computeSandstormFlatReduction(defender.level);
    dmg = Math.max(0, dmg - flatDr);
  }

  let amount = Math.round(dmg);
  let unroundedAmount = dmg;
  let cappedByMagic = false;
  const magicCapAmount = Math.floor(defender.maxHp * 0.35);

  if (defender.family === "magic" && amount > 0 && amount > magicCapAmount) {
    amount = magicCapAmount;
    unroundedAmount = magicCapAmount;
    cappedByMagic = true;
  }

  return {
    amount,
    unroundedAmount,
    effectiveness,
    amplifiedByHowl,
    reducedByBraced,
    reducedByBoss,
    reducedBySandstorm,
    cappedByMagic,
    magicCapAmount,
    aquaticPurityTriggered
  };
}

/**
 * Evaluates a complete single attack hit (raw attacker damage + defender mitigation).
 */
export function evaluateAttackHit(params: {
  state: BattleState;
  attacker: CombatantState;
  defender: CombatantState;
  family: FamilyId;
  base: number;
  pack: ContentPack;
}): AttackRawDamageResult & MitigatedDamageResult {
  const raw = evaluateAttackRawDamage(params);
  const mitigated = evaluateMitigatedDamage({
    state: params.state,
    defender: params.defender,
    rawAmount: raw.rawAmount,
    effectiveness: raw.effectiveness,
    sourceKind: "ability"
  });
  return { ...raw, ...mitigated };
}
