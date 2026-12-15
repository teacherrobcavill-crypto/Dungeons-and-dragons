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
  mechanical: { strongAgainst: "beast", weakAgainst: "elemental" },
  brass_automaton: { strongAgainst: "beast", weakAgainst: "elemental" },
  harvest_born: { strongAgainst: "mechanical", weakAgainst: "critter" },
  // Book 2 Act III: stolen years, slotted beside Undead and Magic. Time unravels
  // spellwork; the long-lived Dragonkin outlast it.
  hollowed_year: { strongAgainst: "magic", weakAgainst: "dragonkin" },
  // Book 3: The Thornwinter Court families
  court_clockwork: { strongAgainst: "beast", weakAgainst: "elemental" },
  glass_frozen: { strongAgainst: "mechanical", weakAgainst: "dragonkin" },
  unnamed_echo: { strongAgainst: "humanoid", weakAgainst: "magic" },
  // Book 4: The Tethered Isles. Drag-Wrought drag fliers down and founder on machines;
  // Wind-Born throw people off decks but can't shift a dragon riding the gust.
  drag_wrought: { strongAgainst: "flying", weakAgainst: "mechanical" },
  wind_born: { strongAgainst: "humanoid", weakAgainst: "dragonkin" },
  // Sky-Beasts ride the thermals under Wind-Born squalls but tangle in brass rigging.
  sky_beast: { strongAgainst: "wind_born", weakAgainst: "brass_automaton" },
  // Book 5: The Final Audit. Assessors out-argue mortals but can't pin a critter down;
  // Ledger-Constructs crush beasts and rust under elemental weather; Chalk-Echoes
  // erase spellwork but run in the wet.
  assessor_clerk: { strongAgainst: "humanoid", weakAgainst: "critter" },
  ledger_construct: { strongAgainst: "beast", weakAgainst: "elemental" },
  chalk_echo: { strongAgainst: "magic", weakAgainst: "aquatic" }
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

export const FAMILY_COLORS: Readonly<Record<FamilyId, string>> = {
  humanoid: "#d4a65a",
  mechanical: "#c7853a",
  undead: "#7eb89a",
  magic: "#a478e8",
  aquatic: "#4ca8c9",
  elemental: "#e86a3a",
  beast: "#c45a4a",
  critter: "#96a868",
  flying: "#88c2d8",
  dragonkin: "#d95b7a",
  brass_automaton: "#b8860b",
  harvest_born: "#cbb26a",
  hollowed_year: "#9aa3b5",
  court_clockwork: "#c8b27c",
  glass_frozen: "#8fd4ec",
  unnamed_echo: "#b8c4d4",
  drag_wrought: "#3f5f6e",
  wind_born: "#bfe3f0",
  sky_beast: "#e8d9b0",
  assessor_clerk: "#8a8f96",
  ledger_construct: "#5b5148",
  chalk_echo: "#d8d6cf"
};

const PASSIVE_LABELS: Readonly<Record<string, string>> = {
  humanoid_recovery: "Recovery",
  dragonkin_execution: "Execution",
  flying_swiftness: "Swiftness",
  undead_damned: "Damned!",
  critter_elusive: "Elusive",
  magic_spellshield: "Spellshield",
  elemental_weatherproof: "Weatherproof",
  beast_enrage: "Enrage",
  aquatic_purity: "Purity",
  mechanical_failsafe: "Fail-Safe!",
  brass_automaton_wound_spring: "Wound-Spring",
  harvest_born_reseeding: "Reseeding",
  hollowed_year_borrowed_time: "Borrowed Time",
  court_clockwork_chime_wound: "Chime-Wound",
  glass_frozen_brittle_shell: "Brittle-Shell",
  unnamed_echo_borrowed_name: "Borrowed Name",
  drag_wrought_undertow: "Undertow",
  wind_born_gust_shell: "Gust-Shell",
  sky_beast_thermal_pack: "Thermal-Pack",
  assessor_clerk_lead_stamped: "Lead-Stamped",
  ledger_construct_iron_bound: "Iron-Bound",
  chalk_echo_smudge: "Smudge",
  rears_back: "Rears Back"
};

export function formatPassiveLabel(passive: string): string {
  if (PASSIVE_LABELS[passive]) return PASSIVE_LABELS[passive];
  return passive
    .split("_")
    .map((part) => (part ? part[0]!.toUpperCase() + part.slice(1) : ""))
    .join(" ");
}
