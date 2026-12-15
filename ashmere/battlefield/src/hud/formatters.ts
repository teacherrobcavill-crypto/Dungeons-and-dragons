/**
 * Pure DOM-free HUD View Models & Tactical Combat Log Formatters (Milestone 5).
 *
 * Tested directly in Node via Vitest without requiring a browser DOM.
 */

import {
  CANONICAL_FAMILY_IDS,
  type AbilityDef,
  type ContentPack,
  type EncounterDef,
  type FamilyId
} from "../data/types.js";
import { getFieldDraughtHealAmount, isDirectDamageAbility } from "../engine/damage.js";
import {
  FAMILY_COLORS,
  FAMILY_MATRIX,
  formatPassiveLabel,
  getEffectiveness,
  type Effectiveness
} from "../engine/families.js";
import {
  getActiveUnit,
  getLegalActions,
  isUnitAlive,
  previewAbilityDamage
} from "../engine/queries.js";
import { getMasteryRankTier, type MasteryRankTier } from "../engine/stats.js";
import type { AbilitySlot, BattleState, TurnEvent } from "../engine/types.js";
import type {
  AbilityButtonViewModel,
  CombatLogEntry,
  CompendiumRosterEntry
} from "./types.js";

/**
 * Canonical family accent colors from `engine/families.ts`.
 */
export const HUD_FAMILY_COLORS: Readonly<Record<FamilyId, string>> = FAMILY_COLORS;

/**
 * Builds the 3 ability button view models for the player's active unit.
 */
export function buildAbilityButtonViewModels(
  state: BattleState,
  pack: ContentPack,
  inputLocked = false
): AbilityButtonViewModel[] {
  const playerUnit = getActiveUnit(state, "player");
  const enemyUnit = getActiveUnit(state, "enemy");
  const legal = getLegalActions(state, "player", pack);

  const slots: AbilitySlot[] = [0, 1, 2];
  return slots.map((slot) => {
    const abilityId = playerUnit.abilities[slot]!;
    const ability = pack.getAbility(abilityId);
    const preview = previewAbilityDamage(state, playerUnit, enemyUnit, ability, pack);
    const cooldown = playerUnit.cooldowns[slot] ?? 0;
    const isAttack = isDirectDamageAbility(ability);

    const effectiveness: Effectiveness = isAttack ? preview.effectiveness : "neutral";
    const disabled =
      inputLocked ||
      state.phase !== "AWAITING_ACTION" ||
      !legal.canUseAbility[slot];

    return {
      slot,
      hotkey: String(slot + 1) as "1" | "2" | "3",
      ability,
      familyName: pack.getFamilyDisplayName(ability.family),
      effectiveness,
      accuracy: preview.accuracy,
      cooldown,
      estimatedDamage: preview.estimatedDamage,
      conditionMet: preview.conditionMet,
      disabled,
      stunned: legal.isStunned
    };
  });
}

export interface FieldDraughtViewModel {
  healAmount: number;
  healPctLabel: number;
  cooldown: number;
  stunned: boolean;
  disabled: boolean;
}

/**
 * Builds the view model for the universal Field Draught [H] self-heal button.
 */
export function buildFieldDraughtViewModel(
  state: BattleState,
  pack: ContentPack,
  inputLocked = false
): FieldDraughtViewModel {
  const activePlayer = getActiveUnit(state, "player");
  const legal = getLegalActions(state, "player", pack);
  const healAbility = pack.core.abilities["field_draught"];
  const healEff = healAbility?.effects.find(
    (e): e is { kind: "heal"; base: number; healPct?: number } => e.kind === "heal"
  );
  const healPctLabel = Math.round((healEff?.healPct ?? 0.35) * 100);
  return {
    healAmount: getFieldDraughtHealAmount(activePlayer, pack),
    healPctLabel,
    cooldown: activePlayer.healCooldown,
    stunned: legal.isStunned,
    disabled: inputLocked || state.phase !== "AWAITING_ACTION" || !legal.canHeal
  };
}

/**
 * Returns true when an ally-targeted ability should open the companion target picker
 * instead of auto-targeting the sole living active unit.
 */
export function shouldOpenAllyPicker(state: BattleState, ability: AbilityDef): boolean {
  if (!ability.targetAlly) return false;
  const livingCount = state.player.units.filter(isUnitAlive).length;
  return livingCount > 1;
}

/**
 * Resolves the initial squad selection for the Team Select overlay.
 * Preserves `lastSquadIds` order for standing units, then fills up to `maxSquadSize`
 * with remaining standing companions if needed.
 */
