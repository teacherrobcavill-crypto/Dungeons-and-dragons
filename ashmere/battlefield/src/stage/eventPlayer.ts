/**
 * Sequential TurnEvent[] Animation Player (~550ms beat).
 *
 * Decoupled from Three.js via `StageAnimationDriver` so playback order,
 * timing, callouts, and cancellation can be unit-tested in Node.
 */

import type { FamilyId } from "../data/types.js";
import { formatPassiveLabel } from "../engine/families.js";
import type { Side, TurnEvent } from "../engine/types.js";
import type { FloatingCallout, PlayEventsContext, StageUnitSpec } from "./types.js";

export const DEFAULT_BEAT_MS = 550;

export interface StageAnimationDriver {
  lunge(side: Side): void;
  castLift(side: Side): void;
  launchProjectile?(fromSide: Side, family: FamilyId): void;
  hitFlash(side: Side, kind: "normal" | "strong" | "weak" | "dot"): void;
  healPulse(side: Side): void;
  dodge(side: Side): void;
  ko(side: Side): void;
  setStatusVisual(side: Side, statusId: string, active: boolean): void;
  setWeather(weatherId: string | null): void;
  setArenaBackdrop?(keyOrUrl: string): void;
  setUnitSprite?(side: Side, url: string): void;
  swapUnit(side: Side, unit: StageUnitSpec): Promise<void>;
  focusSide(side: Side | null): void;
  shake(intensity: number): void;
  emitCallout(callout: FloatingCallout): void;
  onEvent?(event: TurnEvent): void;
}

export class TurnEventPlayer {
  private readonly driver: StageAnimationDriver;
  private activeTimer: ReturnType<typeof setTimeout> | null = null;
  private activeResolve: (() => void) | null = null;
  private cancelled = false;
  private playing = false;

