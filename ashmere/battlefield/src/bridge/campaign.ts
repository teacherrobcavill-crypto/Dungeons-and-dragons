/**
 * Ashmere 2.5D Pet Battle Combat Module — Campaign Persistence & Code Import/Export (Milestone 6).
 *
 * Manages:
 * - Default starter Ashmere compendium (5 companions including The Surveyor)
 * - Normal / Hard Mode HP write-back & 0-standing 1 HP auto-rally anti-soft-lock
 * - Rest Compendium (full HP restore)
 * - Versioned, schema-validated Copy/Paste Campaign Code export & import
 */

import { CANONICAL_FAMILY_NAMES, type BaseStats, type ContentPack, type FamilyId } from "../data/types.js";
import {
  clampLevel,
  computeUnitStats,
  getMasteryRankMultiplier,
  getMasteryRankTier,
  MAX_LEVEL,
  MIN_LEVEL,
  xpToNextLevel,
  type MasteryRankTier,
  type XpAwardResult
} from "../engine/stats.js";
import type { BattleState, PlayerSquadMemberInput } from "../engine/types.js";
import type { CompendiumRosterEntry } from "../hud/types.js";
import type { CameraMode } from "../stage/types.js";
import {
  CAMPAIGN_SCHEMA_VERSION,
  type CampaignRosterRow,
  type CampaignState,
  type CampaignUnitRecord,
  type RecruitCompanionOptions
} from "./types.js";

export const CAMPAIGN_CODE_PREFIX = "ASHMERE1:";
export const STORY_STARTER_ID = "ashmere:surveyor";

export const STARTER_COMPANION_IDS: readonly string[] = [
  "ashmere:surveyor",
  "ashmere:lantern-jack",
  "ashmere:ash-wisp",
  "ashmere:brine-hound",
  "ashmere:sluice-crow"
];

interface FallbackUnitSpec {
  name: string;
  family: FamilyId;
  baseStats: BaseStats;
  hpMultiplier: number;
}

const STARTER_COMPANION_SPECS: Readonly<Record<string, FallbackUnitSpec>> = {
  "ashmere:surveyor": {
    name: "The Surveyor",
    family: "humanoid",
    baseStats: { hp: 8, power: 8, speed: 8 },
    hpMultiplier: 2.0
  },
  "ashmere:lantern-jack": {
    name: "Lantern-Jack",
    family: "mechanical",
    baseStats: { hp: 9, power: 9, speed: 6 },
    hpMultiplier: 1.0
  },
  "ashmere:ash-wisp": {
    name: "Ash-Wisp",
    family: "magic",
    baseStats: { hp: 7, power: 9, speed: 8 },
    hpMultiplier: 1.0
  },
  "ashmere:brine-hound": {
    name: "Brine-Hound",
    family: "aquatic",
    baseStats: { hp: 9, power: 8, speed: 7 },
    hpMultiplier: 1.0
  },
  "ashmere:sluice-crow": {
    name: "Sluice-Crow",
    family: "flying",
    baseStats: { hp: 6, power: 8, speed: 10 },
    hpMultiplier: 1.0
  }
};

function resolveUnitSpec(unitId: string, pack?: ContentPack): FallbackUnitSpec {
  if (pack && pack.book.units[unitId]) {
    const def = pack.getUnit(unitId);
    return {
      name: def.name,
      family: def.family,
      baseStats: def.baseStats,
      hpMultiplier: def.hpMultiplier ?? 1.0
    };
  }
  return (
    STARTER_COMPANION_SPECS[unitId] ?? {
      name: unitId,
      family: "humanoid",
      baseStats: { hp: 8, power: 8, speed: 8 },
      hpMultiplier: 1.0
    }
  );
}

function buildCampaignFromIds(
  unitIds: readonly string[],
  pack?: ContentPack,
  bookId = "ashmere"
): CampaignState {
  const compendium: CampaignUnitRecord[] = unitIds.map((unitId) => {
    const record: CampaignUnitRecord = {
      unitId,
      level: 1,
      xp: 0,
      hp: 0,
      rank: 1.0
    };
    record.hp = getCompendiumUnitMaxHp(record, pack);
    return record;
  });

  return {
    schemaVersion: CAMPAIGN_SCHEMA_VERSION,
    bookId,
    hardMode: false,
    cameraMode: "gentle_pan",
    lastSquadIds: unitIds.slice(0, 3),
    unlockedTrinkets: [],
    compendium
  };
}

