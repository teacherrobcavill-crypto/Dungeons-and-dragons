/**
 * Things carried on the wind behind the fighters: leaves, snow, rain and the rest.
 * Positions are in painting pixels (the backdrops are 1280x720).
 */

import * as art from "./fxSprites.js";

export type DebrisKind =
  | "leaves"
  | "pages"
  | "chaff"
  | "ash"
  | "snow"
  | "rain"
  | "sleet"
  | "sand"
  | "embers"
  | "motes"
  | "puffs"
  | "smoke";

export interface WeatherLook {
  /** Steady wind in painting pixels a second; negative blows right to left. */
  wind: number;
  what: DebrisKind;
  count: number;
  lightning?: boolean;
}

/** The breeze on a fair day. */
export const BREEZE = 55;

export const WEATHER_LOOKS: Readonly<Record<string, WeatherLook>> = {
  darkness: { wind: 45, what: "puffs", count: 9 },
  sandstorm: { wind: -330, what: "sand", count: 70 },
  scorched_earth: { wind: 60, what: "embers", count: 24 },
  cleansing_rain: { wind: -90, what: "rain", count: 60 },
  arcane_winds: { wind: 170, what: "motes", count: 24 },
  gilded_noon: { wind: 40, what: "motes", count: 14 },
  chaff_gale: { wind: -300, what: "chaff", count: 26 },
  summer_thunder: { wind: -340, what: "rain", count: 70, lightning: true },
  scorch_smoke: { wind: 90, what: "smoke", count: 9 },
  wyrms_breath: { wind: 35, what: "puffs", count: 9 },
  rime_hush: { wind: 20, what: "snow", count: 24 },
  glass_sleet: { wind: -170, what: "sleet", count: 55 },
  thaw_gale: { wind: -270, what: "embers", count: 24 },
  bell_fog: { wind: 40, what: "puffs", count: 11 },
  becalm: { wind: 5, what: "puffs", count: 8 },
  squall_line: { wind: -370, what: "rain", count: 75, lightning: true },
  drag_tide: { wind: 30, what: "rain", count: 36 },
  cloud_surge: { wind: 90, what: "puffs", count: 12 },
  chalk_still: { wind: 4, what: "ash", count: 18 },
  lead_squall: { wind: -310, what: "rain", count: 65 },
  vault_hush: { wind: 4, what: "motes", count: 14 },
  audit_glare: { wind: 15, what: "motes", count: 12 }
};

/** 0..1: how hard the wind is surging right now. Irregular, with lulls between gusts. */
export function gustAt(t: number): number {
  const sum = Math.sin(t * 0.53) + 0.7 * Math.sin(t * 1.31 + 1.7) + 0.4 * Math.sin(t * 2.9 + 0.4);
  return Math.max(0, sum) / 2.1;
}

export interface Wind {
  /** Painting pixels a second, gusts included. */
  speed: number;
  gust: number;
}

interface Motion {
  /** Downward speed; negative rises. */
  fall: number;
  /** How much of the wind it picks up. */
  carry: number;
  /** Side-to-side and bobbing wander. */
  flutter: number;
  /** How quickly it takes up a change in wind. */
  drag: number;
  /** How readily a gust lifts it. */
  lift: number;
}

const MOTION: Readonly<Record<DebrisKind, Motion>> = {
  leaves: { fall: 48, carry: 1, flutter: 58, drag: 2.2, lift: 0.3 },
  pages: { fall: 34, carry: 0.8, flutter: 64, drag: 1.6, lift: 0.28 },
  chaff: { fall: 26, carry: 1.1, flutter: 46, drag: 3, lift: 0.22 },
  ash: { fall: 24, carry: 0.6, flutter: 24, drag: 2, lift: 0.16 },
  snow: { fall: 46, carry: 0.75, flutter: 24, drag: 2.4, lift: 0.1 },
  rain: { fall: 940, carry: 0.95, flutter: 0, drag: 8, lift: 0 },
  sleet: { fall: 420, carry: 1, flutter: 10, drag: 6, lift: 0 },
  sand: { fall: 30, carry: 1.7, flutter: 40, drag: 5, lift: 0.05 },
  embers: { fall: -78, carry: 0.55, flutter: 36, drag: 2, lift: 0.14 },
  motes: { fall: -11, carry: 0.28, flutter: 26, drag: 1.4, lift: 0.05 },
  puffs: { fall: -3, carry: 0.55, flutter: 8, drag: 1, lift: 0 },
  smoke: { fall: -16, carry: 0.65, flutter: 12, drag: 1, lift: 0.04 }
};

