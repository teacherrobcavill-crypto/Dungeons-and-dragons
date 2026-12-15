/**
 * Enemy AI Decision Makers: `wild`, `tactical`, and `scripted` (with tactical fallback).
 * Pure, deterministic via `state.rng` (Mulberry32). Zero DOM/Three.js imports.
 */

import type { AiProfile, ContentPack, ScriptRule } from "../data/types.js";
import { getEffectiveness } from "./families.js";
import {
  findAbilitySlot,
  getActiveUnit,
  getLegalActions,
  getLegalSwapIndices,
  getOpponentSide,
  getTeam,
  hasStatus,
  isUnitAlive,
  previewAbilityDamage
} from "./queries.js";
import type { AbilitySlot, BattleAction, BattleState, CombatantState, Side } from "./types.js";

/**
 * Picks a legal action for `side` using the active unit's `aiProfile` override
 * or the encounter's default `aiProfile`.
 */
export function chooseAiAction(
  state: BattleState,
  side: Side,
  pack: ContentPack
): BattleAction {
  const active = getActiveUnit(state, side);
  if (active.pendingTelegraph) {
    return { type: "SCRIPT_ABILITY", abilityId: active.pendingTelegraph.abilityId };
  }
  const profile: AiProfile = active.aiProfile ?? state.aiProfile;

  // Book 4: a Tension-Lock never acts; a resting unit loses its turn.
  if (active.holdsStill || (active.restTurns ?? 0) > 0) return { type: "PASS" };

  if (profile === "scripted") {
    const scripted = evaluateScript(state, side, active, pack);
    if (scripted) return scripted;
    return chooseTacticalAction(state, side, pack);
  }

  if (profile === "tactical") {
    return chooseTacticalAction(state, side, pack);
  }

  return chooseWildAction(state, side, pack);
}

/**
 * Wild AI: picks uniformly at random among legal off-cooldown abilities.
 * If stunned (or no abilities usable), passes.
 */
export function chooseWildAction(
  state: BattleState,
  side: Side,
  pack: ContentPack
): BattleAction {
  const legal = getLegalActions(state, side, pack);
  const slots: AbilitySlot[] = [];
  for (let i = 0; i < 3; i++) {
    if (legal.canUseAbility[i]) slots.push(i as AbilitySlot);
  }

  if (slots.length > 0) {
    return { type: "ABILITY", abilityIndex: state.rng.pick(slots) };
  }

  return { type: "PASS" };
}

/**
 * Tactical AI: scores every legal ability (type effectiveness, weather synergy,
 * healing when low, stun when target isn't immune, howl amp) and considers
 * counter-swapping when heavily disadvantaged.
 */