export function createDefaultCampaign(pack?: ContentPack, bookId = "ashmere"): CampaignState {
  return buildCampaignFromIds(STARTER_COMPANION_IDS, pack, bookId);
}

export function createStoryCampaign(pack?: ContentPack, bookId = "ashmere"): CampaignState {
  return buildCampaignFromIds([STORY_STARTER_ID], pack, bookId);
}

export const BOOK2_FRESH_START_LEVEL = 7;
export const BOOK2_STARTER_IDS: readonly string[] = [STORY_STARTER_ID, "ashmere:wyrmling"];
export const BOOK2_STARTER_TRINKET_ID = "tallymans-chalk-mark";

/**
 * "Begin at Book II" fresh start: the Surveyor plus only the wyrmling, both at Lv 7,
 * with the Tallyman's Chalk-Mark unlocked and equipped on the Surveyor.
 */
export function createBook2FreshStartCampaign(pack?: ContentPack): CampaignState {
  const campaign = buildCampaignFromIds(BOOK2_STARTER_IDS, pack, "book2");
  for (const unit of campaign.compendium) {
    unit.level = BOOK2_FRESH_START_LEVEL;
    unit.hp = getCompendiumUnitMaxHp(unit, pack);
  }
  unlockTrinket(campaign, BOOK2_STARTER_TRINKET_ID);
  equipTrinket(campaign, STORY_STARTER_ID, BOOK2_STARTER_TRINKET_ID);
  return campaign;
}

export const BOOK3_FRESH_START_LEVEL = 13;
export const BOOK3_STARTER_IDS: readonly string[] = [
  STORY_STARTER_ID,
  "ashmere:nessa-kestrel",
  "ashmere:wyrmling",
  "book2:wren-ashby",
  "book2:gilt-hare"
];
export const BOOK3_STARTER_TRINKET_ID = "solstice-bell-charm";

/**
 * "Begin at Book III" fresh start (book3-bible §12):
 * Lv 13 Surveyor, Nessa, Wren (benched in Margin via lastSquadIds), wyrmling, and gilt-hare,
 * with Tallyman's Chalk-Mark and Solstice Bell-Charm unlocked.
 */
export function createBook3FreshStartCampaign(pack?: ContentPack): CampaignState {
  const campaign = buildCampaignFromIds(BOOK3_STARTER_IDS, pack, "book3");
  for (const unit of campaign.compendium) {
    unit.level = BOOK3_FRESH_START_LEVEL;
    unit.hp = getCompendiumUnitMaxHp(unit, pack);
  }
  // Keep Wren benched in the Margin by default so her Act II Margin step-out is immediately testable.
  campaign.lastSquadIds = [STORY_STARTER_ID, "ashmere:nessa-kestrel", "ashmere:wyrmling"];
  unlockTrinket(campaign, BOOK2_STARTER_TRINKET_ID);
  unlockTrinket(campaign, BOOK3_STARTER_TRINKET_ID);
  equipTrinket(campaign, STORY_STARTER_ID, BOOK2_STARTER_TRINKET_ID);
  equipTrinket(campaign, "ashmere:nessa-kestrel", BOOK3_STARTER_TRINKET_ID);
  return campaign;
}

export const BOOK4_FRESH_START_LEVEL = 19;
export const BOOK4_STARTER_IDS: readonly string[] = [
  STORY_STARTER_ID,
  "ashmere:nessa-kestrel",
  "ashmere:wyrmling",
  "book2:wren-ashby",
  "book3:seren-frostbell",
  "book2:gilt-hare",
  "book3:clockwork-songbird"
];
export const BOOK4_STARTER_TRINKET_ID = "wardens-sounding-line";

/**
 * "Begin at Book IV" fresh start (book4 Act I spec, Part 2):
 * Lv 19 Surveyor, Nessa, wyrmling active; Wren and Seren benched in the Margin;
 * gilt-hare and clockwork songbird in the compendium. Chalk-Mark, Bell-Charm and
 * the Warden's Sounding-Line unlocked.
 */