export function resolveInitialTeamSelection(
  roster: readonly CompendiumRosterEntry[],
  lastSquadIds: readonly string[],
  hardMode: boolean,
  maxSquadSize = 3
): string[] {
  const limit = Math.max(1, Math.min(maxSquadSize, roster.length));
  const isSelectable = (entry: CompendiumRosterEntry): boolean =>
    !hardMode || entry.hp > 0;

  const byId = new Map<string, CompendiumRosterEntry>();
  for (const entry of roster) {
    byId.set(entry.unitId, entry);
  }

  const selected: string[] = [];
  const seen = new Set<string>();

  for (const id of lastSquadIds) {
    if (selected.length >= limit) break;
    if (seen.has(id)) continue;
    const entry = byId.get(id);
    if (entry && isSelectable(entry)) {
      selected.push(id);
      seen.add(id);
    }
  }

  if (selected.length === 0) {
    for (const entry of roster) {
      if (selected.length >= limit) break;
      if (!seen.has(entry.unitId) && isSelectable(entry)) {
        selected.push(entry.unitId);
        seen.add(entry.unitId);
      }
    }
  }

  return selected;
}

/**
 * Formats a `TurnEvent` into a crisp, scannable tactical feed line,
 * or returns `null` for structural events that don't need a log row.
 */
export interface LogFormatOptions {
  /** Bearing duel: enemy damage reads as lost Bearing, and the enemy yields instead of falling. */
  bearingDuel?: boolean;
}

