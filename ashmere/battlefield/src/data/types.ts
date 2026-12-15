/**
 * Ashmere 2.5D Pet Battle Combat Module — Data Pack Types
 *
 * Mirrors the schema validated by `battlefield/scripts/validate-data.mjs`
 * for `assets/data/core.json` and `assets/data/<bookId>.json`.
 */

export const CANONICAL_FAMILY_IDS = [
  "humanoid",
  "mechanical",
  "undead",
  "magic",
  "aquatic",
  "elemental",
  "beast",
  "critter",
  "flying",
  "dragonkin",
  "brass_automaton",
  "harvest_born",
  "hollowed_year",
  "court_clockwork",
  "glass_frozen",
  "unnamed_echo"
] as const;

export type FamilyId = (typeof CANONICAL_FAMILY_IDS)[number];

export const CANONICAL_FAMILY_NAMES: Readonly<Record<FamilyId, string>> = {
  humanoid: "Humanoid",
  mechanical: "Mechanical",
  undead: "Undead",
  magic: "Magic",
  aquatic: "Aquatic",
  elemental: "Elemental",
  beast: "Beast",
  critter: "Critter",
  flying: "Flying",
  dragonkin: "Dragonkin",
  brass_automaton: "Brass Automaton",
  harvest_born: "Harvest-Born",
  hollowed_year: "Hollowed Year",
  court_clockwork: "Court-Clockwork",
  glass_frozen: "Glass-Frozen",
  unnamed_echo: "Unnamed Echo"
};

export type AbilityStyle = "melee" | "spell" | "buff";
export type StatusKind = "buff" | "debuff" | "dot" | "hot";
export type AiProfile = "wild" | "tactical" | "scripted";
export type EffectTarget = "self" | "enemy";

export interface WeatherEndOfRoundDamage {
  family: FamilyId;
  base: number;
}

export interface WeatherDef {
  id: string;
  name: string;
  duration: number;
  description: string;
  accuracyMod?: number;
  healingMod?: number;
  flatDamageReduction?: boolean;
  endOfRoundDamage?: WeatherEndOfRoundDamage;
  countsAsStatus?: string;
  shortenHostileDotsBy?: number;
  familyDamageBonus?: Partial<Record<FamilyId, number>>;
  preventStunAndRoot?: boolean;
}

export interface StatusDef {
  id: string;
  name: string;
  kind: StatusKind;
  description: string;
  preventsAbilities?: boolean;
  immuneToStun?: boolean;
  damageTakenMult?: number;
  avoidsAllAttacks?: boolean;
  immortal?: boolean;
  /** Added to the holder's own hit chance, e.g. -0.15 for Blinded. */
  accuracyMod?: number;
  /** Subtracted from the hit chance of attacks against the holder, e.g. 0.3 for Husk-Veiled. */
  evasionMod?: number;
  /** Multiplies the holder's Speed for turn order, e.g. 1.25 for Quickened. */
  speedMult?: number;
  /** Multiplies the damage the holder deals, e.g. 0.8 for Cowed. */
  damageDealtMult?: number;
}

export type AbilityEffect =
  | { kind: "damage"; base: number }
  | { kind: "heal"; base: number; healPct?: number }
  | { kind: "multiHit"; base: number; minHits: number; maxHits: number }
  | { kind: "dot"; base: number; duration: number; statusId: string }
  | { kind: "hot"; base: number; duration: number; statusId: string; healPct?: number }
  | { kind: "deflect" }
  | { kind: "setWeather"; weatherId: string; duration: number }
  | {
      kind: "applyStatus";
      statusId: string;
      target: EffectTarget;
      duration: number;
      /** When target is "enemy": apply to every living unit on the opponent's team, not just the active one. */
      hitsAllEnemies?: boolean;
      /** When target is "self": apply to every living unit on the caster's team, not just the caster. */
      hitsAllAllies?: boolean;
    }
  | { kind: "extendStatus"; statusId: string; target: EffectTarget; by: number }
  /** Strips up to `count` buffs from the enemy target. */
  | { kind: "dispel"; count: number }
  | { kind: "ramp"; base: number; stepBase: number; maxStacks: number }
  | { kind: "delayedHit"; base: number; delayRounds: number }
  | { kind: "cleanse"; count: number }
  | {
      kind: "conditionalBonus";
      base: number;
      bonusBase: number;
      requires: {
        weather?: string;
        targetStatus?: string;
        /** Caster's HP must be strictly below this percent of max (e.g. 50 = Wound-Spring range). */
        selfHpBelowPct?: number;
        /** Target must hold at least one buff (Knight's Ward, Braced, Husk-Veiled, ...). */
        targetHasBuff?: boolean;
        /** Target's effective Speed must be strictly lower than the caster's. */
        targetSlower?: boolean;
      };
    };

export interface AbilityDef {
  id: string;
  name: string;
  family: FamilyId;
  style: AbilityStyle;
  priority: number;
  accuracy: number;
  cooldown: number;
  targetAlly?: boolean;
  isBossOnly?: boolean;
  /** Ignores every accuracy and evasion modifier (weather, Blinded, Husk-Veiled, etc.). */
  ignoresAccuracyMods?: boolean;
  effects: AbilityEffect[];
  description: string;
}