export function createBook4FreshStartCampaign(pack?: ContentPack): CampaignState {
  const campaign = buildCampaignFromIds(BOOK4_STARTER_IDS, pack, "book4");
  for (const unit of campaign.compendium) {
    unit.level = BOOK4_FRESH_START_LEVEL;
    unit.hp = getCompendiumUnitMaxHp(unit, pack);
  }
  campaign.lastSquadIds = [STORY_STARTER_ID, "ashmere:nessa-kestrel", "ashmere:wyrmling"];
  unlockTrinket(campaign, BOOK2_STARTER_TRINKET_ID);
  unlockTrinket(campaign, BOOK3_STARTER_TRINKET_ID);
  unlockTrinket(campaign, BOOK4_STARTER_TRINKET_ID);
  equipTrinket(campaign, STORY_STARTER_ID, BOOK4_STARTER_TRINKET_ID);
  equipTrinket(campaign, "ashmere:nessa-kestrel", BOOK2_STARTER_TRINKET_ID);
  return campaign;
}

export const BOOK5_FRESH_START_LEVEL = 25;
export const BOOK5_STARTER_IDS: readonly string[] = [
  STORY_STARTER_ID,
  "ashmere:nessa-kestrel",
  "ashmere:wyrmling",
  "book2:wren-ashby",
  "book3:seren-frostbell",
  "book4:pell-halyard",
  "book2:gilt-hare",
  "book3:clockwork-songbird",
  "book4:brass-gull"
];
export const BOOK5_STARTER_TRINKET_ID = "collectors-ink-seal";

/**
 * "Begin at Book V" fresh start (docs/book5/build-spec.md): Lv 25 Surveyor, all four
 * Witnesses and four signature pets; Surveyor + Nessa + wyrmling active. Chalk-Mark and
 * the Collector's Ink-Seal unlocked.
 */
export function createBook5FreshStartCampaign(pack?: ContentPack): CampaignState {
  const campaign = buildCampaignFromIds(BOOK5_STARTER_IDS, pack, "book5");
  for (const unit of campaign.compendium) {
    unit.level = BOOK5_FRESH_START_LEVEL;
    unit.hp = getCompendiumUnitMaxHp(unit, pack);
  }
  campaign.lastSquadIds = [STORY_STARTER_ID, "ashmere:nessa-kestrel", "ashmere:wyrmling"];
  unlockTrinket(campaign, BOOK2_STARTER_TRINKET_ID);
  unlockTrinket(campaign, BOOK5_STARTER_TRINKET_ID);
  equipTrinket(campaign, STORY_STARTER_ID, BOOK5_STARTER_TRINKET_ID);
  equipTrinket(campaign, "ashmere:nessa-kestrel", BOOK2_STARTER_TRINKET_ID);
  return campaign;
}

/**
 * Transitions an existing Book 2 carry-over campaign cleanly into Book 3:
 * preserves carried-over companions and trinkets, sets bookId to "book3",
 * ensures Nessa and Wren are present (at least Lv 13), and unlocks Solstice Bell-Charm.
 */
export function prepareBook3CarryOverCampaign(
  campaign: CampaignState,
  pack?: ContentPack
): CampaignState {
  campaign.bookId = "book3";
  if (!Array.isArray(campaign.compendium)) {
    campaign.compendium = [];
  }
  const required = [STORY_STARTER_ID, "ashmere:nessa-kestrel", "book2:wren-ashby"];
  for (const unitId of required) {
    if (!campaign.compendium.some((u) => u.unitId === unitId)) {
      recruitCompanion(campaign, unitId, pack, { minLevel: BOOK3_FRESH_START_LEVEL });
    }
  }
  for (const unit of campaign.compendium) {
    if (unit.level < BOOK3_FRESH_START_LEVEL) {
      unit.level = BOOK3_FRESH_START_LEVEL;
    }
    unit.hp = getCompendiumUnitMaxHp(unit, pack);
  }
  unlockTrinket(campaign, BOOK3_STARTER_TRINKET_ID);
  return campaign;
}

export function ensureCampaign(
  raw: unknown,
  pack?: ContentPack,
  bookId = "ashmere"
): CampaignState {
  if (!raw || typeof raw !== "object") {
    return createDefaultCampaign(pack, bookId);
  }
  const obj = raw as Partial<CampaignState>;
  if (!Array.isArray(obj.compendium) || obj.compendium.length === 0) {
    const fresh = createDefaultCampaign(pack, typeof obj.bookId === "string" ? obj.bookId : bookId);
    if (typeof obj.hardMode === "boolean") fresh.hardMode = obj.hardMode;
    if (obj.cameraMode === "gentle_pan" || obj.cameraMode === "static") {
      fresh.cameraMode = obj.cameraMode;
    }
    return fresh;
  }

  // Normalize fields in place so SugarCube references stay intact
  obj.schemaVersion = CAMPAIGN_SCHEMA_VERSION;
  obj.bookId = typeof obj.bookId === "string" && obj.bookId.length > 0 ? obj.bookId : bookId;
  obj.hardMode = Boolean(obj.hardMode);
  obj.cameraMode = obj.cameraMode === "static" ? "static" : "gentle_pan";
  obj.lastSquadIds = Array.isArray(obj.lastSquadIds)
    ? obj.lastSquadIds.filter((id): id is string => typeof id === "string")
    : obj.compendium.slice(0, 3).map((u) => u.unitId);
  obj.unlockedTrinkets = Array.isArray(obj.unlockedTrinkets)
    ? obj.unlockedTrinkets.filter((id): id is string => typeof id === "string")
    : [];

  return obj as CampaignState;
}