/**
 * The far edge of the fighting floor (0.58 of the painting's height). Everything drifts
 * behind it, in the distance, and has faded out before it gets there.
 */
export const HORIZON = 420;
/** Distant things cross the screen more slowly than near ones. */
const DISTANCE = 0.55;
const TOP = -50;
const MARGIN = 70;

interface Piece {
  x: number;
  y: number;
  /** 0 far .. 1 near. */
  depth: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  flip: number;
  flipRate: number;
  phase: number;
  variant: number;
}

/** The part of the painting that is on screen, in painting pixels. */
export interface View {
  left: number;
  width: number;
}

export class Swarm {
  private readonly pieces: Piece[];
  private placed = false;

  constructor(
    public readonly kind: DebrisKind,
    count: number,
    private readonly random: () => number = Math.random
  ) {
    this.pieces = Array.from({ length: count }, (_, i) => ({
      x: 0,
      y: 0,
      depth: (i + random()) / count,
      vx: 0,
      vy: 0,
      angle: random() * Math.PI * 2,
      spin: (random() - 0.5) * 3.2,
      flip: random() * Math.PI * 2,
      flipRate: (1.4 + random() * 2.6) * (random() < 0.5 ? -1 : 1),
      phase: random() * Math.PI * 2,
      variant: Math.floor(random() * 12)
    }));
  }

  /** Narrow (phone) views show fewer, so the screen never gets crowded. */
  private visible(view: View): number {
    const share = Math.max(0.65, Math.min(1, (view.width / 1280) * 1.6));
    return Math.ceil(this.pieces.length * share);
  }

  public update(t: number, dt: number, wind: Wind, view: View): void {
    const m = MOTION[this.kind];
    const storm = Math.min(1, Math.abs(wind.speed) / 320);
    if (!this.placed) {
      this.placed = true;
      for (const p of this.pieces) {
        p.x = view.left + this.random() * view.width;
        p.y = TOP + this.random() * (HORIZON - TOP);
        p.vx = wind.speed * m.carry;
        p.vy = m.fall;
      }
    }
    for (const p of this.pieces) {
      const near = 0.65 + p.depth * 0.6;
      const wander =
        Math.sin(t * 2.1 + p.phase) * m.flutter + Math.sin(t * 5.3 + p.phase * 2.7) * m.flutter * storm;
      const targetX = wind.speed * m.carry * near + wander;
      const targetY =
        m.fall * near + Math.cos(t * 2.6 + p.phase * 1.3) * m.flutter * 0.6 - wind.gust * Math.abs(wind.speed) * m.lift;
      const ease = Math.min(1, dt * m.drag * (0.7 + p.depth * 0.6));
      p.vx += (targetX - p.vx) * ease;
      p.vy += (targetY - p.vy) * ease;
      p.x += p.vx * dt * DISTANCE;
      p.y += p.vy * dt * DISTANCE;
      // Lazy rocking in still air, real tumbling once the wind takes hold.
      const pace = Math.hypot(p.vx, p.vy);
      p.angle += p.spin * dt * (0.25 + Math.min(3.5, pace / 90));
      p.flip += p.flipRate * dt * (0.45 + Math.min(2.6, pace / 150));
      this.recycle(p, wind, view, m);
    }
  }

  private recycle(p: Piece, wind: Wind, view: View, m: Motion): void {
    const left = view.left - MARGIN;
    const right = view.left + view.width + MARGIN;
    const gone = p.x < left || p.x > right || p.y > HORIZON || p.y < TOP - 40;
    if (!gone) return;

    const rising = m.fall < 0;
    // In a strong wind most things arrive from the side it is blowing from.
    if (Math.abs(wind.speed) * m.carry > 110 && this.random() < 0.7) {
      p.x = wind.speed > 0 ? left + 4 : right - 4;
      p.y = TOP + this.random() * (HORIZON - TOP) * 0.8;
    } else {
      p.x = view.left + this.random() * view.width;
      p.y = rising ? HORIZON - this.random() * 110 : TOP + this.random() * 30;
    }
    p.vx = wind.speed * m.carry;
    p.vy = m.fall;
    p.depth = this.random();
  }