export interface CoreData {
  schemaVersion: 1;
  weathers: Record<string, WeatherDef>;
  statuses: Record<string, StatusDef>;
  abilities: Record<string, AbilityDef>;
}

export interface BaseStats {
  hp: number;
  power: number;
  speed: number;
}

export interface ArenaDef {
  id: string;
  name: string;
  backdrop: string;
  /** Optional translucent foreground parallax framing layer (e.g. frosted arches/braziers). */
  foregroundLayer?: string;
  /** Optional backdrop overrides keyed by boss phaseId (e.g. "cracked_glaze"). */
  phaseBackdrops?: Record<string, string>;
  /** Optional backdrop overrides keyed by weatherId (e.g. "glass_sleet"). */
  weatherBackdrops?: Record<string, string>;
}

export interface AbilityPoolEntry {
  id: string;
  unlockLevel: number;
}

export interface TrinketDef {
  id: string;
  name: string;
  shortEffect: string;
  description: string;
}

export interface SpriteSheetDef {
  url: string;
  cols: number;
  rows: number;
  frames: number;
  fps?: number;
  scaleMult?: number;
}

export interface UnitDef {
  id: string;
  name: string;
  family: FamilyId;
  baseStats: BaseStats;
  hpMultiplier?: number;
  abilities: [string, string, string];
  abilityPool?: AbilityPoolEntry[];
  isBoss?: boolean;
  /** Cannot take direct or DoT damage (0 dmg); still staggerable/stunnable. */
  invulnerable?: boolean;
  /** Objective target (e.g. Collection-Line): breaking `objectiveCount` wins immediately. */
  isObjectiveTarget?: boolean;
  sprite?: string;
  /** Optional crisp action pose shown during melee strike lunge. */
  attackSprite?: string;
  /** Optional crisp action pose shown during spell cast / ward lift. */
  castSprite?: string;
  /** Optional transparent spritesheet animation played on attack. */
  attackSheet?: SpriteSheetDef;
  scale?: number;
}

export interface ScriptCondition {
  turn?: number;
  turnMod?: number;
  remainder?: number;
  hpBelowPct?: number;
  once?: boolean;
  weather?: string;
  weatherNot?: string;
}

export type ScriptAction =
  | { type: "ABILITY"; abilityId: string }
  | { type: "TELEGRAPH"; abilityId: string; label?: string }
  | { type: "SWAP"; targetIndex?: number }
  | { type: "PASS" };

export interface ScriptRule {
  when: ScriptCondition;
  action: ScriptAction;
}

export interface BossPhaseDef {
  id: string;
  hpBelowPct: number;
  banner: string;
  purgeDebuffs?: boolean;
  ensureWeather?: string;
  /** Optional arena phase backdrop key or image URL to crossfade into on phase change. */
  backdrop?: string;
  /** Optional boss Phase-2 standee sprite URL to swap into on phase change. */
  sprite?: string;
  script?: ScriptRule[];
}

export interface EncounterEnemyDef {
  unitId: string;
  level: number;
  rank: number;
  invulnerable?: boolean;
  isObjectiveTarget?: boolean;
  aiProfile?: AiProfile;
  script?: ScriptRule[];
  phases?: BossPhaseDef[];
}

export interface EncounterDef {
  id: string;
  title: string;
  arenaId: string;
  aiProfile: AiProfile;
  xpReward: number;
  isBoss?: boolean;
  bossDamageReduction?: number;
  /**
   * Bearing / Stance duel (Book 2's Trial of Two Knights): the boss's HP pool is shown as
   * "Bearing", it yields instead of falling, and defeat offers no Retry (fails forward).
   */
  bearingDuel?: boolean;
  /** Objective-based win count (e.g. 3 Collection-Lines in Book 2 Act IV finale). */
  objectiveCount?: number;
  /** Optional HUD label for the objective counter (default: "Lines broken"). */
  objectiveLabel?: string;
  enemies: EncounterEnemyDef[];
}

export interface BookData {
  schemaVersion: 1;
  bookId: string;
  title: string;
  levelCap?: number;
  weatherDisplayNames?: Record<string, string>;
  familyDisplayNames?: Partial<Record<FamilyId, string>>;
  trinkets?: Record<string, TrinketDef>;
  arenas: Record<string, ArenaDef>;
  units: Record<string, UnitDef>;
  encounters: Record<string, EncounterDef>;
}

export interface ContentPack {
  readonly core: CoreData;
  readonly book: BookData;
  getUnit(unitId: string): UnitDef;
  getAbility(abilityId: string): AbilityDef;
  getStatus(statusId: string): StatusDef;
  getWeather(weatherId: string): WeatherDef;
  getArena(arenaId: string): ArenaDef;
  getEncounter(encounterId: string): EncounterDef;
  getTrinket(trinketId: string): TrinketDef | undefined;
  getLevelCap(): number;
  getWeatherDisplayName(weatherId: string): string;
  getFamilyDisplayName(family: FamilyId): string;
}