/**
 * Computes the effective max HP for a compendium record using the loaded ContentPack
 * or canonical fallback starter specs when the pack isn't loaded yet.
 */
export function getCompendiumUnitMaxHp(record: CampaignUnitRecord, pack?: ContentPack): number {
  const spec = resolveUnitSpec(record.unitId, pack);
  const level = clampLevel(record.level);
  const rank = Math.max(record.rank ?? 1.0, getMasteryRankMultiplier(level));
  return computeUnitStats(spec.baseStats, level, rank, spec.hpMultiplier).maxHp;
}

/**
 * Restores every companion in the campaign compendium to full HP.
 */
export function restCompendium(campaign: CampaignState, pack?: ContentPack): void {
  if (!campaign || !Array.isArray(campaign.compendium)) return;
  for (const unit of campaign.compendium) {
    unit.hp = getCompendiumUnitMaxHp(unit, pack);
  }
}

/**
 * Computes the median level of the current compendium (rounded down).
 */
export function getCompendiumMedianLevel(campaign: CampaignState): number {
  if (!campaign || !Array.isArray(campaign.compendium) || campaign.compendium.length === 0) {
    return 1;
  }
  const sorted = campaign.compendium.map((u) => Math.max(1, Math.floor(u.level || 1))).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) {
    return sorted[mid]!;
  }
  return Math.floor((sorted[mid - 1]! + sorted[mid]!) / 2);
}

/**
 * Idempotently recruits a companion into `campaign.compendium`.
 * Supports optional `scaleToMedian` (`Math.max(minLevel, medianLevel - 1)`) for Act II+ recruits.
 * Returns true if newly added, false if already recruited.
 */
export function recruitCompanion(
  campaign: CampaignState,
  unitId: string,
  pack?: ContentPack,
  options?: RecruitCompanionOptions
): boolean {
  if (!campaign || !unitId) return false;
  if (!Array.isArray(campaign.compendium)) {
    campaign.compendium = [];
  }
  if (campaign.compendium.some((u) => u.unitId === unitId)) {
    return false;
  }

  const levelCap = pack?.getLevelCap() ?? MAX_LEVEL;
  const minLevel = options?.minLevel ?? 1;
  const computedLevel = options?.scaleToMedian
    ? Math.max(minLevel, getCompendiumMedianLevel(campaign) - 1)
    : minLevel;
  const joinLevel = clampLevel(computedLevel, levelCap);

  const record: CampaignUnitRecord = {
    unitId,
    level: joinLevel,
    xp: 0,
    hp: 0,
    rank: 1.0
  };
  record.hp = getCompendiumUnitMaxHp(record, pack);
  campaign.compendium.push(record);

  if (!Array.isArray(campaign.lastSquadIds)) {
    campaign.lastSquadIds = [];
  }
  if (campaign.lastSquadIds.length < 3 && !campaign.lastSquadIds.includes(unitId)) {
    campaign.lastSquadIds.push(unitId);
  }
  return true;
}

/**
 * Returns all unlocked ability IDs for a unit at `level`.
 */
export function getUnlockedAbilities(
  unitId: string,
  level: number,
  pack: ContentPack
): string[] {
  const def = pack.book.units[unitId];
  if (!def) return [];
  if (!def.abilityPool || def.abilityPool.length === 0) {
    return [...def.abilities];
  }
  return def.abilityPool.filter((e) => e.unlockLevel <= level).map((e) => e.id);
}

/**
 * Returns a valid 3-move active loadout for a compendium record.
 */
export function getEffectiveLoadout(
  record: CampaignUnitRecord,
  pack: ContentPack
): [string, string, string] {
  const def = pack.getUnit(record.unitId);
  const unlocked = new Set(getUnlockedAbilities(record.unitId, record.level, pack));
  if (
    record.loadout &&
    record.loadout.length === 3 &&
    record.loadout.every((id) => unlocked.has(id)) &&
    new Set(record.loadout).size === 3
  ) {
    return [record.loadout[0], record.loadout[1], record.loadout[2]];
  }
  return [...def.abilities] as [string, string, string];
}

