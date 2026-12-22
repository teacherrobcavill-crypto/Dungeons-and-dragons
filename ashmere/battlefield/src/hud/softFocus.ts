/**
 * Sets a painting back behind the fighters: the distance goes into soft focus, loses a
 * little colour and picks up haze, while the floor they stand on stays sharp.
 */

/** How small the painting is shrunk to blur it; lower is softer. */
const BLUR_SCALE = 0.56;
/** Height (0..1) where the softening starts to ease off, and where it is gone. */
const SOFT_UNTIL = 0.48;
const SHARP_FROM = 0.68;
const HAZE = 0.15;
const DRAIN = 0.22;

function canvasOf(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  return [canvas, ctx];
}

/** `air` is "r,g,b", the colour of the painting's middle distance. */
export function softenDistance(image: HTMLImageElement, air: string): HTMLCanvasElement {
  const w = image.naturalWidth || 1280;
  const h = image.naturalHeight || 720;
  const [out, ctx] = canvasOf(w, h);
  ctx.drawImage(image, 0, 0, w, h);

  // Blur by shrinking and enlarging: iPhone Safari has no canvas blur filter.
  const [small, smallCtx] = canvasOf(Math.round(w * BLUR_SCALE), Math.round(h * BLUR_SCALE));
  smallCtx.drawImage(image, 0, 0, small.width, small.height);
  const [soft, softCtx] = canvasOf(w, h);
  const nudge = [[0, 0], [1, 0.4], [-1, -0.4], [0.4, -1], [-0.4, 1]] as const;
  nudge.forEach(([x, y], i) => {
    // A running average of slightly offset copies hides the blockiness of enlarging.
    softCtx.globalAlpha = 1 / (i + 1);
    softCtx.drawImage(small, x - 2, y - 2, w + 4, h + 4);
  });
  softCtx.globalAlpha = 1;

  // Keep the blur to the distance.
  softCtx.globalCompositeOperation = "destination-in";
  softCtx.fillStyle = fadeDown(softCtx, h, [[0, 1], [SOFT_UNTIL, 1], [SHARP_FROM, 0]], "0,0,0");
  softCtx.fillRect(0, 0, w, h);
  ctx.drawImage(soft, 0, 0);

  // Drain a little colour from far off, then lay haze thickest along the far edge of the floor.
  ctx.globalCompositeOperation = "saturation";
  ctx.fillStyle = fadeDown(ctx, h, [[0, DRAIN], [SOFT_UNTIL, DRAIN], [SHARP_FROM, 0]], "128,128,128");
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";
  const mist = air
    .split(",")
    .map((c) => Math.round(Number(c) + (235 - Number(c)) * 0.22))
    .join(",");
  ctx.fillStyle = fadeDown(ctx, h, [[0, HAZE * 0.3], [0.5, HAZE], [SHARP_FROM, 0]], mist);
  ctx.fillRect(0, 0, w, h);

  return out;
}

function fadeDown(
  ctx: CanvasRenderingContext2D,
  height: number,
  stops: [number, number][],
  rgb: string
): CanvasGradient {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, alpha] of stops) gradient.addColorStop(at, `rgba(${rgb},${alpha})`);
  return gradient;
}
