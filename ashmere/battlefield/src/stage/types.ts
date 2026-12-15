/**
 * Ashmere 2.5D Diorama Stage — Types & Interfaces (Milestone 4).
 */

import type { FamilyId, SpriteSheetDef } from "../data/types.js";
import type { Side, TurnEvent } from "../engine/types.js";

export type CameraMode = "gentle_pan" | "static";

export interface StageUnitSpec {
  side: Side;
  unitId: string;
  name: string;
  family: FamilyId;
  sprite?: string;
  attackSprite?: string;
  castSprite?: string;
  attackSheet?: SpriteSheetDef;
  scale?: number;
  isBoss?: boolean;
  hp: number;
  maxHp: number;
}

export type FloatingCalloutKind =
  | "damage"
  | "strong"
  | "weak"
  | "heal"
  | "miss"
  | "status"
  | "passive"
  | "weather";

export interface FloatingCallout {
  side: Side | "center";
  text: string;
  kind: FloatingCalloutKind;
}

export interface StageOptions {
  container: HTMLElement;
  arenaId?: string;
  arenaBackdropUrl?: string;
  arenaForegroundUrl?: string;
  phaseBackdrops?: Readonly<Record<string, string>>;
  weatherBackdrops?: Readonly<Record<string, string>>;
  cameraMode?: CameraMode;
  /** Override mobile detection (defaults to viewport/pointer heuristic). */
  isMobile?: boolean;
  /** Optional callback for HUD floating combat text callouts. */
  onCallout?: (callout: FloatingCallout) => void;
  /** Optional callback fired before each TurnEvent beat starts (for HUD live sync). */
  onEvent?: (event: TurnEvent) => void;
  /** Optional callback fired when the arena backdrop shifts (e.g. Boss Phase 2 / Weather). */
  onBackdropChange?: (url: string) => void;
  /** Optional callback fired on camera pan so a full-bleed DOM backdrop stays in parallax sync. */
  onParallaxChange?: (offsetX: number) => void;
}

export interface PlayEventsContext {
  /** Resolves a swapped-in unit's display spec when UNIT_SWAPPED fires. */
  resolveUnit?: (side: Side, unitId: string) => StageUnitSpec | undefined;
  /** Override beat duration in ms (default ~550ms). */
  beatMs?: number;
  /** Bearing duel: the enemy yields at 0 instead of a KO (no fall animation). */
  bearingDuel?: boolean;
}

export interface BattleStageController {
  setUnits(player: StageUnitSpec, enemy: StageUnitSpec): void;
  setReserves?(playerReserves: readonly StageUnitSpec[], enemyReserves: readonly StageUnitSpec[]): void;
  swapUnit(side: Side, unit: StageUnitSpec): Promise<void>;
  setWeather(weatherId: string | null): void;
  setArenaBackdrop?(keyOrUrl: string): void;
  setUnitSprite?(side: Side, url: string): void;
  setCameraMode(mode: CameraMode): void;
  getCameraMode(): CameraMode;
  playEvents(events: readonly TurnEvent[], context?: PlayEventsContext): Promise<void>;
  cancelPlayback(): void;
  resize(width?: number, height?: number): void;
  pause(): void;
  resume(): void;
  dispose(): void;
}