/**
 * Pure 3-move rotation: replaces the oldest equipped slot when `abilityId` is not yet equipped.
 * Returns null if `abilityId` is already equipped.
 */
export function rotateLoadoutTuple(
  current: readonly [string, string, string],
  abilityId: string
): [string, string, string] | null {
  if (current.includes(abilityId)) return null;
  return [current[1], current[2], abilityId];
}

/**
 * Persists a 3-move loadout for a companion in `campaign.compendium`.
 */
export function setUnitLoadout(
  campaign: CampaignState,
  unitId: string,
  loadout: [string, string, string],
  pack: ContentPack
): boolean {
  const rec = campaign.compendium.find((u) => u.unitId === unitId);
  if (!rec) return false;
  const unlocked = new Set(getUnlockedAbilities(unitId, rec.level, pack));
  if (loadout.length !== 3 || new Set(loadout).size !== 3 || !loadout.every((id) => unlocked.has(id))) {
    return false;
  }
  rec.loadout = [loadout[0], loadout[1], loadout[2]];
  return true;
}

/**
 * Rotates an unlocked ability into a companion's active 3-move loadout.
 */
export function rotateUnitLoadout(
  campaign: CampaignState,
  unitId: string,
  abilityId: string,
  pack: ContentPack
): boolean {
  const rec = campaign.compendium.find((u) => u.unitId === unitId);
  if (!rec) return false;
  const next = rotateLoadoutTuple(getEffectiveLoadout(rec, pack), abilityId);
  if (!next) return false;
  return setUnitLoadout(campaign, unitId, next, pack);
}

/**
 * Idempotently unlocks a Field Trinket in `campaign.unlockedTrinkets`.
 */
export function unlockTrinket(campaign: CampaignState, trinketId: string): boolean {
  if (!campaign || !trinketId) return false;
  if (!Array.isArray(campaign.unlockedTrinkets)) {
    campaign.unlockedTrinkets = [];
  }
  if (campaign.unlockedTrinkets.includes(trinketId)) return false;
  campaign.unlockedTrinkets.push(trinketId);
  return true;
}

/**
 * Equips a unique Field Trinket on `unitId` (or unequips if `trinketId` is null).
 * If another companion currently wears `trinketId`, transfers it in 1 tap and returns `movedFromUnitId`.
 */
export function equipTrinket(
  campaign: CampaignState,
  unitId: string,
  trinketId: string | null
): { movedFromUnitId?: string } {
  const target = campaign.compendium.find((u) => u.unitId === unitId);
  if (!target) return {};
  if (!trinketId) {
    target.trinketId = null;
    return {};
  }
  let movedFromUnitId: string | undefined;
  for (const unit of campaign.compendium) {
    if (unit.unitId !== unitId && unit.trinketId === trinketId) {
      unit.trinketId = null;
      movedFromUnitId = unit.unitId;
    }
  }
  target.trinketId = trinketId;
  return { movedFromUnitId };
}

/**
 * Returns the number of Downed (0 HP) companions when Hard Mode is enabled; 0 otherwise.
 */
export function getDownedCount(campaign?: CampaignState | null): number {
  if (!campaign || !campaign.hardMode || !Array.isArray(campaign.compendium)) {
    return 0;
  }
  let count = 0;
  for (const unit of campaign.compendium) {
    if (Math.floor(unit.hp || 0) <= 0) {
      count += 1;
    }
  }
  return count;
}

interface ProjectedCompendiumUnit {
  unitId: string;
  name: string;
  family: FamilyId;
  familyDisplayName: string;
  level: number;
  xp: number;
  xpNext: number;
  maxHp: number;
  hp: number;
  power: number;
  speed: number;
  rank: number;
  /** Mastery Rank tier (0 = none, 1–4 = Rank I–IV at Lv 7–10) */
  masteryRank: MasteryRankTier;
  downed: boolean;
  sprite?: string;
  loadout?: [string, string, string];
  unlockedAbilities?: string[];
  trinketId: string | null;
}

/**
 * Single canonical projection of a `CampaignUnitRecord` into stats, clamped HP,
 * Ability Loadout, and Field Trinket. Used by SugarCube Sheet rows, Team Select
 * roster entries, and battle squad inputs.
 */
