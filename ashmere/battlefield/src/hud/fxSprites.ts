/**
 * Small textures for the backdrop layer, painted once at high resolution and then reused.
 * They are inked and shaded to sit with the painted backdrops.
 */

type Paint = (ctx: CanvasRenderingContext2D, size: number) => void;

const cache = new Map<string, HTMLCanvasElement>();

function sprite(key: string, size: number, paint: Paint): HTMLCanvasElement {
  let canvas = cache.get(key);
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    paint(canvas.getContext("2d")!, size);
    cache.set(key, canvas);
  }
  return canvas;
}

/** Repeatable noise, so a given texture looks the same every time it is painted. */
function seeded(seed: number): () => number {
  let s = seed * 2654435761;
  return () => {
    s = (s * 16807 + 11) % 2147483647;
    return Math.abs(s) / 2147483647;
  };
}

type Point = [number, number];

function trace(ctx: CanvasRenderingContext2D, points: Point[]): void {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

const tints = new WeakMap<HTMLCanvasElement, Map<string, HTMLCanvasElement>>();

/** A copy of a texture washed toward one colour, keeping its shape. */
export function tinted(image: HTMLCanvasElement, rgb: string, amount: number): HTMLCanvasElement {
  let byColour = tints.get(image);
  if (!byColour) tints.set(image, (byColour = new Map()));
  const key = `${rgb}:${amount}`;
  let canvas = byColour.get(key);
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(image, 0, 0);
    ctx.globalCompositeOperation = "source-atop";
    ctx.fillStyle = `rgba(${rgb},${amount})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    byColour.set(key, canvas);
  }
  return canvas;
}

// ── Leaves ──────────────────────────────────────────────────────────────────

/** Front: base, shadow, highlight. */
const LEAF_COLOURS: readonly [string, string, string][] = [
  ["#c4701f", "#7c3510", "#eba43e"], // orange
  ["#9e3f1b", "#571a0c", "#c8622a"], // russet
  ["#c0942c", "#7d5815", "#e8c55c"], // ochre
  ["#836024", "#4a3212", "#ac8743"] // brown
];

/** Outline in a -0.5..0.5 box, tip at the top. 0 oak, 1 beech, 2 maple. */
function leafOutline(shape: number): Point[] {
  if (shape === 2) {
    const half: Point[] = [
      [0, -0.46], [0.08, -0.26], [0.2, -0.31], [0.17, -0.11], [0.44, -0.19],
      [0.34, -0.03], [0.45, 0.05], [0.21, 0.13], [0.24, 0.25], [0.02, 0.2]
    ];
    return [...half, ...half.slice(1, -1).reverse().map(([x, y]): Point => [-x, y])];
  }
  const right: Point[] = [];
  const left: Point[] = [];
  for (let i = 0; i <= 48; i++) {
    const s = i / 48;
    const body = Math.pow(Math.sin(Math.PI * Math.pow(s, 0.82)), 0.85);
    const edge =
      shape === 0
        ? 0.66 + 0.44 * Math.pow(Math.abs(Math.sin(s * Math.PI * 3.6)), 0.6)
        : 1 + 0.09 * ((s * 13) % 1);
    const half = (shape === 0 ? 0.27 : 0.25) * body * edge;
    const spine = 0.035 * Math.sin(s * Math.PI);
    const y = 0.32 - s * 0.8;
    right.push([spine + half, y]);
    left.push([spine - half, y]);
  }
  return [...right, ...left.reverse()];
}

export function leafSprite(variant: number, back: boolean): HTMLCanvasElement {
  const shape = variant % 3;
  const colour = Math.floor(variant / 3) % LEAF_COLOURS.length;
  return sprite(`leaf:${shape}:${colour}:${back}`, 128, (ctx, size) => {
    const [base, shadow, light] = LEAF_COLOURS[colour]!;
    const random = seeded(variant + 3);
    ctx.translate(size / 2, size / 2);
    ctx.scale(size, size);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const outline = leafOutline(shape);
    const spineAt = (y: number) => (shape === 2 ? 0 : 0.035 * Math.sin(((0.32 - y) / 0.8) * Math.PI));

    // Stem
    ctx.strokeStyle = "#3c2109";
    ctx.lineWidth = 0.028;
    ctx.beginPath();
    ctx.moveTo(spineAt(0.2), 0.2);
    ctx.quadraticCurveTo(0.01, 0.36, 0.06, 0.47);
    ctx.stroke();

    ctx.save();
    trace(ctx, outline);
    ctx.clip();
    const fill = ctx.createLinearGradient(-0.4, 0.3, 0.35, -0.4);
    fill.addColorStop(0, shadow);
    fill.addColorStop(0.55, base);
    fill.addColorStop(1, light);
    ctx.fillStyle = fill;
    ctx.fillRect(-0.5, -0.5, 1, 1);
    // One half catches the light, as if folded along the rib.
    ctx.fillStyle = "rgba(255,224,150,0.2)";
    ctx.beginPath();
    ctx.moveTo(spineAt(0.32), 0.34);
    ctx.quadraticCurveTo(0.08, -0.08, 0, -0.5);
    ctx.lineTo(0.5, -0.5);
    ctx.lineTo(0.5, 0.34);
    ctx.fill();
    // Age spots and a dry rim.
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = `rgba(62,28,8,${0.12 + random() * 0.3})`;
      ctx.beginPath();
      ctx.arc(random() * 0.7 - 0.35, random() * 0.75 - 0.42, 0.006 + random() * 0.022, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(92,44,10,0.45)";
    ctx.lineWidth = 0.075;
    trace(ctx, outline);
    ctx.stroke();
    if (back) {
      ctx.fillStyle = "rgba(214,192,146,0.42)";
      ctx.fillRect(-0.5, -0.5, 1, 1);
    }
    ctx.restore();

    // Veins
    ctx.strokeStyle = back ? "rgba(96,62,24,0.8)" : "rgba(72,30,8,0.72)";
    ctx.lineWidth = 0.022;
    ctx.beginPath();
    ctx.moveTo(spineAt(0.3), 0.3);
    ctx.quadraticCurveTo(0.055, -0.08, spineAt(-0.4), -0.4);
    ctx.stroke();
    ctx.lineWidth = 0.011;
    const reach = shape === 2 ? 0.3 : 0.18;
    for (let i = 0; i < 4; i++) {
      const y = 0.18 - i * 0.14;
      for (const side of [-1, 1]) {
        const x = spineAt(y);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + side * reach * 0.5, y - 0.04, x + side * reach * (1 - i * 0.16), y - 0.13);
        ctx.stroke();
      }
    }

    // Ink edge
    ctx.strokeStyle = "rgba(46,21,6,0.88)";
    ctx.lineWidth = 0.02;
    trace(ctx, outline);
    ctx.stroke();
  });
}

// ── Paper, ash and straw ────────────────────────────────────────────────────

export function pageSprite(variant: number, back: boolean): HTMLCanvasElement {
  return sprite(`page:${variant % 3}:${back}`, 128, (ctx, size) => {
    const random = seeded(variant % 3);
    ctx.scale(size / 128, size / 128);
    const edge: Point[] = [
      [30, 14], [62, 18], [100, 12], [96, 46], [102, 78], [98, 114], [66, 108], [28, 116], [33, 82], [26, 48]
    ];
    const fill = ctx.createLinearGradient(26, 12, 102, 116);
    fill.addColorStop(0, "#f1e8cf");
    fill.addColorStop(0.55, "#d8cba9");
    fill.addColorStop(1, "#ab9a76");
    ctx.fillStyle = fill;
    trace(ctx, edge);
    ctx.fill();
    if (!back) {
      ctx.strokeStyle = "rgba(46,34,22,0.62)";
      ctx.lineWidth = 2.2;
      for (let row = 30; row < 102; row += 9) {
        let x = 38;
        while (x < 86) {
          const word = 4 + random() * 12;
          ctx.beginPath();
          ctx.moveTo(x, row);
          ctx.lineTo(Math.min(x + word, 90), row + random() * 1.6 - 0.8);
          ctx.stroke();
          x += word + 4;
        }
      }
    }
    ctx.strokeStyle = "rgba(60,44,26,0.8)";
    ctx.lineWidth = 2.4;
    trace(ctx, edge);
    ctx.stroke();
  });
}

export function ashSprite(variant: number): HTMLCanvasElement {
  return sprite(`ash:${variant % 4}`, 64, (ctx, size) => {
    const random = seeded((variant % 4) + 11);
    const points: Point[] = [];
    // Ragged and thin, like burnt paper rather than grit.
    for (let i = 0; i < 17; i++) {
      const a = (i / 17) * Math.PI * 2;
      const r = size * (i % 2 ? 0.1 + random() * 0.18 : 0.24 + random() * 0.24);
      points.push([size / 2 + Math.cos(a) * r, size / 2 + Math.sin(a) * r * 0.6]);
    }
    const fill = ctx.createLinearGradient(12, 12, 52, 52);
    fill.addColorStop(0, "#d8d2c8");
    fill.addColorStop(0.5, "#8f877e");
    fill.addColorStop(1, "#4b4440");
    ctx.fillStyle = fill;
    trace(ctx, points);
    ctx.fill();
    ctx.strokeStyle = "rgba(40,34,30,0.35)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
  });
}

export function chaffSprite(variant: number): HTMLCanvasElement {
  return sprite(`chaff:${variant % 3}`, 96, (ctx) => {
    const bend = (variant % 3) * 8 - 8;
    ctx.lineCap = "round";
    const fill = ctx.createLinearGradient(6, 48, 90, 48);
    fill.addColorStop(0, "#8a6a26");
    fill.addColorStop(0.5, "#e0bd66");
    fill.addColorStop(1, "#f6dfa0");
    ctx.fillStyle = fill;
    ctx.strokeStyle = "rgba(92,66,20,0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(6, 50);
    ctx.quadraticCurveTo(48, 36 + bend, 90, 46);
    ctx.quadraticCurveTo(48, 50 + bend, 6, 50);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(52, 45 + bend / 2);
    ctx.quadraticCurveTo(66, 30 + bend, 82, 26 + bend);
    ctx.stroke();
  });
}

// ── Snow, rain, fire and cloud ──────────────────────────────────────────────

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, stops: [number, string][]): void {
  const fill = ctx.createRadialGradient(x, y, 0, x, y, r);
  for (const [at, colour] of stops) fill.addColorStop(at, colour);
  ctx.fillStyle = fill;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** A soft round blob of one colour. `rgb` is "r,g,b". */
export function blobSprite(rgb: string): HTMLCanvasElement {
  return sprite(`blob:${rgb}`, 64, (ctx) => {
    glow(ctx, 32, 32, 32, [
      [0, `rgba(${rgb},1)`],
      [0.45, `rgba(${rgb},0.5)`],
      [1, `rgba(${rgb},0)`]
    ]);
  });
}

/** 0 soft flake, 1 clump, 2 six-armed crystal. */
export function snowSprite(kind: number): HTMLCanvasElement {
  return sprite(`snow:${kind}`, 64, (ctx) => {
    const soft = (x: number, y: number, r: number, a: number) =>
      glow(ctx, x, y, r, [
        [0, `rgba(255,255,255,${a})`],
        [0.55, `rgba(236,244,255,${a * 0.75})`],
        [1, "rgba(220,234,255,0)"]
      ]);
    if (kind === 0) {
      soft(32, 32, 24, 1);
      return;
    }
    if (kind === 1) {
      soft(28, 30, 17, 1);
      soft(39, 36, 14, 0.95);
      soft(33, 23, 11, 0.9);
      soft(23, 40, 9, 0.8);
      return;
    }
    soft(32, 32, 20, 0.4);
    ctx.strokeStyle = "rgba(250,253,255,0.96)";
    ctx.lineCap = "round";
    ctx.lineWidth = 3.4;
    ctx.translate(32, 32);
    for (let arm = 0; arm < 6; arm++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -25);
      ctx.moveTo(0, -13);
      ctx.lineTo(-7, -20);
      ctx.moveTo(0, -13);
      ctx.lineTo(7, -20);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
  });
}

/** A falling streak with a bright head, pointing down. */
export function streakSprite(rgb: string): HTMLCanvasElement {
  return sprite(`streak:${rgb}`, 128, (ctx) => {
    const fill = ctx.createLinearGradient(0, 0, 0, 128);
    fill.addColorStop(0, `rgba(${rgb},0)`);
    fill.addColorStop(0.75, `rgba(${rgb},0.6)`);
    fill.addColorStop(0.95, `rgba(${rgb},1)`);
    fill.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(64, 0);
    ctx.quadraticCurveTo(96, 112, 64, 128);
    ctx.quadraticCurveTo(32, 112, 64, 0);
    ctx.fill();
  });
}

export function emberSprite(): HTMLCanvasElement {
  return sprite("ember", 64, (ctx) => {
    glow(ctx, 32, 32, 32, [
      [0, "rgba(255,250,220,1)"],
      [0.16, "rgba(255,206,96,1)"],
      [0.34, "rgba(255,112,32,0.7)"],
      [1, "rgba(190,40,0,0)"]
    ]);
  });
}

/** A tongue of flame, pointing up. */
export function flameSprite(green: boolean): HTMLCanvasElement {
  return sprite(`flame:${green}`, 128, (ctx) => {
    const fill = ctx.createRadialGradient(64, 92, 4, 64, 78, 62);
    fill.addColorStop(0, green ? "rgba(236,255,240,1)" : "rgba(255,252,222,1)");
    fill.addColorStop(0.3, green ? "rgba(150,255,186,0.95)" : "rgba(255,205,80,0.95)");
    fill.addColorStop(0.68, green ? "rgba(48,200,120,0.55)" : "rgba(238,108,24,0.6)");
    fill.addColorStop(1, green ? "rgba(10,120,70,0)" : "rgba(170,36,0,0)");
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(66, 6);
    ctx.bezierCurveTo(54, 40, 100, 62, 98, 92);
    ctx.bezierCurveTo(96, 132, 32, 132, 30, 92);
    ctx.bezierCurveTo(29, 68, 50, 60, 50, 42);
    ctx.bezierCurveTo(60, 50, 70, 30, 66, 6);
    ctx.fill();
  });
}

/** A lumpy billow for smoke and mist, in one colour. */
export function puffSprite(rgb: string, variant: number): HTMLCanvasElement {
  return sprite(`puff:${rgb}:${variant % 3}`, 128, (ctx) => {
    const random = seeded((variant % 3) + 29);
    for (let i = 0; i < 34; i++) {
      const a = random() * Math.PI * 2;
      const d = Math.sqrt(random()) * 36;
      const r = 12 + random() * 15;
      glow(ctx, 64 + Math.cos(a) * d, 64 + Math.sin(a) * d * 0.8, r, [
        [0, `rgba(${rgb},0.3)`],
        [0.6, `rgba(${rgb},0.16)`],
        [1, `rgba(${rgb},0)`]
      ]);
    }
  });
}