export function formatTurnEventToLog(
  event: TurnEvent,
  round: number,
  pack: ContentPack,
  opts: LogFormatOptions = {}
): CombatLogEntry | null {
  const prefix = `Rd ${round} · `;

  switch (event.type) {
    case "ROUND_START":
      return {
        round: event.round,
        text: `— Round ${event.round} (${event.firstSide === "player" ? "Your" : "Enemy"} initiative${event.speedTie ? ", tie-break" : ""}) —`,
        tone: "system"
      };

    case "ABILITY_USED":
      return {
        round,
        text: `${prefix}${event.unitName} uses ${event.abilityName}`,
        tone: "neutral"
      };

    case "DAMAGE": {
      const effSuffix =
        event.effectiveness === "strong"
          ? " (Strong ▲)"
          : event.effectiveness === "weak"
            ? " (Weak ▼)"
            : "";
      const hitTag =
        event.totalHits && event.totalHits > 1
          ? ` [${event.hitIndex ?? 1}/${event.totalHits}]`
          : "";
      const extras: string[] = [];
      if (event.amplifiedByHowl) extras.push("2× Amp");
      if (event.cappedByMagic) extras.push("Magic Cap");
      if (event.reducedByBoss) extras.push("Boss DR");
      if (event.reducedBySandstorm) extras.push("Squall DR");
      const extraStr = extras.length > 0 ? ` · ${extras.join(", ")}` : "";

      const sourceLabel =
        event.sourceKind === "dot"
          ? "DoT"
          : event.sourceKind === "weather"
            ? "Weather"
            : event.sourceKind === "delayed"
              ? "Delayed strike"
              : "";
      const lead = sourceLabel ? `${sourceLabel} → ` : "→ ";

      const harm =
        opts.bearingDuel && event.targetSide === "enemy"
          ? `loses ${event.amount} Bearing`
          : `takes ${event.amount} dmg`;
      return {
        round,
        text: `${prefix}${lead}${event.targetName} ${harm}${hitTag}${effSuffix}${extraStr}`,
        tone:
          event.effectiveness === "strong"
            ? "strong"
            : event.effectiveness === "weak"
              ? "weak"
              : "damage"
      };
    }

    case "HEAL":
      return {
        round,
        text: `${prefix}${event.unitName} restores +${event.amount} HP`,
        tone: "heal"
      };

    case "ATTACK_MISSED":
      return {
        round,
        text:
          event.reason === "deflected"
            ? `${prefix}Attack deflected!`
            : `${prefix}Attack missed!`,
        tone: "neutral"
      };

    case "STATUS_APPLIED":
      return {
        round,
        text: `${prefix}${event.unitName} afflicted with ${event.statusName} (${event.duration} rd${event.duration === 1 ? "" : "s"})`,
        tone: "status"
      };

    case "STATUS_EXPIRED":
      return {
        round,
        text: `${prefix}${event.statusName} fades from ${event.unitName}`,
        tone: "neutral"
      };

    case "STATUS_IMMUNE":
      return {
        round,
        text: `${prefix}${event.unitName} resists ${event.statusId} (${event.reason})`,
        tone: "status"
      };

    case "WEATHER_CHANGED": {
      const display = pack.getWeatherDisplayName(event.weatherId) || event.weatherName;
      return {
        round,
        text: `${prefix}Weather shifts to ${display} (${event.duration} rds)`,
        tone: "weather"
      };
    }

    case "WEATHER_EXPIRED": {
      const display = pack.getWeatherDisplayName(event.weatherId) || event.weatherName;
      return {
        round,
        text: `${prefix}${display} clears`,
        tone: "weather"
      };
    }

    case "DELAYED_STRIKE_QUEUED":
      return {
        round,
        text: `${prefix}${event.abilityName} looms (${event.roundsRemaining} rd${event.roundsRemaining === 1 ? "" : "s"})`,
        tone: "status"
      };

    case "PASSIVE_TRIGGERED":
      return {
        round,
        text: `${prefix}${event.unitName} triggers ${formatPassiveLabel(event.passive)}${event.detail ? ` (${event.detail})` : ""}`,
        tone: "status"
      };

    case "TRINKET_TRIGGERED":
      return {
        round,
        text: `${prefix}${event.trinketName} (${event.unitName}) — ${event.detail}`,
        tone: "status"
      };

    case "PHASE_CHANGED":
      return {
        round,
        text: `— ${event.banner} —`,
        tone: "ko"
      };

    case "TELEGRAPH_STARTED":
      return {
        round,
        text: `${prefix}⚠ ${event.unitName} charges ${event.label}!`,
        tone: "ko"
      };

    case "TELEGRAPH_CANCELLED":
      return {
        round,
        text: `${prefix}${event.unitName}'s ${event.label} interrupted (${event.reason})!`,
        tone: "status"
      };

    case "UNIT_SWAPPED":
      return {
        round,
        text: `${prefix}${event.side === "player" ? "You send" : "Foe sends"} in ${event.unitName}${event.forced ? " (forced)" : ""}`,
        tone: "neutral"
      };

    case "TURN_PASSED":
      return {
        round,
        text: `${prefix}${event.unitName} passes the turn`,
        tone: "neutral"
      };

    case "TURN_SKIPPED":
      return {
        round,
        text: `${prefix}${event.unitName} is stunned and skips turn`,
        tone: "status"
      };

    case "UNIT_KO":
      if (opts.bearingDuel && event.side === "enemy") {
        return {
          round,
          text: `${prefix}${event.unitName} lowers their blade and yields.`,
          tone: "system"
        };
      }
      return {
        round,
        text: `${prefix}${event.unitName} falls!`,
        tone: "ko"
      };

    case "OBJECTIVE_PROGRESS":
      return {
        round,
        text: `${prefix}${event.unitName} shattered! (${event.label}: ${event.broken} / ${event.total})`,
        tone: "system"
      };

    case "BATTLE_END":
      return {
        round: event.round,
        text: event.winner === "player" ? "— Victory! —" : "— Defeat —",
        tone: "system"
      };

    case "FORCED_SWAP_REQUIRED":
      return null;
  }
}

/**
 * Converts a batch of TurnEvents into compact CombatLogEntries, merging
 * immediate ABILITY_USED + single-hit DAMAGE pairs for crisp one-line readability
 * (e.g. `Rd 2 · Lantern-Jack uses Searing Beam → 48 dmg (Strong ▲)`).
 */
export function formatTurnEventsBatch(
  events: readonly TurnEvent[],
  initialRound: number,
  pack: ContentPack,
  opts: LogFormatOptions = {}
): CombatLogEntry[] {
  const entries: CombatLogEntry[] = [];
  let round = initialRound;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i]!;
    if (ev.type === "ROUND_START") {
      round = ev.round;
    }

    // Merge ABILITY_USED + immediately following single-hit ability DAMAGE into one crisp line
    const next = events[i + 1];
    if (
      ev.type === "ABILITY_USED" &&
      next &&
      next.type === "DAMAGE" &&
      next.sourceKind === "ability" &&
      (!next.totalHits || next.totalHits <= 1)
    ) {
      const effSuffix =
        next.effectiveness === "strong"
          ? " (Strong ▲)"
          : next.effectiveness === "weak"
            ? " (Weak ▼)"
            : "";
      const unit = opts.bearingDuel && next.targetSide === "enemy" ? "Bearing" : "dmg";
      entries.push({
        round,
        text: `Rd ${round} · ${ev.unitName} uses ${ev.abilityName} → ${next.amount} ${unit}${effSuffix}`,
        tone:
          next.effectiveness === "strong"
            ? "strong"
            : next.effectiveness === "weak"
              ? "weak"
              : "damage"
      });
      i += 1;
      continue;
    }

    const formatted = formatTurnEventToLog(ev, round, pack, opts);
    if (formatted) {
      entries.push(formatted);
    }
  }

  return entries;
}

