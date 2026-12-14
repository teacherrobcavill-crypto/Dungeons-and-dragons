/**
 * Ashmere 2.5D Pet Battle Combat Module — SugarCube Bridge Types (Milestone 6).
 */

import type { BattleHudController, BattleHudOptions } from "../hud/types.js";
import type { CameraMode, BattleStageController, StageOptions } from "../stage/types.js";

export const CAMPAIGN_SCHEMA_VERSION = 1 as const;

export interface CampaignUnitRecord {
  unitId: string;
  level: number;
  xp: number;
  hp: number;
  rank?: number;
  loadout?: [string, string, string];
  trinketId?: string | null;
}

export interface CampaignState {
  schemaVersion: typeof CAMPAIGN_SCHEMA_VERSION;
  bookId: string;
  hardMode: boolean;
  cameraMode: CameraMode;
  lastSquadIds: string[];
  unlockedTrinkets?: string[];
  compendium: CampaignUnitRecord[];
}

export interface RecruitCompanionOptions {
  minLevel?: number;
  scaleToMedian?: boolean;
}

export interface CampaignRosterRow {
  unitId: string;
  name: string;
  family: string;
  level: number;
  xp: number;
  xpNext: number;
  hp: number;
  maxHp: number;
  downed: boolean;
  loadout?: [string, string, string];
  unlockedAbilities?: string[];
  trinketId?: string | null;
}

export interface BattleStartOptions {
  /** Mount target element or CSS selector / element ID (optional when createHud is supplied). */
  container?: HTMLElement | string;
  /** Encounter ID in the book data pack, e.g. "ashmere:refinery-skirmish". */
  encounterId: string;
  /** Book ID (defaults to "ashmere"). */
  bookId?: string;
  /** Passage name to navigate to on Victory Continue. */
  onWin?: string;
  /** Passage name to navigate to on Defeat Continue. */
  onLose?: string;
  /** Optional explicit campaign state (defaults to SugarCube State.variables.campaign). */
  campaign?: CampaignState;
  /** Optional deterministic PRNG seed for testing. */
  seed?: number;
  /** Optional starting enemy HP fraction (0..1], e.g. 0.85 after P4 furnace blast. */
  startHpPct?: number;
  /** Optional starting weather ID on Round 1, e.g. "scorched_earth". */
  startWeather?: string;
  /** Ashen-district exposure: squad starts at -10% HP and the HUD shows a one-line notice. */
  weathered?: boolean;
  /** Optional pre-broken objective count at battle start (e.g. 1 when Wren is Sworn). */
  startObjectivesBroken?: number;
  /** Optional animation beat duration in ms (defaults to stage default ~550ms). */
  beatMs?: number;
  /** Optional navigation callback (defaults to SugarCube Engine.play). */
  onNavigate?: (passageName: string, outcome: "victory" | "defeat") => void;
  /** Optional stage factory override (useful for headless testing without WebGL). */
  createStage?: (options: StageOptions) => BattleStageController;
  /** Optional HUD factory override (useful for headless session testing without DOM). */
  createHud?: (options: BattleHudOptions) => BattleHudController;
  /** Optional teardown registrar override (defaults to SugarCube `:passagestart` hook). */
  registerTeardown?: (dispose: () => void) => () => void;
}

export interface SugarCubeStateLike {
  variables?: Record<string, unknown>;
}

export interface SugarCubeEngineLike {
  play?: (passageName: string) => void;
}

export interface JQueryLike {
  (target: unknown): {
    one(event: string, handler: () => void): void;
    off(event: string, handler?: () => void): void;
  };
}
