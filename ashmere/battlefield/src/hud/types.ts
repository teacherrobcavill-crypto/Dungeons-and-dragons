/**
 * Ashmere 2.5D Pet Battle Combat Module — HUD Types & Contracts (Milestone 5).
 */

import type { AbilityDef, ContentPack, EncounterDef, FamilyId } from "../data/types.js";
import type { Effectiveness } from "../engine/families.js";
import type { XpAwardResult } from "../engine/stats.js";
import type { BattleAction, BattleState, Side, TurnEvent } from "../engine/types.js";
import type { CameraMode, FloatingCallout } from "../stage/types.js";

export interface CompendiumRosterEntry {
  unitId: string;
  name: string;
  family: FamilyId;
  level: number;
  xp: number;
  maxHp: number;
  hp: number;
  power: number;
  speed: number;
  rank: number;
  sprite?: string;
  loadout?: [string, string, string];
  unlockedAbilities?: string[];
  trinketId?: string | null;
}

export interface TeamSelectConfig {
  encounter: EncounterDef;
  roster: readonly CompendiumRosterEntry[];
  lastSquadIds: readonly string[];
  unlockedTrinkets?: readonly string[];
  hardMode: boolean;
  /** True if Hard Mode auto-rallied 0-standing companions to 1 HP. */
  autoRallied?: boolean;
  maxSquadSize?: number;
  pack: ContentPack;
}

export interface AbilityButtonViewModel {
  slot: 0 | 1 | 2;
  hotkey: "1" | "2" | "3";
  ability: AbilityDef;
  familyName: string;
  effectiveness: Effectiveness;
  accuracy: number;
  cooldown: number;
  estimatedDamage: number;
  conditionMet: boolean;
  disabled: boolean;
  stunned: boolean;
}

export interface CombatLogEntry {
  round: number;
  text: string;
  tone: "neutral" | "damage" | "strong" | "weak" | "heal" | "status" | "weather" | "ko" | "system";
}

export interface BattleHudCallbacks {
  onAction?: (action: BattleAction) => void;
  onCameraModeChange?: (mode: CameraMode) => void;
  onTeamConfirm?: (selectedUnitIds: string[]) => void;
  onLoadoutChange?: (unitId: string, loadout: [string, string, string]) => void;
  onTrinketEquip?: (unitId: string, trinketId: string | null) => { movedFromUnitId?: string };
  onVictoryContinue?: () => void;
  onDefeatRetry?: () => void;
  onDefeatContinue?: () => void;
}

export interface BattleHudOptions {
  container: HTMLElement;
  pack: ContentPack;
  cameraMode?: CameraMode;
  callbacks?: BattleHudCallbacks;
}

export interface BattleHudController {
  /** Returns the inner stage mount container where BattleStage attaches its canvas. */
  getStageContainer(): HTMLElement;
  /** Updates the full-bleed arena background enveloping the battle card (crossfades on change). */
  setArenaBackdrop?(url: string): void;
  /** Sets the arena's ambient atmospheric backdrop layer (mist, brazier glow, starlight). */
  setArenaAtmosphere?(arenaId: string): void;
  /** Applies gentle horizontal parallax offset to the full-bleed arena background. */
  setBackdropParallax?(offsetX: number): void;
  /** Renders live BattleState into unit frames, weather pill, dock, and swap drawer. */
  renderBattle(state: BattleState, inputLocked?: boolean): void;
  /** Appends formatted tactical feed entries from TurnEvents. */
  appendLogEvents(events: readonly TurnEvent[], currentRound: number): void;
  /** Updates the live hanging Action Ribbons beneath the nameplates as each turn beat plays. */
  handleLiveEvent?(event: TurnEvent): void;
  /** Clears the tactical combat log (e.g. on Retry). */
  clearLog(): void;
  /** Appends one pre-formatted line to the tactical log (e.g. the Ashen-exposure notice). */
  appendLogEntry?(entry: CombatLogEntry): void;
  /** Spawns a floating combat text callout over the stage. */
  showCallout(callout: FloatingCallout): void;
  /** Displays the pre-battle Team Select overlay. */
  showTeamSelect(config: TeamSelectConfig): void;
  /** Hides the Team Select overlay. */
  hideTeamSelect(): void;
  /** Opens the slide-up Swap drawer (pass forced=true during AWAITING_FORCED_SWAP). */
  openSwapDrawer(state: BattleState, forced?: boolean): void;
  /** Closes the slide-up Swap drawer (ignored if forced). */
  closeSwapDrawer(): void;
  /** Shows the in-stage Victory overlay with XP & level-ups. */
  showVictory(state: BattleState, xpResults: readonly XpAwardResult[]): void;
  /** Shows the in-stage Defeat overlay with Retry + Continue (Continue only in a Bearing duel). */
  showDefeat(state: BattleState): void;
  /** Hides Victory / Defeat overlays. */
  hideResultOverlay(): void;
  /** Updates the camera mode indicator in the settings popover. */
  setCameraMode(mode: CameraMode): void;
  /** Tears down all DOM nodes, listeners, and timers cleanly. */
  dispose(): void;
}

export type HudResultSide = Side;