const MASTERY_ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"] as const;

/**
 * Formats a player unit's Mastery Rank as a Roman-numeral HUD badge ("I"–"VIII"),
 * or null for Lv 1–6 and for enemies (whose internal rank dial is not player-facing).
 */
export function formatMasteryRankBadge(level: number, isEnemy = false): string | null {
  if (isEnemy) return null;
  return MASTERY_ROMAN[getMasteryRankTier(level)] || null;
}

/**
 * Formats the player-facing Sheet line for a Mastery Rank tier (no raw numbers).
 * Ranks I–II are "a small boost"; III–IV "a steady boost"; V–VI "a seasoned boost";
 * VII–VIII "a master's boost".
 */
export function formatMasteryRankSheetLine(tier: MasteryRankTier): string | null {
  const roman = MASTERY_ROMAN[tier];
  if (!roman) return null;
  const size =
    tier >= 7 ? "master's" : tier >= 5 ? "seasoned" : tier >= 3 ? "steady" : "small";
  return `Mastery Rank ${roman} — a ${size} boost to Power and Speed`;
}

// ── Tactical Pre-Battle Team Select Dossier & Matchup Helpers ────────────────

export interface TacticalAbilitySummary {
  id: string;
  name: string;
  family: FamilyId;
  familyName: string;
  tags: string[];
  description: string;
  effectiveness?: Effectiveness;
}

export interface EnemyTacticalIntel {
  unitId: string;
  name: string;
  level: number;
  family: FamilyId;
  familyName: string;
  isBoss: boolean;
  /** Attack families that deal +50% Strong damage to this enemy. */
  weakToAttackFamilies: string[];
  /** Attack families that deal -33% Weak damage to this enemy. */
  resistsAttackFamilies: string[];
  /** Defending family this enemy's attacks deal +50% Strong damage to. */
  dealsStrongTo: string;
  /** Defending family that takes -33% Weak damage from this enemy's attacks. */
  dealsWeakTo: string;
  traits: string[];
  abilities: TacticalAbilitySummary[];
}

export interface CompanionMatchupBadge {
  label: string;
  tone: "good" | "warn" | "info";
}

export interface CompanionTacticalSummary {
  badges: CompanionMatchupBadge[];
  moveSummaries: TacticalAbilitySummary[];
}

const FAMILY_PASSIVE_BRIEF: Readonly<Record<FamilyId, string>> = {
  humanoid: "Recovery: heals 4% HP when dealing damage",
  dragonkin: "Execution: +50% damage next round below 50% HP",
  flying: "Swiftness: +50% Speed above 50% HP",
  undead: "Damned: fights 1 extra round at 0 HP",
  critter: "Elusive: Immune to Stun & Root",
  magic: "Spellshield: single hits capped at 35% max HP",
  elemental: "Weatherproof: Immune to weather effects",
  beast: "Enrage: +25% damage below 50% HP",
  aquatic: "Purity: takes half damage from DoTs",
  mechanical: "Fail-Safe: revives once at 20% HP",
  brass_automaton: "Wound-Spring: revives once at 20% HP",
  harvest_born: "Reseeding: survives one lethal blow at 1 HP",
  hollowed_year: "Borrowed Time: slips time once below 50% HP",
  court_clockwork: "Chime-Wound: resists burst while wound",
  glass_frozen: "Brittle-Shell: fractures for bonus impact once cracked",
  unnamed_echo: "Borrowed Name: hits Mortal / Fae-Court foes hard",
  drag_wrought: "Undertow: its hits root the target for a round",
  wind_born: "Gust-Shell: halves the first hit it takes each round",
  sky_beast: "Thermal-Pack: +20% damage in any weather but the Becalm",
  assessor_clerk: "Lead-Stamped: -15% damage from debuffed attackers",
  ledger_construct: "Iron-Bound: -15% damage from direct hits (DoTs bypass)",
  chalk_echo: "Smudge: +15% damage vs debuffed targets"
};

