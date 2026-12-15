/**
 * Headless Combat Engine Types — State, Actions, and TurnEvent[] Discriminated Union.
 * Zero DOM or Three.js imports.
 */

import type {
  AbilityStyle,
  AiProfile,
  BaseStats,
  BossPhaseDef,
  FamilyId,
  ScriptRule
} from "../data/types.js";
import type { Effectiveness } from "./families.js";
import type { SeededRng } from "./rng.js";
import type { XpAwardResult } from "./stats.js";

export type Side = "player" | "enemy";

export type AbilitySlot = 0 | 1 | 2;

export type BattleAction =
  | { type: "ABILITY"; abilityIndex: AbilitySlot; allyTargetIndex?: number }
  | { type: "SCRIPT_ABILITY"; abilityId: string }
  | { type: "TELEGRAPH"; abilityId: string; label: string }
  | { type: "SWAP"; targetIndex: number }
  | { type: "HEAL" }
  | { type: "PASS" };

export interface ActiveStatus {
  id: string;
  duration: number;
  /** For DoTs/HoTs */
  base?: number;
  healPct?: number;
  family?: FamilyId;
  sourcePower?: number;
  sourceUnitId?: string;
  /** For undead_immortal: expires at end of this round number */
  expiresAfterRound?: number;
}

export interface DelayedStrike {
  id: string;
  abilityId: string;
  abilityName: string;
  family: FamilyId;
  base: number;
  sourcePower: number;
  sourceSide: Side;
  sourceUnitId: string;
  targetSide: Side;
  roundsRemaining: number;
}

export interface ActiveWeather {
  id: string;
  name: string;
  roundsRemaining: number;
}

export interface CombatantState {
  /** Unique runtime slot identifier, e.g. "player:0" or "enemy:0" */
  slotId: string;
  side: Side;
  teamIndex: number;
  unitId: string;
  name: string;
  family: FamilyId;
  level: number;
  xp: number;
  rank: number;
  hpMultiplier: number;
  baseStats: BaseStats;
  maxHp: number;
  hp: number;
  power: number;
  speed: number;
  abilities: [string, string, string];
  cooldowns: [number, number, number];
  /** Per-companion cooldown for universal Field Draught self-heal */
  healCooldown: number;
  statuses: ActiveStatus[];
  isBoss: boolean;
  bossDamageReduction: number;
  /** Cannot take direct or DoT damage (0 dmg); still staggerable/stunnable. */
  invulnerable: boolean;
  /** Objective target (e.g. Collection-Line); breaking `objectiveCount` wins immediately. */
  isObjectiveTarget: boolean;
  /** Book 4 Tension-Lock: never acts. */
  holdsStill?: boolean;
  /** Book 4: actions still to lose (lantern pin, rearing back after a lock is set). */
  restTurns?: number;
  /** Round this unit last came onto the field (0 at battle start). */
  enteredRound?: number;
  aiProfile?: AiProfile;
  script?: ScriptRule[];
  phases?: BossPhaseDef[];
  triggeredPhaseIds: string[];
  pendingTelegraph: { abilityId: string; label: string } | null;
  firedScriptRules: number[];
  /** Equipped Field Trinket ID (passive) */
  trinketId?: string | null;
  usedTrinketEndure: boolean;
  tallyPinBoostRound: number;
  /** Passive tracking */
  usedMechanicalRevive: boolean;
  usedUndeadPassive: boolean;
  /** Harvest-Born Reseeding: once per battle, survive a lethal hit at 1 HP */
  usedHarvestBornReseeding: boolean;
  /** Book 4 Gust-Shell: the round in which this unit last had a hit halved. */
  gustShellRound: number;
  /** Hollowed Year Borrowed Time: once per battle, slips out of the present below 50% HP */
  usedBorrowedTime?: boolean;
  dealtDamageThisRound: boolean;
  actedThisRound: boolean;
  /** Dragonkin Execution passive: pending becomes active next round */
  dragonkinBuffPending: boolean;
  dragonkinBuffActive: boolean;
  /** Consecutive ramp ability tracking */
  lastRampAbilityId: string | null;
  rampStacks: number;
  /** Sprite & scale metadata (passthrough for stage/HUD) */
  sprite?: string;
  scale?: number;
}