  public draw(
    ctx: CanvasRenderingContext2D,
    t: number,
    view: View,
    toX: (x: number) => number,
    toY: (y: number) => number,
    unit: number,
    /** "r,g,b" of the painting's distant air, which the pieces take on. */
    air: string
  ): void {
    const count = this.visible(view);
    for (let i = 0; i < count; i++) {
      // Spread the drawn ones evenly across near and far.
      const p = this.pieces[Math.floor((i * this.pieces.length) / count)]!;
      const fade = Math.max(0, Math.min(1, (HORIZON - p.y) / 110, (p.y - TOP + 40) / 50));
      if (fade <= 0) continue;
      ctx.save();
      ctx.translate(toX(p.x), toY(p.y));
      this.drawPiece(ctx, p, t, unit, fade, air);
      ctx.restore();
    }
  }

  private drawPiece(
    ctx: CanvasRenderingContext2D,
    p: Piece,
    t: number,
    unit: number,
    fade: number,
    air: string
  ): void {
    const d = p.depth;
    const stamp = (image: HTMLCanvasElement, w: number, h: number, alpha: number) => {
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha * fade));
      ctx.drawImage(image, -w / 2, -h / 2, w, h);
    };
    /** Seen through the same air as the far end of the painting. */
    const far = (image: HTMLCanvasElement) => art.tinted(image, air, 0.28);
    /** Turn a falling streak (drawn pointing down) along the direction of travel. */
    const alongTravel = () => ctx.rotate(Math.atan2(-p.vx, p.vy));

    switch (this.kind) {
      case "leaves":
      case "pages":
      case "chaff": {
        const face = Math.cos(p.flip);
        const size = (this.kind === "leaves" ? 12 + d * 10 : this.kind === "pages" ? 13 + d * 11 : 12 + d * 10) * unit;
        ctx.rotate(p.angle + Math.sin(t * 2.1 + p.phase) * 0.5);
        // Turning over in the air: the face narrows, then shows its underside.
        ctx.transform(1, 0, Math.sin(p.flip * 0.7) * 0.28, 1, 0, 0);
        ctx.scale(1, Math.max(0.14, Math.abs(face)));
        const image =
          this.kind === "leaves"
            ? art.leafSprite(p.variant, face < 0)
            : this.kind === "pages"
              ? art.pageSprite(p.variant, face < 0)
              : art.chaffSprite(p.variant);
        stamp(far(image), size, size, 0.72 + d * 0.23);
        break;
      }
      case "ash": {
        const size = (4 + d * 5) * unit;
        ctx.rotate(p.angle);
        ctx.scale(1, Math.max(0.2, Math.abs(Math.cos(p.flip))));
        stamp(far(art.ashSprite(p.variant)), size, size, 0.45 + d * 0.3);
        break;
      }
      case "snow": {
        const size = (3 + d * d * 4.5) * unit;
        stamp(far(art.snowSprite(p.variant % 2)), size, size, 0.6 + d * 0.3);
        break;
      }
      case "sleet":
        if (p.variant % 3 === 0) {
          const size = (3 + d * 4) * unit;
          stamp(far(art.snowSprite(1)), size, size, 0.65);
          break;
        }
        alongTravel();
        stamp(far(art.streakSprite("214,236,255")), (1.4 + d) * unit, (9 + d * 12) * unit, 0.32 + d * 0.24);
        break;
      case "rain":
        alongTravel();
        stamp(far(art.streakSprite("196,216,236")), (1.2 + d * 1.2) * unit, (14 + d * 22) * unit, 0.45 + d * 0.3);
        break;
      case "sand":
        alongTravel();
        stamp(far(art.streakSprite("232,206,158")), (1.2 + d * 1.4) * unit, (7 + d * 16) * unit, 0.24 + d * 0.28);
        break;
      case "embers": {
        const size = (4 + d * 5) * unit;
        alongTravel();
        ctx.globalCompositeOperation = "lighter";
        stamp(art.emberSprite(), size, size * 1.9, 0.55 + 0.25 * Math.sin(t * 9 + p.phase));
        break;
      }
      case "motes": {
        const size = (3 + d * 3.5) * unit;
        ctx.globalCompositeOperation = "lighter";
        stamp(art.blobSprite("255,232,180"), size, size, 0.3 + 0.22 * Math.sin(t * 2 + p.phase));
        break;
      }
      case "puffs":
      case "smoke": {
        const size = (130 + d * 170) * unit;
        const dark = this.kind === "smoke";
        ctx.rotate(p.angle * 0.06);
        stamp(art.puffSprite(dark ? "72,62,58" : "214,222,232", p.variant), size * 1.5, size * 0.7, dark ? 0.6 : 0.34);
        break;
      }
    }
  }
}
