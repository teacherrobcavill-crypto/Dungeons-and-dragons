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
  woundSpringTriggered: boolean;
  chimeWoundTriggered: boolean;
  brittleShellAttackTriggered: boolean;
  borrowedNameTriggered: boolean;
  markedBonusTriggered: boolean;
  dragonsSignTriggered: boolean;
  archiveLensTriggered: boolean;
  sluiceClapperTriggered: boolean;
  wyrmScaleTriggered: boolean;
  chalkMarkTriggered: boolean;
  titheScaleCoinTriggered: boolean;
  poachersTwineTriggered: boolean;
  solsticeBellCharmTriggered: boolean;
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
  urnBandTriggered: boolean;
  brittleShellDefenseTriggered: boolean;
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

  // Brass Automaton Wound-Spring: winds tighter under damage, +25% below 50% HP
  const woundSpringTriggered =
    attacker.family === "brass_automaton" && attacker.hp < attacker.maxHp * 0.5;
  if (woundSpringTriggered) {
    dmg *= 1.25;
  }

  // Book 3 Court-Clockwork Chime-Wound: +20% damage below 50% HP
  const chimeWoundTriggered =
    attacker.family === "court_clockwork" && attacker.hp < attacker.maxHp * 0.5;
  if (chimeWoundTriggered) {
    dmg *= 1.2;
  }

  // Book 3 Glass-Frozen Brittle-Shell (cracked): +15% damage once below 50% HP
  const brittleShellAttackTriggered =
    attacker.family === "glass_frozen" && attacker.hp < attacker.maxHp * 0.5;
  if (brittleShellAttackTriggered) {
    dmg *= 1.15;
  }

  // Mark the Prey (Book 2): any attack against a Marked target gets +15% damage
  const markedBonusTriggered = unitHasStatus(defender, "marked");
  if (markedBonusTriggered) {
    dmg *= 1.15;
  }

  // Status damage-dealt multipliers (Book 2 Act III: Cowed from True-Bone Roar)
  for (const s of attacker.statuses) {
    const mult = pack.core.statuses[s.id]?.damageDealtMult;
    if (mult) dmg *= mult;
  }

  // Dragon's Sign (Book 2): the wyrmling's rallying roar, +20% damage for its duration
  const dragonsSignTriggered = unitHasStatus(attacker, "dragons_sign");
  if (dragonsSignTriggered) {
    dmg *= 1.2;
  }

  // Book 4 Sky-Beast Thermal-Pack: +20% damage in any weather but the Becalm.
  if (attacker.family === "sky_beast" && state.weather && state.weather.id !== "becalm") {
    dmg *= 1.2;
  }

  // Book 4 Hush the Squall: a defender holding ignoresWeather denies the attacker its weather bonus.
  const defenderIgnoresWeather = defender.statuses.some((s) => pack.core.statuses[s.id]?.ignoresWeather);
  if (state.weather && !defenderIgnoresWeather) {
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

  // Field Trinket: Sluice-Bell Clapper (+15% damage while any Weather is active)
  const sluiceClapperTriggered =
    attacker.trinketId === "sluice-bell-clapper" && Boolean(state.weather);
  if (sluiceClapperTriggered) {
    dmg *= 1.15;
  }

  // Field Trinket: Silt-Wyrm Scale (+15% damage vs Bosses, Dragonkin, or Undead)
  const wyrmScaleTriggered =
    attacker.trinketId === "silt-wyrm-scale" &&
    (defender.isBoss || defender.family === "dragonkin" || defender.family === "undead");
  if (wyrmScaleTriggered) {
    dmg *= 1.15;
  }

  // Field Trinket: Tallyman's Chalk-Mark (+10% damage vs targets with any active debuff or DoT)
  const chalkMarkTriggered =
    attacker.trinketId === "tallymans-chalk-mark" && defenderHasDebuffOrDot;
  if (chalkMarkTriggered) {
    dmg *= 1.1;
  }

  // Field Trinket: Tithe-Scale Coin (+20% damage vs a Marked or Snared target)
  const titheScaleCoinTriggered =
    attacker.trinketId === "tithe-scale-coin" &&
    (unitHasStatus(defender, "marked") || unitHasStatus(defender, "snared"));
  if (titheScaleCoinTriggered) {
    dmg *= 1.2;
  }

  // Book 3 Unnamed Echo Borrowed Name: +20% damage against debuffed/DoT targets
  const borrowedNameTriggered =
    attacker.family === "unnamed_echo" && defenderHasDebuffOrDot;
  if (borrowedNameTriggered) {
    dmg *= 1.2;
  }

  // Field Trinket: Poacher's Twine (+20% damage vs a target at or below 50% HP)
  const poachersTwineTriggered =
    attacker.trinketId === "poachers-twine" && defender.hp <= defender.maxHp * 0.5;
  if (poachersTwineTriggered) {
    dmg *= 1.2;
  }

  // Book 5 Chalk-Echo Smudge: +15% damage against debuffed/DoT targets
  if (attacker.family === "chalk_echo" && defenderHasDebuffOrDot) {
    dmg *= 1.15;
  }

  // Book 5 Assessor-Clerk Lead-Stamped: -15% damage from an attacker carrying a debuff or DoT
  const attackerHasDebuffOrDot = attacker.statuses.some((s) => {
    const kind = pack.core.statuses[s.id]?.kind;
    return kind === "debuff" || kind === "dot";
  });
  if (defender.family === "assessor_clerk" && attackerHasDebuffOrDot) {
    dmg *= 0.85;
  }

  // Book 5 Ledger-Construct Iron-Bound: -15% direct ability damage (DoT ticks don't come through here)
  if (defender.family === "ledger_construct") {
    dmg *= 0.85;
  }

  // Book 5 Field Trinket: Collector's Ink-Seal (+15% damage vs Assessor-Clerk, Ledger-Construct or Chalk-Echo)
  if (
    attacker.trinketId === "collectors-ink-seal" &&
    (defender.family === "assessor_clerk" ||
      defender.family === "ledger_construct" ||
      defender.family === "chalk_echo")
  ) {
    dmg *= 1.15;
  }

  // Book 3 Field Trinket: Solstice Bell-Charm (+15% damage vs Glass-Frozen, Court-Clockwork, or Unnamed Echo)
  const solsticeBellCharmTriggered =
    attacker.trinketId === "solstice-bell-charm" &&
    (defender.family === "glass_frozen" ||
      defender.family === "court_clockwork" ||
      defender.family === "unnamed_echo");
  if (solsticeBellCharmTriggered) {
    dmg *= 1.15;
  }

  // Book 4 Field Trinkets
  if (attacker.trinketId === "wardens-sounding-line" && (unitHasStatus(defender, "rooted") || unitHasStatus(defender, "stunned"))) {
    dmg *= 1.15;
  }
  if (attacker.trinketId === "assayers-plumb" && defender.statuses.some((s) => pack.core.statuses[s.id]?.kind === "buff")) {
    dmg *= 1.2;
  }
  if (attacker.trinketId === "admiralty-pass-token" && defender.isBoss) {
    dmg *= 1.15;
  }

  return {
    rawAmount: dmg,
    effectiveness,
    typeMult,
    beastEnrageTriggered,
    dragonkinExecTriggered,
    woundSpringTriggered,
    chimeWoundTriggered,
    brittleShellAttackTriggered,
    borrowedNameTriggered,
    markedBonusTriggered,
    dragonsSignTriggered,
    archiveLensTriggered,
    sluiceClapperTriggered,
    wyrmScaleTriggered,
    chalkMarkTriggered,
    titheScaleCoinTriggered,
    poachersTwineTriggered,
    solsticeBellCharmTriggered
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

  // Book 3 Glass-Frozen Brittle-Shell (intact): -15% incoming attack damage at or above 50% HP
  const brittleShellDefenseTriggered =
    sourceKind === "ability" &&
    defender.family === "glass_frozen" &&
    defender.hp >= defender.maxHp * 0.5;
  if (brittleShellDefenseTriggered) {
    dmg *= 0.85;
  }

  // Field Trinket: Urn-Keeper's Band (-20% incoming attack damage at or below 50% max HP)
  const urnBandTriggered =
    sourceKind === "ability" &&
    defender.trinketId === "urn-keepers-band" &&
    defender.hp * 2 <= defender.maxHp;
  if (urnBandTriggered) {
    dmg *= 0.8;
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
    aquaticPurityTriggered,
    urnBandTriggered,
    brittleShellDefenseTriggered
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