export function chooseTacticalAction(
  state: BattleState,
  side: Side,
  pack: ContentPack
): BattleAction {
  const active = getActiveUnit(state, side);
  const opponent = getActiveUnit(state, getOpponentSide(side));
  const legal = getLegalActions(state, side, pack);

  interface ScoredCandidate {
    action: BattleAction;
    score: number;
  }

  const candidates: ScoredCandidate[] = [];

  for (let i = 0; i < 3; i++) {
    if (!legal.canUseAbility[i]) continue;
    const slot = i as AbilitySlot;
    const ability = pack.getAbility(active.abilities[slot]);
    const preview = previewAbilityDamage(state, active, opponent, ability, pack);

    // Base score: expected damage weighted by accuracy
    let score = preview.estimatedDamage * (preview.accuracy / 100);

    // Lethal bonus: finishing off the opponent is top priority (prefer conserving cooldowns)
    const isLethal = preview.estimatedDamage >= opponent.hp && preview.accuracy >= 80;
    if (isLethal) {
      score += 120 + (ability.cooldown === 0 ? 15 : 0);
    }

    // Evaluate non-damage / utility effects
    for (const eff of ability.effects) {
      if (eff.kind === "setWeather") {
        if (state.weather?.id === eff.weatherId) {
          score -= 30; // Avoid redundantly recasting same weather
        } else {
          // Bonus if this unit has a synergy ability for this weather
          const hasSynergy = active.abilities.some((abId) => {
            const ab = pack.getAbility(abId);
            return ab.effects.some(
              (e) =>
                (e.kind === "conditionalBonus" &&
                  (e.requires.weather === eff.weatherId ||
                    (eff.weatherId === "scorched_earth" &&
                      e.requires.targetStatus === "burning"))) ||
                (eff.weatherId === "cleansing_rain" && ab.family === "aquatic")
            );
          });
          score += hasSynergy ? 45 : 22;
        }
      } else if (eff.kind === "heal" || eff.kind === "hot") {
        const hpRatio = active.hp / active.maxHp;
        if (eff.kind === "hot" && hasStatus(active, eff.statusId)) {
          score -= 20;
        } else if (hpRatio < 0.45) {
          score += 85;
        } else if (hpRatio < 0.7) {
          score += 25;
        } else {
          score -= 15;
        }
      } else if (eff.kind === "dot") {
        if (!isLethal && !hasStatus(opponent, eff.statusId)) {
          score += 28;
        }
      } else if (eff.kind === "delayedHit") {
        score += 32;
      } else if (eff.kind === "deflect") {
        const incomingDelayed = state.delayedStrikes.some(
          (d) => d.targetSide === side && d.roundsRemaining === 1
        );
        if (incomingDelayed) {
          score += 70;
        } else if (active.hp / active.maxHp < 0.35) {
          score += 30;
        } else {
          score += 8;
        }
      } else if (eff.kind === "applyStatus") {
        if (!isLethal && eff.statusId === "stunned") {
          const immune =
            opponent.isBoss ||
            opponent.family === "critter" ||
            state.weather?.id === "arcane_winds" ||
            hasStatus(opponent, "stun_immune");
          score += immune ? -10 : 40;
        } else if (!isLethal && eff.statusId === "howl_amp") {
          score += hasStatus(opponent, "howl_amp") ? -25 : 42;
        }
      }
    }

    candidates.push({
      action: { type: "ABILITY", abilityIndex: slot },
      score
    });
  }

  // Consider tactical swap (avoid swap loops: at least 2 rounds since last swap)
  const canConsiderSwap =
    legal.legalSwapIndices.length > 0 &&
    (side !== "enemy" || state.round - state.lastEnemySwapRound >= 2);

  if (canConsiderSwap) {
    const team = getTeam(state, side);
    const opponentEffVsActive = getEffectiveness(opponent.family, active.family);

    for (const idx of legal.legalSwapIndices) {
      const reserve = team.units[idx]!;
      let swapScore = 0;

      // If stunned, swapping to a healthy unit is very attractive
      if (legal.isStunned) {
        swapScore += 50;
      }

      // If current unit is weak defensively and reserve is strong offensively
      if (opponentEffVsActive === "strong") {
        swapScore += 25;
      }

      const reserveBestVsOpp = reserve.abilities.some((abId) => {
        const ab = pack.getAbility(abId);
        return getEffectiveness(ab.family, opponent.family) === "strong";
      });
      const reserveWeakDefensively = getEffectiveness(opponent.family, reserve.family) === "strong";

      if (reserveBestVsOpp && !reserveWeakDefensively) {
        swapScore += 35;
      }

      // Prefer healthier reserves
      swapScore += (reserve.hp / reserve.maxHp) * 10;

      if (swapScore > 55) {
        candidates.push({
          action: { type: "SWAP", targetIndex: idx },
          score: swapScore
        });
      }
    }
  }

  if (candidates.length === 0) {
    return { type: "PASS" };
  }

  // Pick highest score; break ties deterministically via PRNG
  let bestScore = -Infinity;
  for (const c of candidates) {
    if (c.score > bestScore) bestScore = c.score;
  }
  const tied = candidates.filter((c) => Math.abs(c.score - bestScore) < 0.001);
  return state.rng.pick(tied).action;
}

/**
 * Evaluates a unit's `script: ScriptRule[]` in order.
 * Returns the first matching legal action (marking `once` rules as fired),
 * or `null` to fall back to tactical AI.
 */