  constructor(driver: StageAnimationDriver) {
    this.driver = driver;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public cancel(): void {
    this.cancelled = true;
    if (this.activeTimer !== null) {
      clearTimeout(this.activeTimer);
      this.activeTimer = null;
    }
    if (this.activeResolve) {
      const resolve = this.activeResolve;
      this.activeResolve = null;
      resolve();
    }
    this.playing = false;
  }

  public async play(
    events: readonly TurnEvent[],
    context: PlayEventsContext = {}
  ): Promise<void> {
    this.cancel();
    this.cancelled = false;
    this.playing = true;

    const beatMs = context.beatMs ?? DEFAULT_BEAT_MS;

    try {
      let inAftermath = false;
      for (const ev of events) {
        if (this.cancelled) break;
        // A breath between the last move and end-of-round damage.
        if (!inAftermath && ev.type === "DAMAGE" && (ev.sourceKind === "dot" || ev.sourceKind === "weather")) {
          inAftermath = true;
          await this.sleep(Math.round(beatMs * 0.8));
          if (this.cancelled) break;
        }
        this.driver.onEvent?.(ev);
        const waitMs = await this.dispatchEvent(ev, beatMs, context);
        if (this.cancelled) break;
        if (waitMs > 0) {
          await this.sleep(waitMs);
        }
      }
    } finally {
      this.driver.focusSide(null);
      this.playing = false;
    }
  }

  private async dispatchEvent(
    ev: TurnEvent,
    beatMs: number,
    context: PlayEventsContext
  ): Promise<number> {
    switch (ev.type) {
      case "ROUND_START":
        this.driver.focusSide(null);
        return Math.round(beatMs * 0.25);

      case "UNIT_SWAPPED": {
        const spec = context.resolveUnit?.(ev.side, ev.unitId);
        this.driver.focusSide(ev.side);
        if (spec) {
          await this.driver.swapUnit(ev.side, spec);
        }
        return Math.round(beatMs * 0.45);
      }

      case "ABILITY_USED":
        this.driver.focusSide(ev.side);
        if (ev.style === "spell") {
          this.driver.castLift(ev.side);
          this.driver.launchProjectile?.(ev.side, ev.family);
        } else if (ev.style === "buff") {
          this.driver.castLift(ev.side);
        } else {
          this.driver.lunge(ev.side);
        }
        return Math.round(beatMs * 0.65);

      case "TURN_PASSED":
        this.driver.emitCallout({ side: ev.side, text: "PASS", kind: "status" });
        return Math.round(beatMs * 0.55);

      case "TURN_SKIPPED":
        this.driver.emitCallout({ side: ev.side, text: "STUNNED", kind: "status" });
        return Math.round(beatMs * 0.65);

      case "ATTACK_MISSED":
        this.driver.dodge(ev.targetSide);
        this.driver.emitCallout({
          side: ev.targetSide,
          text: ev.reason === "deflected" ? "DEFLECTED" : "MISS",
          kind: "miss"
        });
        return Math.round(beatMs * 0.75);

      case "DAMAGE": {
        // Burns, bleeds and weather are not a second attack: no slash or shake, and say what they are.
        if (ev.sourceKind === "dot" || ev.sourceKind === "weather") {
          const cause = (ev.statusId ?? "weather").replace(/_/g, " ").toUpperCase();
          this.driver.focusSide(null);
          this.driver.hitFlash(ev.targetSide, "dot");
          this.driver.emitCallout({
            side: ev.targetSide,
            text: `${cause} -${ev.amount}`,
            kind: "status"
          });
          return Math.round(beatMs * 1.1);
        }
        const hitKind =
          ev.effectiveness === "strong"
            ? "strong"
            : ev.effectiveness === "weak"
              ? "weak"
              : "normal";
        this.driver.hitFlash(ev.targetSide, hitKind);
        this.driver.shake(hitKind === "strong" ? 0.22 : 0.1);

        const suffix =
          ev.effectiveness === "strong" ? " ▲" : ev.effectiveness === "weak" ? " ▼" : "";
        const calloutKind =
          ev.effectiveness === "strong"
            ? "strong"
            : ev.effectiveness === "weak"
              ? "weak"
              : "damage";

        this.driver.emitCallout({
          side: ev.targetSide,
          text: `-${ev.amount}${suffix}`,
          kind: calloutKind
        });
        // Multi-hits use a snappier cadence per strike
        const mult = ev.totalHits && ev.totalHits > 1 ? 0.52 : 1.0;
        return Math.round(beatMs * mult);
      }

      case "HEAL":
        if (ev.amount > 0) {
          this.driver.healPulse(ev.side);
          this.driver.emitCallout({
            side: ev.side,
            text: `+${ev.amount}`,
            kind: "heal"
          });
          return Math.round(beatMs * 0.75);
        }
        return 0;

      case "STATUS_APPLIED":
        this.driver.setStatusVisual(ev.side, ev.statusId, true);
        if (ev.statusId === "deflecting") {
          this.driver.castLift(ev.side);
        }
        this.driver.emitCallout({
          side: ev.side,
          text: ev.statusName,
          kind: "status"
        });
        return Math.round(beatMs * 0.5);

      case "STATUS_EXPIRED":
        this.driver.setStatusVisual(ev.side, ev.statusId, false);
        return Math.round(beatMs * 0.2);

      case "STATUS_IMMUNE":
        this.driver.emitCallout({
          side: ev.side,
          text: "IMMUNE",
          kind: "miss"
        });
        return Math.round(beatMs * 0.55);

      case "WEATHER_CHANGED":
        this.driver.setWeather(ev.weatherId);
        this.driver.emitCallout({
          side: "center",
          text: ev.weatherName,
          kind: "weather"
        });
        return Math.round(beatMs * 0.8);

      case "WEATHER_EXPIRED":
        this.driver.setWeather(null);
        return Math.round(beatMs * 0.35);

      case "DELAYED_STRIKE_QUEUED":
        this.driver.emitCallout({
          side: ev.targetSide,
          text: `${ev.abilityName} (${ev.roundsRemaining}r)`,
          kind: "status"
        });
        return Math.round(beatMs * 0.55);

      case "PASSIVE_TRIGGERED":
        this.driver.emitCallout({
          side: ev.side,
          text: formatPassiveLabel(ev.passive),
          kind: "passive"
        });
        return Math.round(beatMs * 0.45);

      case "TRINKET_TRIGGERED":
        this.driver.emitCallout({
          side: ev.side,
          text: `${ev.trinketName}!`,
          kind: "passive"
        });
        return Math.round(beatMs * 0.5);

      case "PHASE_CHANGED": {
        this.driver.shake(0.28);
        if (ev.phaseBackdrop) {
          this.driver.setArenaBackdrop?.(ev.phaseBackdrop);
        }
        if (ev.phaseSprite) {
          this.driver.setUnitSprite?.(ev.side, ev.phaseSprite);
        }
        this.driver.emitCallout({
          side: "center",
          text: ev.banner,
          kind: "strong"
        });
        const g = globalThis as unknown as {
          setup?: { audio?: { playStinger?: (id: string) => void } };
          SugarCube?: { setup?: { audio?: { playStinger?: (id: string) => void } } };
        };
        const audio = g.setup?.audio ?? g.SugarCube?.setup?.audio;
        if (audio && typeof audio.playStinger === "function") {
          audio.playStinger(
            ev.phaseId === "overpressure" ? "stinger-overpressure" : "stinger-breakwater-gutter"
          );
        }
        return Math.round(beatMs * 1.15);
      }

      case "TELEGRAPH_STARTED":
        this.driver.castLift(ev.side);
        this.driver.emitCallout({
          side: ev.side,
          text: `⚠ ${ev.label}`,
          kind: "strong"
        });
        return Math.round(beatMs * 0.85);

      case "TELEGRAPH_CANCELLED":
        this.driver.emitCallout({
          side: ev.side,
          text: "INTERRUPTED!",
          kind: "status"
        });
        return Math.round(beatMs * 0.65);

      case "OBJECTIVE_PROGRESS":
        this.driver.shake(0.22);
        this.driver.emitCallout({
          side: "enemy",
          text: `${ev.label.toUpperCase()}: ${ev.broken} / ${ev.total}`,
          kind: "strong"
        });
        return Math.round(beatMs * 1.0);

      case "UNIT_KO":
        if (context.bearingDuel && ev.side === "enemy") {
          // The Grey Knight cannot be harmed: a formal yield, no fall and no shake.
          this.driver.emitCallout({
            side: ev.side,
            text: "YIELDS",
            kind: "status"
          });
          return Math.round(beatMs * 1.25);
        }
        this.driver.ko(ev.side);
        this.driver.shake(0.26);
        this.driver.emitCallout({
          side: ev.side,
          text: "KO!",
          kind: "strong"
        });
        return Math.round(beatMs * 1.25);

      case "FORCED_SWAP_REQUIRED":
        this.driver.focusSide(null);
        return 0;

      case "BATTLE_END":
        this.driver.focusSide(null);
        return Math.round(beatMs * 0.6);
    }
  }

  private sleep(ms: number): Promise<void> {
    if (ms <= 0 || this.cancelled) return Promise.resolve();
    return new Promise((resolve) => {
      this.activeResolve = resolve;
      this.activeTimer = setTimeout(() => {
        this.activeTimer = null;
        this.activeResolve = null;
        resolve();
      }, ms);
    });
  }
}