export function summarizeAbilityTags(ab: AbilityDef, pack: ContentPack): string[] {
  const tags: string[] = [];
  if (ab.priority > 0) tags.push("Priority");
  if (ab.cooldown > 0) tags.push(`CD ${ab.cooldown}r`);
  for (const eff of ab.effects) {
    if (eff.kind === "setWeather") {
      const wName = pack.getWeatherDisplayName(eff.weatherId) || eff.weatherId;
      tags.push(`Weather: ${wName}`);
    } else if (eff.kind === "heal") {
      tags.push("Heal");
    } else if (eff.kind === "deflect") {
      tags.push("Deflect");
    } else if (eff.kind === "dot") {
      tags.push("DoT");
    } else if (eff.kind === "hot") {
      tags.push("Regen");
    } else if (eff.kind === "cleanse") {
      tags.push("Cleanse");
    } else if (eff.kind === "dispel") {
      tags.push("Dispel");
    } else if (eff.kind === "multiHit") {
      tags.push(eff.minHits === eff.maxHits ? `${eff.maxHits}× Hits` : `${eff.minHits}–${eff.maxHits}× Hits`);
    } else if (eff.kind === "applyStatus") {
      const sDef = pack.core.statuses[eff.statusId];
      if (sDef?.avoidsAllAttacks) tags.push("Deflect");
      else if (sDef?.preventsAbilities) tags.push("Stun");
      else if (sDef?.kind === "dot") tags.push("DoT");
      else if (sDef?.kind === "hot") tags.push("Regen");
      else if (sDef) tags.push(sDef.name);
    } else if (eff.kind === "delayedHit") {
      tags.push("Delayed Strike");
    }
  }
  return Array.from(new Set(tags));
}

export function buildEnemyTacticalIntel(
  encounter: EncounterDef,
  pack: ContentPack
): EnemyTacticalIntel[] {
  return encounter.enemies.map((spec) => {
    const uDef = pack.getUnit(spec.unitId);
    const isBoss = Boolean(uDef.isBoss || encounter.isBoss);

    const weakToSet = new Set<string>();
    const resistsSet = new Set<string>();
    for (const fam of CANONICAL_FAMILY_IDS) {
      const eff = getEffectiveness(fam, uDef.family);
      const disp = pack.getFamilyDisplayName(fam);
      if (eff === "strong") weakToSet.add(disp);
      if (eff === "weak") resistsSet.add(disp);
    }

    const mat = FAMILY_MATRIX[uDef.family];
    const dealsStrongTo = pack.getFamilyDisplayName(mat.strongAgainst);
    const dealsWeakTo = pack.getFamilyDisplayName(mat.weakAgainst);

    const traits: string[] = [];
    if (isBoss) {
      const drPct = Math.round((encounter.bossDamageReduction ?? 0) * 100);
      traits.push(
        drPct > 0
          ? `Boss: -${drPct}% dmg taken · Resistant to Stun`
          : "Boss · Resistant to Stun"
      );
    }
    if (spec.invulnerable) {
      traits.push("Unmoved: break objectives first");
    }
    if (spec.isObjectiveTarget) {
      traits.push("Objective Target: focus to progress victory");
    }
    const passiveLine = FAMILY_PASSIVE_BRIEF[uDef.family];
    if (passiveLine) traits.push(passiveLine);

    const telegraphedAbilityIds = new Set<string>();
    const extraAbilityIds = new Set<string>();
    if (spec.script) {
      for (const rule of spec.script) {
        if (rule.action.type === "TELEGRAPH" && rule.action.abilityId) {
          telegraphedAbilityIds.add(rule.action.abilityId);
          extraAbilityIds.add(rule.action.abilityId);
        } else if (rule.action.type === "ABILITY" && rule.action.abilityId) {
          extraAbilityIds.add(rule.action.abilityId);
        }
      }
    }
    if (telegraphedAbilityIds.size > 0) {
      traits.push("Telegraphs heavy strike (bring Deflect or Swap-Brace)");
    }
    for (const phase of spec.phases ?? []) {
      const purge = phase.purgeDebuffs ? " (purges debuffs)" : "";
      const brokenAt = phase.objectivesBrokenAtLeast;
      if (typeof brokenAt === "number" && brokenAt > 0) {
        const label = encounter.objectiveLabel ?? "Objectives broken";
        traits.push(`Phase Shift at ${label}: ${brokenAt}${purge}`);
      } else {
        traits.push(`Phase Shift below ${phase.hpBelowPct}% HP${purge}`);
      }
    }

    const abilityIds = Array.from(new Set([...uDef.abilities, ...extraAbilityIds]));
    const abilities: TacticalAbilitySummary[] = abilityIds.map((abId) => {
      const ab = pack.getAbility(abId);
      const tags = summarizeAbilityTags(ab, pack);
      if (telegraphedAbilityIds.has(abId) && !tags.includes("Telegraphed")) {
        tags.unshift("Telegraphed");
      }
      return {
        id: ab.id,
        name: ab.name,
        family: ab.family,
        familyName: pack.getFamilyDisplayName(ab.family),
        tags,
        description: ab.description
      };
    });

    return {
      unitId: uDef.id,
      name: uDef.name,
      level: spec.level,
      family: uDef.family,
      familyName: pack.getFamilyDisplayName(uDef.family),
      isBoss,
      weakToAttackFamilies: Array.from(weakToSet),
      resistsAttackFamilies: Array.from(resistsSet),
      dealsStrongTo,
      dealsWeakTo,
      traits,
      abilities
    };
  });
}