function evaluateScript(
  state: BattleState,
  side: Side,
  unit: CombatantState,
  pack: ContentPack
): BattleAction | null {
  const script = unit.script;
  if (!script || script.length === 0) return null;

  const legal = getLegalActions(state, side, pack);
  const team = getTeam(state, side);

  for (let i = 0; i < script.length; i++) {
    const rule = script[i]!;
    if (!matchesRule(state, unit, rule, i)) continue;

    const action = resolveScriptAction(rule, unit, legal, team.units, pack);
    if (!action) continue;

    if (rule.when.once) {
      unit.firedScriptRules.push(i);
    }
    return action;
  }

  return null;
}

function matchesRule(
  state: BattleState,
  unit: CombatantState,
  rule: ScriptRule,
  ruleIndex: number
): boolean {
  const { when } = rule;

  if (when.once && unit.firedScriptRules.includes(ruleIndex)) {
    return false;
  }
  if (when.turn !== undefined && state.round !== when.turn) {
    return false;
  }
  if (when.turnMod !== undefined) {
    const rem = when.remainder ?? 0;
    if (state.round % when.turnMod !== rem) return false;
  }
  if (when.hpBelowPct !== undefined) {
    const pct = (unit.hp / unit.maxHp) * 100;
    if (pct >= when.hpBelowPct) return false;
  }
  if (when.weather !== undefined && state.weather?.id !== when.weather) {
    return false;
  }
  if (when.weatherNot !== undefined && state.weather?.id === when.weatherNot) {
    return false;
  }
  if (when.roundsActiveAtLeast !== undefined && state.round - (unit.enteredRound ?? 0) < when.roundsActiveAtLeast) {
    return false;
  }

  return true;
}

function resolveScriptAction(
  rule: ScriptRule,
  unit: CombatantState,
  legal: ReturnType<typeof getLegalActions>,
  teamUnits: readonly CombatantState[],
  pack: ContentPack
): BattleAction | null {
  if (rule.action.type === "PASS") {
    return { type: "PASS" };
  }

  if (rule.action.type === "TELEGRAPH") {
    if (legal.isStunned) return null;
    const ab = pack.core.abilities[rule.action.abilityId];
    if (!ab) return null;
    return {
      type: "TELEGRAPH",
      abilityId: rule.action.abilityId,
      label: rule.action.label ?? ab.name
    };
  }

  if (rule.action.type === "SWAP") {
    const target = rule.action.targetIndex;
    if (target !== undefined) {
      if (legal.legalSwapIndices.includes(target) && isUnitAlive(teamUnits[target]!)) {
        return { type: "SWAP", targetIndex: target };
      }
      return null;
    }
    if (legal.legalSwapIndices.length > 0) {
      return { type: "SWAP", targetIndex: legal.legalSwapIndices[0]! };
    }
    return null;
  }

  if (rule.action.type === "ABILITY") {
    const slot = findAbilitySlot(unit, rule.action.abilityId);
    if (slot !== null) {
      if (!legal.canUseAbility[slot]) return null;
      return { type: "ABILITY", abilityIndex: slot };
    }
    if (!legal.isStunned && pack.core.abilities[rule.action.abilityId]) {
      return { type: "SCRIPT_ABILITY", abilityId: rule.action.abilityId };
    }
    return null;
  }

  return null;
}

/**
 * Selects the best living reserve unit for the enemy side after a KO.
 */
export function chooseAiForcedSwap(
  state: BattleState,
  side: Side,
  pack: ContentPack
): number {
  const indices = getLegalSwapIndices(state, side);
  if (indices.length === 0) {
    throw new Error(`No living reserves available for ${side} forced swap.`);
  }
  if (indices.length === 1) return indices[0]!;

  const team = getTeam(state, side);
  const opponent = getActiveUnit(state, getOpponentSide(side));

  let bestIndex = indices[0]!;
  let bestScore = -Infinity;

  for (const idx of indices) {
    const unit = team.units[idx]!;
    let score = unit.hp / unit.maxHp * 10;

    // Prefer units with a strong offensive ability against opponent
    if (
      unit.abilities.some((abId) => {
        const ab = pack.getAbility(abId);
        return getEffectiveness(ab.family, opponent.family) === "strong";
      })
    ) {
      score += 30;
    }

    // Avoid units weak defensively to opponent's family
    if (getEffectiveness(opponent.family, unit.family) === "strong") {
      score -= 20;
    }

    if (score > bestScore) {
      bestScore = score;
      bestIndex = idx;
    }
  }

  return bestIndex;
}
