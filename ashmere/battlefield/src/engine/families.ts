/**
 * Canonical 10-family type effectiveness matrix (WoW Pet Battle / Patch 5.4).
 *
 * Each family deals Strong (1.5x) damage to exactly one defending family
 * and Weak (2/3x) damage to exactly one defending family.
 */

import type { FamilyId } from "../data/types.js";

export type Effectiveness = "strong" | "weak" | "neutral";

export const STRONG_MULTIPLIER = 1.5;
export const WEAK_MULTIPLIER = 2 / 3;
export const NEUTRAL_MULTIPLIER = 1.0;

export interface FamilyMatchup {
  readonly strongAgainst: FamilyId;
  readonly weakAgainst: FamilyId;
}

export const FAMILY_MATRIX: Readonly<Record<FamilyId, FamilyMatchup>> = {
  humanoid: { strongAgainst: "dragonkin", weakAgainst: "beast" },
  dragonkin: { strongAgainst: "magic", weakAgainst: "undead" },
  flying: { strongAgainst: "aquatic", weakAgainst: "dragonkin" },
  undead: { strongAgainst: "humanoid", weakAgainst: "aquatic" },
  critter: { strongAgainst: "undead", weakAgainst: "humanoid" },
  magic: { strongAgainst: "flying", weakAgainst: "mechanical" },
  elemental: { strongAgainst: "mechanical", weakAgainst: "critter" },
  beast: { strongAgainst: "critter", weakAgainst: "flying" },
  aquatic: { strongAgainst: "elemental", weakAgainst: "magic" },
  mechanical: { strongAgainst: "beast", weakAgainst: "elemental" }
};

export function getEffectiveness(
  attackFamily: FamilyId,
  defenderFamily: FamilyId
): Effectiveness {
  const matchup = FAMILY_MATRIX[attackFamily];
  if (matchup.strongAgainst === defenderFamily) return "strong";
  if (matchup.weakAgainst === defenderFamily) return "weak";
  return "neutral";
}

export function getTypeMultiplier(
  attackFamily: FamilyId,
  defenderFamily: FamilyId
): number {
  const eff = getEffectiveness(attackFamily, defenderFamily);
  if (eff === "strong") return STRONG_MULTIPLIER;
  if (eff === "weak") return WEAK_MULTIPLIER;
  return NEUTRAL_MULTIPLIER;
}