export function evaluateCompanionMatchup(
  unitFamily: FamilyId,
  loadoutIds: readonly string[],
  encounter: EncounterDef,
  pack: ContentPack
): CompanionTacticalSummary {
  const enemyUnits = encounter.enemies.map((e) => pack.getUnit(e.unitId));
  const enemyHasTelegraph = encounter.enemies.some((e) =>
    Boolean(e.script?.some((r) => r.action.type === "TELEGRAPH"))
  );
  const enemySummonsWeather = enemyUnits.some((u) =>
    u.abilities.some((id) =>
      pack.getAbility(id).effects.some((eff) => eff.kind === "setWeather")
    )
  );

  let strongMoveCount = 0;
  let hasDeflect = false;
  let hasHeal = false;
  let hasWeather = false;

  const moveSummaries: TacticalAbilitySummary[] = loadoutIds.map((abId) => {
    const ab = pack.getAbility(abId);
    const dealsDamage = isDirectDamageAbility(ab);
    let bestEff: Effectiveness = "neutral";
    if (dealsDamage && enemyUnits.length > 0) {
      const effs = enemyUnits.map((eu) => getEffectiveness(ab.family, eu.family));
      if (effs.includes("strong")) {
        bestEff = "strong";
        strongMoveCount++;
      } else if (effs.every((e) => e === "weak")) {
        bestEff = "weak";
      }
    }

    for (const eff of ab.effects) {
      if (eff.kind === "heal" || eff.kind === "hot") hasHeal = true;
      if (eff.kind === "setWeather") hasWeather = true;
      if (eff.kind === "deflect") hasDeflect = true;
      if (eff.kind === "applyStatus") {
        const sDef = pack.core.statuses[eff.statusId];
        if (sDef?.avoidsAllAttacks) hasDeflect = true;
        if (sDef?.kind === "hot") hasHeal = true;
      }
    }

    return {
      id: ab.id,
      name: ab.name,
      family: ab.family,
      familyName: pack.getFamilyDisplayName(ab.family),
      tags: summarizeAbilityTags(ab, pack),
      description: ab.description,
      effectiveness: dealsDamage ? bestEff : undefined
    };
  });

  const badges: CompanionMatchupBadge[] = [];

  // Defensive resistance / vulnerability vs enemy family attacks
  const enemyStrongVsMe = enemyUnits.some(
    (eu) => getEffectiveness(eu.family, unitFamily) === "strong"
  );
  const enemyWeakVsMe = enemyUnits.some(
    (eu) => getEffectiveness(eu.family, unitFamily) === "weak"
  );
  if (enemyWeakVsMe && !enemyStrongVsMe) {
    badges.push({ label: "🛡 Resists Foe (-33%)", tone: "good" });
  } else if (enemyStrongVsMe) {
    badges.push({ label: "⚠ Vulnerable (+50%)", tone: "warn" });
  }

  if (strongMoveCount > 0) {
    badges.push({
      label: strongMoveCount > 1 ? `▲ ${strongMoveCount} Strong Moves` : "▲ Strong Move",
      tone: "good"
    });
  }
  if (enemyHasTelegraph && hasDeflect) {
    badges.push({ label: "✦ Counters Charge", tone: "good" });
  }
  if (enemySummonsWeather && hasWeather) {
    badges.push({ label: "✦ Weather Counter", tone: "info" });
  }
  if (hasHeal) {
    badges.push({ label: "✚ Team Heal", tone: "info" });
  }

  return { badges, moveSummaries };
}