export interface TeamState {
  side: Side;
  units: CombatantState[];
  activeIndex: number;
}

export type BattlePhase = "AWAITING_ACTION" | "AWAITING_FORCED_SWAP" | "FINISHED";

export interface BattleState {
  encounterId: string;
  encounterTitle: string;
  arenaId: string;
  aiProfile: AiProfile;
  xpReward: number;
  isBoss: boolean;
  bossDamageReduction: number;
  /** Bearing / Stance duel: enemy HP reads as Bearing, it yields at 0, and defeat has no Retry. */
  bearingDuel: boolean;
  /** Book 4 Deck Duel: defeat offers no Retry. */
  noRetry: boolean;
  /** Book 4 Deck Duel: the boss yielded, so the player has won. */
  enemyYielded: boolean;
  /** Ashen-district exposure: the player squad started at -10% HP (no Gilt-grain carried). */
  weathered: boolean;
  /** Objective-based win condition (0 = standard KO victory). */
  objectiveCount: number;
  objectivesBroken: number;
  objectiveLabel: string;
  seed: number;
  rng: SeededRng;
  round: number;
  phase: BattlePhase;
  winner: Side | null;
  weather: ActiveWeather | null;
  delayedStrikes: DelayedStrike[];
  player: TeamState;
  enemy: TeamState;
  lastEnemySwapRound: number;
}

export interface PlayerSquadMemberInput {
  unitId: string;
  level: number;
  xp?: number;
  /** Optional current HP (for Hard Mode persistence). Defaults to maxHp. */
  hp?: number;
  rank?: number;
  /** Optional 3-move loadout override (defaults to unitDef.abilities). */
  loadout?: [string, string, string];
  /** Optional equipped Field Trinket ID. */
  trinketId?: string | null;
}

export interface CreateBattleOptions {
  encounterId: string;
  playerSquad: readonly PlayerSquadMemberInput[];
  seed?: number;
  /** Optional starting HP fraction (0..1] for enemies, e.g. 0.85 after P4 furnace blast. */
  startHpPct?: number;
  /** Optional starting weather ID on Round 1, e.g. "scorched_earth" after P4 furnace blast. */
  startWeather?: string;
  /** Ashen-district exposure: player units start at -10% of their max HP (never below 1). */
  weathered?: boolean;
  /** Optional pre-broken objective count at battle start (e.g. 1 when Wren is Sworn). */
  startObjectivesBroken?: number;
}

export interface LegalActionsInfo {
  canUseAbility: [boolean, boolean, boolean];
  canHeal: boolean;
  legalSwapIndices: number[];
  canPass: boolean;
  isStunned: boolean;
  /** True when active unit is stunned with no legal swaps (engine auto-skips). */
  autoSkip: boolean;
}

export type PassiveName =
  | "humanoid_recovery"
  | "dragonkin_execution"
  | "flying_swiftness"
  | "undead_damned"
  | "critter_elusive"
  | "magic_spellshield"
  | "elemental_weatherproof"
  | "beast_enrage"
  | "hollowed_year_borrowed_time"
  | "aquatic_purity"
  | "mechanical_failsafe"
  | "brass_automaton_wound_spring"
  | "harvest_born_reseeding"
  | "court_clockwork_chime_wound"
  | "glass_frozen_brittle_shell"
  | "unnamed_echo_borrowed_name"
  | "drag_wrought_undertow"
  | "wind_born_gust_shell"
  | "rears_back"
  | "sky_beast_thermal_pack"
  | "assessor_clerk_lead_stamped"
  | "ledger_construct_iron_bound"
  | "chalk_echo_smudge"
  | "marked_prey"
  | "dragons_sign"
  | "invulnerable";