function projectCompendiumUnit(
  record: CampaignUnitRecord,
  hardMode: boolean,
  pack?: ContentPack
): ProjectedCompendiumUnit {
  const hasPackUnit = Boolean(pack && pack.book.units[record.unitId]);
  const def = hasPackUnit && pack ? pack.getUnit(record.unitId) : null;
  const spec = def ?? resolveUnitSpec(record.unitId, pack);
  const levelCap = pack?.getLevelCap() ?? MAX_LEVEL;
  const level = clampLevel(record.level, levelCap);
  const rank = Math.max(record.rank ?? 1.0, getMasteryRankMultiplier(level));
  const stats = computeUnitStats(spec.baseStats, level, rank, spec.hpMultiplier ?? 1.0);
  const hp = hardMode
    ? Math.max(0, Math.min(stats.maxHp, Math.floor(record.hp)))
    : stats.maxHp;

  return {
    unitId: def ? def.id : record.unitId,
    name: spec.name,
    family: spec.family,
    familyDisplayName: pack ? pack.getFamilyDisplayName(spec.family) : CANONICAL_FAMILY_NAMES[spec.family],
    level,
    xp: Math.max(0, Math.floor(record.xp || 0)),
    xpNext: xpToNextLevel(level, levelCap),
    maxHp: stats.maxHp,
    hp,
    power: stats.power,
    speed: stats.speed,
    rank,
    masteryRank: getMasteryRankTier(level),
    downed: Boolean(hardMode && hp <= 0),
    sprite: def?.sprite,
    loadout: hasPackUnit && pack ? getEffectiveLoadout(record, pack) : record.loadout,
    unlockedAbilities: hasPackUnit && pack ? getUnlockedAbilities(record.unitId, level, pack) : undefined,
    trinketId: record.trinketId ?? null
  };
}

/**
 * Formats `campaign.compendium` into display-ready roster rows for SugarCube launchers.
 */
export function getCampaignRosterRows(
  campaign: CampaignState,
  pack?: ContentPack
): CampaignRosterRow[] {
  if (!campaign || !Array.isArray(campaign.compendium)) return [];
  return campaign.compendium.map((u) => {
    const p = projectCompendiumUnit(u, Boolean(campaign.hardMode), pack);
    return {
      unitId: p.unitId,
      name: p.name,
      family: p.familyDisplayName,
      level: p.level,
      xp: p.xp,
      xpNext: p.xpNext,
      hp: p.hp,
      maxHp: p.maxHp,
      downed: p.downed,
      loadout: p.loadout,
      unlockedAbilities: p.unlockedAbilities,
      trinketId: p.trinketId
    };
  });
}

/**
 * Hard Mode anti-soft-lock: if a player enters a battle in Hard Mode with
 * 0 standing companions (all Downed at 0 HP), automatically rally their
 * `lastSquadIds` (or first 3 companions) at 1 HP.
 *
 * Returns true if an auto-rally occurred.
 */
export function applyHardModeAutoRally(campaign: CampaignState, pack: ContentPack): boolean {
  if (!campaign.hardMode) return false;
  const standingCount = campaign.compendium.filter((u) => {
    if (!pack.book.units[u.unitId]) return false;
    return u.hp > 0;
  }).length;

  if (standingCount > 0) return false;

  const targetIds: string[] = [];
  for (const id of campaign.lastSquadIds) {
    if (
      targetIds.length < 3 &&
      campaign.compendium.some((u) => u.unitId === id) &&
      !targetIds.includes(id)
    ) {
      targetIds.push(id);
    }
  }
  for (const u of campaign.compendium) {
    if (targetIds.length >= 3) break;
    if (!targetIds.includes(u.unitId)) {
      targetIds.push(u.unitId);
    }
  }

  for (const u of campaign.compendium) {
    if (targetIds.includes(u.unitId)) {
      u.hp = 1;
    }
  }

  if (targetIds.length > 0) {
    campaign.lastSquadIds = [...targetIds];
  }

  return targetIds.length > 0;
}

/**
 * Maps `campaign.compendium` into HUD `CompendiumRosterEntry[]` for Team Select.
 * In Normal Mode, all companions display at full HP.
 */
