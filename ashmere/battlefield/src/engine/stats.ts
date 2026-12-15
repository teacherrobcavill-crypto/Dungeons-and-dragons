/**
 * Level 1–25 stat scaling and XP progression (100 * level curve).
 *
 * Formulas:
 * - maxHp  = Math.round(100 + baseStats.hp * 5 * level * rank)
 * - power  = Math.round(baseStats.power * level * rank)
 * - speed  = Math.round(baseStats.speed * level * rank)
 * - xpToNextLevel(level) = 100 * level (Lv 1->2 = 100, ..., Lv 5->6 = 500; Lv 25 cap)
 */

import type { BaseStats } from "../data/types.js";

export const MIN_LEVEL = 1;
export const MAX_LEVEL = 30;

export interface ComputedStats {
  maxHp: number;
  power: number;
  speed: number;
}

export function clampLevel(level: number, levelCap = MAX_LEVEL): number {
  const cap = Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, Math.floor(levelCap)));
  return Math.max(MIN_LEVEL, Math.min(cap, Math.floor(level)));
}

/** Mastery Rank tier: 0 = none, 1–8 = Rank I–VIII. */
export type MasteryRankTier = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/**
 * Mastery Rank: the player-facing tier built on the `rank` multiplier.
 * Rank I at Lv 7 (rank 1.1), II at Lv 8 (1.2), III at Lv 9 (1.3), IV at Lv 10 (1.4),
 * V at Lv 11 (1.5), VI at Lv 12 (1.6), VII at Lv 13 (1.7), VIII at Lv 14+ (1.8).
 * 0 below Lv 7.
 */
export function getMasteryRankTier(level: number): MasteryRankTier {
  if (level >= 14) return 8;
  if (level >= 13) return 7;
  if (level >= 12) return 6;
  if (level >= 11) return 5;
  if (level >= 10) return 4;
  if (level >= 9) return 3;
  if (level >= 8) return 2;
  if (level >= 7) return 1;
  return 0;
}

export function getMasteryRankMultiplier(level: number): number {
  return 1.0 + getMasteryRankTier(level) * 0.1;
}

export function computeUnitStats(
  baseStats: BaseStats,
  level: number,
  rank = 1.0,
  hpMultiplier = 1.0
): ComputedStats {
  const lv = clampLevel(level);
  const r = rank > 0 ? rank : 1.0;
  const hpMult = hpMultiplier > 0 ? hpMultiplier : 1.0;
  return {
    maxHp: Math.round((100 + baseStats.hp * 5 * lv * r) * hpMult),
    power: Math.round(baseStats.power * lv * r),
    speed: Math.round(baseStats.speed * lv * r)
  };
}

/**
 * XP required to advance from `level` to `level + 1`.
 * Returns 0 at MAX_LEVEL (25).
 */
export function xpToNextLevel(level: number, levelCap = MAX_LEVEL): number {
  const cap = Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, Math.floor(levelCap)));
  const lv = clampLevel(level, cap);
  if (lv >= cap) return 0;
  return 100 * lv;
}

/**
 * Total cumulative XP required to reach `targetLevel` from Level 1.
 */
export function cumulativeXpForLevel(targetLevel: number): number {
  const lv = clampLevel(targetLevel);
  let total = 0;
  for (let i = 1; i < lv; i++) {
    total += xpToNextLevel(i);
  }
  return total;
}

export interface XpAwardInput {
  unitId: string;
  baseStats: BaseStats;
  level: number;
  xp: number;
  rank?: number;
  hpMultiplier?: number;
}

export interface XpAwardResult {
  unitId: string;
  xpGained: number;
  oldLevel: number;
  newLevel: number;
  oldXp: number;
  newXp: number;
  leveledUp: boolean;
  levelsGained: number;
  oldStats: ComputedStats;
  newStats: ComputedStats;
  unlockedAbilityIds?: string[];
}

/**
 * Applies `xpGained` to a single unit, handling multi-level-ups cleanly up to `levelCap`.
 */
export function applyUnitXp(
  input: XpAwardInput,
  xpGained: number,
  levelCap = MAX_LEVEL
): XpAwardResult {
  const cap = Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, Math.floor(levelCap)));
  const oldLevel = clampLevel(input.level, cap);
  const rank = input.rank ?? 1.0;
  const hpMult = input.hpMultiplier ?? 1.0;
  const oldStats = computeUnitStats(input.baseStats, oldLevel, rank, hpMult);
  const oldXp = Math.max(0, Math.floor(input.xp));
  const gain = Math.max(0, Math.floor(xpGained));

  let level = oldLevel;
  let xp = oldXp + gain;

  while (level < cap) {
    const needed = xpToNextLevel(level, cap);
    if (xp < needed) break;
    xp -= needed;
    level += 1;
  }

  if (level >= cap) {
    xp = 0;
  }

  const newStats = computeUnitStats(input.baseStats, level, rank, hpMult);

  return {
    unitId: input.unitId,
    xpGained: gain,
    oldLevel,
    newLevel: level,
    oldXp,
    newXp: xp,
    leveledUp: level > oldLevel,
    levelsGained: level - oldLevel,
    oldStats,
    newStats
  };
}

/**
 * Splits `totalXpReward` evenly across all deployed squad members (dead or alive).
 */
export function distributeEncounterXp(
  deployedSquad: readonly XpAwardInput[],
  totalXpReward: number,
  levelCap = MAX_LEVEL
): XpAwardResult[] {
  if (deployedSquad.length === 0) return [];
  const perUnit = Math.floor(Math.max(0, totalXpReward) / deployedSquad.length);
  return deployedSquad.map((unit) => applyUnitXp(unit, perUnit, levelCap));
}