export type TurnEvent =
  | {
      type: "ROUND_START";
      round: number;
      firstSide: Side;
      speedTie: boolean;
    }
  | {
      type: "UNIT_SWAPPED";
      side: Side;
      fromIndex: number;
      toIndex: number;
      unitId: string;
      unitName: string;
      forced: boolean;
    }
  | {
      type: "ABILITY_USED";
      side: Side;
      unitId: string;
      unitName: string;
      abilityId: string;
      abilityName: string;
      family: FamilyId;
      style?: AbilityStyle;
    }
  | {
      type: "TURN_PASSED";
      side: Side;
      unitId: string;
      unitName: string;
    }
  | {
      type: "TURN_SKIPPED";
      side: Side;
      unitId: string;
      unitName: string;
      reason: "stunned";
    }
  | {
      type: "ATTACK_MISSED";
      attackerSide: Side;
      attackerId: string;
      targetSide: Side;
      targetId: string;
      abilityId: string;
      reason: "accuracy" | "deflected";
    }
  | {
      type: "DAMAGE";
      sourceSide: Side;
      sourceId: string;
      targetSide: Side;
      targetId: string;
      targetName: string;
      amount: number;
      effectiveness: Effectiveness;
      sourceKind: "ability" | "dot" | "weather" | "delayed";
      abilityId?: string;
      statusId?: string;
      hitIndex?: number;
      totalHits?: number;
      cappedByMagic?: boolean;
      reducedByBoss?: boolean;
      reducedBySandstorm?: boolean;
      amplifiedByHowl?: boolean;
      targetHpAfter: number;
      targetMaxHp: number;
    }
  | {
      type: "HEAL";
      side: Side;
      unitId: string;
      unitName: string;
      amount: number;
      sourceKind: "ability" | "hot" | "passive";
      abilityId?: string;
      statusId?: string;
      hpAfter: number;
      maxHp: number;
    }
  | {
      type: "STATUS_APPLIED";
      side: Side;
      unitId: string;
      unitName: string;
      statusId: string;
      statusName: string;
      duration: number;
    }
  | {
      type: "STATUS_EXPIRED";
      side: Side;
      unitId: string;
      unitName: string;
      statusId: string;
      statusName: string;
    }
  | {
      type: "STATUS_IMMUNE";
      side: Side;
      unitId: string;
      unitName: string;
      statusId: string;
      reason: "boss" | "critter" | "weather" | "stun_immune" | "root_immune" | "seal_bearer";
    }
  | {
      type: "WEATHER_CHANGED";
      weatherId: string;
      weatherName: string;
      duration: number;
      sourceSide: Side;
    }
  | {
      type: "WEATHER_EXPIRED";
      weatherId: string;
      weatherName: string;
    }
  | {
      type: "DELAYED_STRIKE_QUEUED";
      sourceSide: Side;
      targetSide: Side;
      abilityId: string;
      abilityName: string;
      roundsRemaining: number;
    }
  | {
      type: "PASSIVE_TRIGGERED";
      side: Side;
      unitId: string;
      unitName: string;
      passive: PassiveName;
      detail?: string;
    }
  | {
      type: "TRINKET_TRIGGERED";
      side: Side;
      unitId: string;
      unitName: string;
      trinketId: string;
      trinketName: string;
      detail: string;
    }
  | {
      type: "PHASE_CHANGED";
      side: Side;
      unitId: string;
      unitName: string;
      phaseId: string;
      banner: string;
      phaseBackdrop?: string;
      phaseSprite?: string;
    }
  | {
      type: "TELEGRAPH_STARTED";
      side: Side;
      unitId: string;
      unitName: string;
      abilityId: string;
      label: string;
    }
  | {
      type: "TELEGRAPH_CANCELLED";
      side: Side;
      unitId: string;
      unitName: string;
      abilityId: string;
      label: string;
      reason: "stunned";
    }
  | {
      type: "UNIT_KO";
      side: Side;
      unitId: string;
      unitName: string;
      reason: "damage" | "undead_expired";
    }
  | {
      type: "OBJECTIVE_PROGRESS";
      broken: number;
      total: number;
      unitId: string;
      unitName: string;
      label: string;
    }
  | {
      type: "FORCED_SWAP_REQUIRED";
      side: Side;
      legalSwapIndices: number[];
    }
  | {
      type: "BATTLE_END";
      winner: Side;
      round: number;
      xpResults: XpAwardResult[];
    };

export interface RoundResolution {
  events: TurnEvent[];
  phase: BattlePhase;
  winner: Side | null;
}