export function buildCompendiumRoster(
  campaign: CampaignState,
  pack: ContentPack
): CompendiumRosterEntry[] {
  const entries: CompendiumRosterEntry[] = [];
  for (const record of campaign.compendium) {
    if (!pack.book.units[record.unitId]) continue;
    const p = projectCompendiumUnit(record, Boolean(campaign.hardMode), pack);
    entries.push({
      unitId: p.unitId,
      name: p.name,
      family: p.family,
      level: p.level,
      xp: p.xp,
      maxHp: p.maxHp,
      hp: p.hp,
      power: p.power,
      speed: p.speed,
      rank: p.rank,
      sprite: p.sprite!,
      loadout: p.loadout!,
      unlockedAbilities: p.unlockedAbilities!,
      trinketId: p.trinketId
    });
  }
  return entries;
}

/**
 * Builds the `PlayerSquadMemberInput[]` passed to `createBattle` for a selected squad.
 */
export function buildPlayerSquadInputs(
  campaign: CampaignState,
  selectedUnitIds: readonly string[],
  pack: ContentPack
): PlayerSquadMemberInput[] {
  const byId = new Map(campaign.compendium.map((u) => [u.unitId, u]));
  const squad: PlayerSquadMemberInput[] = [];

  for (const unitId of selectedUnitIds.slice(0, 3)) {
    const rec = byId.get(unitId);
    if (!rec || !pack.book.units[unitId]) continue;
    const p = projectCompendiumUnit(rec, Boolean(campaign.hardMode), pack);
    squad.push({
      unitId: p.unitId,
      level: p.level,
      xp: p.xp,
      hp: p.hp,
      rank: p.rank,
      loadout: p.loadout!,
      trinketId: p.trinketId
    });
  }

  return squad;
}

/**
 * Writes post-battle progression & HP back to `campaign.compendium`.
 *
 * - Updates `lastSquadIds` to the deployed squad.
 * - On Victory: applies XP & level-ups from `xpResults`.
 * - Normal Mode: restores all deployed units to full maxHp.
 * - Hard Mode: writes back each deployed unit's ending HP (KO'd units stay at 0 HP).
 */
export function applyBattleResultToCampaign(
  campaign: CampaignState,
  state: BattleState,
  xpResults: readonly XpAwardResult[],
  pack: ContentPack
): void {
  const byId = new Map(campaign.compendium.map((u) => [u.unitId, u]));
  const xpById = new Map(xpResults.map((r) => [r.unitId, r]));

  campaign.lastSquadIds = state.player.units.map((u) => u.unitId);

  for (const combatant of state.player.units) {
    const rec = byId.get(combatant.unitId);
    if (!rec) continue;

    if (state.winner === "player") {
      const xpRes = xpById.get(combatant.unitId);
      if (xpRes) {
        rec.level = xpRes.newLevel;
        rec.xp = xpRes.newXp;
      }
    }

    const newMaxHp = getCompendiumUnitMaxHp(rec, pack);
    if (campaign.hardMode) {
      rec.hp = Math.max(0, Math.min(newMaxHp, Math.floor(combatant.hp)));
    } else {
      rec.hp = newMaxHp;
    }
  }
}

// ============================================================================
// Campaign Code Export / Import (UTF-8 Safe Base64URL + Strict Schema Check)
// ============================================================================

function toBase64Url(text: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(text, "utf8")
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, "+").replace(/_/g, "/") +
    "=".repeat((4 - (encoded.length % 4)) % 4);
  if (typeof Buffer !== "undefined") {
    return Buffer.from(padded, "base64").toString("utf8");
  }
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Serializes a CampaignState into a compact, versioned, copy/pasteable string.
 */
export function exportCampaignCode(campaign: CampaignState): string {
  const validated = validateCampaignObject(campaign);
  const json = JSON.stringify(validated);
  return `${CAMPAIGN_CODE_PREFIX}${toBase64Url(json)}`;
}

/**
 * Decodes and strictly validates a Campaign Code before returning a fresh CampaignState.
 * Throws a descriptive Error if the code is malformed or fails schema validation.
 */
export function importCampaignCode(code: string): CampaignState {
  if (typeof code !== "string") {
    throw new Error("Campaign code must be a string.");
  }
  const trimmed = code.trim();
  if (!trimmed.startsWith(CAMPAIGN_CODE_PREFIX)) {
    throw new Error(`Invalid campaign code: expected "${CAMPAIGN_CODE_PREFIX}" prefix.`);
  }

  const payload = trimmed.slice(CAMPAIGN_CODE_PREFIX.length);
  if (!payload) {
    throw new Error("Invalid campaign code: empty payload.");
  }

  let parsed: unknown;
  try {
    const json = fromBase64Url(payload);
    parsed = JSON.parse(json);
  } catch {
    throw new Error("Invalid campaign code: could not decode JSON payload.");
  }

  return validateCampaignObject(parsed);
}

/**
 * Validates and clones a raw object into a canonical CampaignState.
 */
export function validateCampaignObject(raw: unknown): CampaignState {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error("Invalid campaign data: expected an object.");
  }

  const obj = raw as Record<string, unknown>;
  if (obj.schemaVersion !== CAMPAIGN_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported campaign schemaVersion: expected ${CAMPAIGN_SCHEMA_VERSION}, got ${String(obj.schemaVersion)}.`
    );
  }

  if (typeof obj.bookId !== "string" || obj.bookId.trim().length === 0) {
    throw new Error("Invalid campaign data: bookId must be a non-empty string.");
  }

  if (typeof obj.hardMode !== "boolean") {
    throw new Error("Invalid campaign data: hardMode must be a boolean.");
  }

  const cameraMode: CameraMode =
    obj.cameraMode === "static" || obj.cameraMode === "gentle_pan"
      ? obj.cameraMode
      : (() => {
          throw new Error(
            `Invalid campaign data: cameraMode must be "gentle_pan" or "static".`
          );
        })();

  if (!Array.isArray(obj.lastSquadIds) || !obj.lastSquadIds.every((id) => typeof id === "string")) {
    throw new Error("Invalid campaign data: lastSquadIds must be an array of strings.");
  }

  if (!Array.isArray(obj.compendium) || obj.compendium.length === 0) {
    throw new Error("Invalid campaign data: compendium must be a non-empty array.");
  }

  const seenIds = new Set<string>();
  const compendium: CampaignUnitRecord[] = obj.compendium.map((item, idx) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error(`Invalid campaign data: compendium[${idx}] must be an object.`);
    }
    const u = item as Record<string, unknown>;
    if (typeof u.unitId !== "string" || u.unitId.trim().length === 0) {
      throw new Error(`Invalid campaign data: compendium[${idx}].unitId must be a non-empty string.`);
    }
    if (seenIds.has(u.unitId)) {
      throw new Error(`Invalid campaign data: duplicate unitId "${u.unitId}".`);
    }
    seenIds.add(u.unitId);

    if (
      typeof u.level !== "number" ||
      !Number.isInteger(u.level) ||
      u.level < MIN_LEVEL ||
      u.level > MAX_LEVEL
    ) {
      throw new Error(
        `Invalid campaign data: compendium[${idx}].level must be an integer between ${MIN_LEVEL} and ${MAX_LEVEL}.`
      );
    }

    if (typeof u.xp !== "number" || !Number.isFinite(u.xp) || u.xp < 0) {
      throw new Error(`Invalid campaign data: compendium[${idx}].xp must be a non-negative number.`);
    }

    if (typeof u.hp !== "number" || !Number.isFinite(u.hp) || u.hp < 0) {
      throw new Error(`Invalid campaign data: compendium[${idx}].hp must be a non-negative number.`);
    }

    if (u.rank !== undefined && (typeof u.rank !== "number" || !Number.isFinite(u.rank) || u.rank <= 0)) {
      throw new Error(`Invalid campaign data: compendium[${idx}].rank must be a positive number.`);
    }

    const recOut: CampaignUnitRecord = {
      unitId: u.unitId,
      level: u.level,
      xp: Math.floor(u.xp),
      hp: Math.floor(u.hp),
      rank: u.rank ?? 1.0
    };
    if (
      Array.isArray(u.loadout) &&
      u.loadout.length === 3 &&
      u.loadout.every((id) => typeof id === "string")
    ) {
      recOut.loadout = [u.loadout[0], u.loadout[1], u.loadout[2]];
    }
    if (typeof u.trinketId === "string" && u.trinketId.trim().length > 0) {
      recOut.trinketId = u.trinketId.trim();
    } else if (u.trinketId === null) {
      recOut.trinketId = null;
    }
    return recOut;
  });

  const unlockedTrinkets =
    Array.isArray(obj.unlockedTrinkets) && obj.unlockedTrinkets.every((t) => typeof t === "string")
      ? [...obj.unlockedTrinkets]
      : [];

  return {
    schemaVersion: CAMPAIGN_SCHEMA_VERSION,
    bookId: obj.bookId.trim(),
    hardMode: obj.hardMode,
    cameraMode,
    lastSquadIds: [...obj.lastSquadIds],
    unlockedTrinkets,
    compendium
  };
}
