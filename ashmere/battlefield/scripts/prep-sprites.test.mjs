import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import {
  BOSS_SIZE,
  STANDARD_SIZE,
  defringeWhiteMatte,
  findOpaqueBounds,
  parseCliArgs,
  processSpriteBuffer,
  removeWhiteBackgroundFloodFill,
  resolveBossSlugs
} from "./prep-sprites.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ashmereRoot = path.resolve(__dirname, "../..");

function createSolidRgba(width, height, r, g, b, a = 255) {
  const buf = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const off = i * 4;
    buf[off] = r;
    buf[off + 1] = g;
    buf[off + 2] = b;
    buf[off + 3] = a;
  }
  return buf;
}

function setPixel(rgba, width, x, y, r, g, b, a = 255) {
  const off = (y * width + x) * 4;
  rgba[off] = r;
  rgba[off + 1] = g;
  rgba[off + 2] = b;
  rgba[off + 3] = a;
}

function getPixel(rgba, width, x, y) {
  const off = (y * width + x) * 4;
  return [rgba[off], rgba[off + 1], rgba[off + 2], rgba[off + 3]];
}

describe("prep-sprites.mjs", () => {
  it("flood-fills edge-connected white background while preserving enclosed pure-white highlights", () => {
    const w = 12;
    const h = 12;
    const rgba = createSolidRgba(w, h, 255, 255, 255, 255);

    // Draw a dark 6x6 square from (3,3) to (8,8)
    for (let y = 3; y <= 8; y++) {
      for (let x = 3; x <= 8; x++) {
        setPixel(rgba, w, x, y, 40, 35, 30, 255);
      }
    }
    // Place a pure #FFFFFF interior highlight at (5,5)-(6,6) inside the dark square
    setPixel(rgba, w, 5, 5, 255, 255, 255, 255);
    setPixel(rgba, w, 6, 5, 255, 255, 255, 255);
    setPixel(rgba, w, 5, 6, 255, 255, 255, 255);
    setPixel(rgba, w, 6, 6, 255, 255, 255, 255);

    removeWhiteBackgroundFloodFill(rgba, w, h, { tolerance: 24, softBand: 0 });

    // Outer white border is removed
    expect(getPixel(rgba, w, 0, 0)[3]).toBe(0);
    expect(getPixel(rgba, w, 11, 11)[3]).toBe(0);
    expect(getPixel(rgba, w, 2, 5)[3]).toBe(0);

    // Dark outline remains opaque
    expect(getPixel(rgba, w, 3, 3)[3]).toBe(255);

    // Enclosed pure-white interior highlight stays 100% opaque and white
    expect(getPixel(rgba, w, 5, 5)).toEqual([255, 255, 255, 255]);
    expect(getPixel(rgba, w, 6, 6)).toEqual([255, 255, 255, 255]);
  });

  it("defringes semi-transparent edge pixels against white matte", () => {
    const w = 3;
    const h = 1;
    const rgba = createSolidRgba(w, h, 0, 0, 0, 0);

    // Opaque interior dark red pixel: (80, 20, 20)
    setPixel(rgba, w, 0, 0, 80, 20, 20, 255);

    // 50% alpha pixel blended over #FFFFFF:
    // obs = 0.5 * fg + 0.5 * 255 => (168, 138, 138)
    setPixel(rgba, w, 1, 0, 168, 138, 138, 128);

    const { defringedPixels } = defringeWhiteMatte(rgba, w, h);
    expect(defringedPixels).toBe(1);

    const [r, g, b, a] = getPixel(rgba, w, 1, 0);
    expect(a).toBe(128);
    expect(r).toBeGreaterThanOrEqual(75);
    expect(r).toBeLessThanOrEqual(86);
    expect(g).toBeGreaterThanOrEqual(15);
    expect(g).toBeLessThanOrEqual(26);
    expect(b).toBeGreaterThanOrEqual(15);
    expect(b).toBeLessThanOrEqual(26);
  });

  it("finds tight opaque bounds and ignores fully transparent padding", () => {
    const w = 10;
    const h = 10;
    const rgba = createSolidRgba(w, h, 0, 0, 0, 0);
    setPixel(rgba, w, 2, 4, 100, 100, 100, 255);
    setPixel(rgba, w, 7, 8, 100, 100, 100, 255);

    const bounds = findOpaqueBounds(rgba, w, h);
    expect(bounds).toEqual({
      minX: 2,
      minY: 4,
      maxX: 7,
      maxY: 8,
      width: 6,
      height: 5
    });
  });

  it("pads standard (512) and boss (768) sprites to bottom-center square with 5% bottom margin", async () => {
    // Synthetic 200x200 image with a 60x100 dark subject centered on white background
    const w = 200;
    const h = 200;
    const rgba = createSolidRgba(w, h, 255, 255, 255, 255);
    for (let y = 30; y < 130; y++) {
      for (let x = 70; x < 130; x++) {
        setPixel(rgba, w, x, y, 50, 60, 70, 255);
      }
    }
    const pngBuffer = await sharp(Buffer.from(rgba), {
      raw: { width: w, height: h, channels: 4 }
    })
      .png()
      .toBuffer();

    const standard = await processSpriteBuffer(pngBuffer, { isBoss: false });
    expect(standard.width).toBe(STANDARD_SIZE);
    expect(standard.height).toBe(STANDARD_SIZE);
    expect(standard.bottomMargin).toBe(Math.round(STANDARD_SIZE * 0.05));

    const boss = await processSpriteBuffer(pngBuffer, { isBoss: true });
    expect(boss.width).toBe(BOSS_SIZE);
    expect(boss.height).toBe(BOSS_SIZE);
    expect(boss.bottomMargin).toBe(Math.round(BOSS_SIZE * 0.05));

    const bossMeta = await sharp(boss.buffer).metadata();
    expect(bossMeta.format).toBe("webp");
    expect(bossMeta.width).toBe(BOSS_SIZE);
    expect(bossMeta.height).toBe(BOSS_SIZE);
    expect(bossMeta.hasAlpha).toBe(true);
  });

  it("auto-detects boss slugs from ashmere/assets/data/ashmere.json", () => {
    const bosses = resolveBossSlugs("ashmere", ashmereRoot);
    expect(bosses.has("hull-peeler")).toBe(true);
    expect(bosses.has("surveyor")).toBe(false);
  });

  it("parses CLI arguments cleanly", () => {
    const parsed = parseCliArgs([
      "--book",
      "ashmere",
      "--slug=surveyor,ash-wisp",
      "--boss",
      "hull-peeler",
      "--quality=85",
      "--dry-run"
    ]);
    expect(parsed.book).toBe("ashmere");
    expect(parsed.slugs).toEqual(["surveyor", "ash-wisp"]);
    expect(parsed.bossSlugs.has("hull-peeler")).toBe(true);
    expect(parsed.quality).toBe(85);
    expect(parsed.dryRun).toBe(true);
  });

  it("processes real art-raw/ashmere/surveyor.png into a 512x512 transparent WebP with 5% bottom margin", async () => {
    const rawPath = path.join(ashmereRoot, "art-raw/ashmere/surveyor.png");
    const rawBuffer = fs.readFileSync(rawPath);
    const result = await processSpriteBuffer(rawBuffer, { isBoss: false });

    expect(result.width).toBe(512);
    expect(result.height).toBe(512);
    expect(result.bottomMargin).toBe(26);
    expect(result.removedPixels).toBeGreaterThan(200_000);

    const { data, info } = await sharp(result.buffer)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    expect(info.width).toBe(512);
    expect(info.height).toBe(512);

    // Corners must be transparent
    expect(getPixel(data, 512, 0, 0)[3]).toBe(0);
    expect(getPixel(data, 512, 511, 0)[3]).toBe(0);
    expect(getPixel(data, 512, 0, 511)[3]).toBe(0);
    expect(getPixel(data, 512, 511, 511)[3]).toBe(0);

    // Bottom margin (bottom 25 rows) must be transparent
    const bounds = findOpaqueBounds(data, 512, 512, 4);
    expect(bounds).not.toBeNull();
    const actualBottomMargin = 512 - 1 - bounds.maxY;
    expect(actualBottomMargin).toBeGreaterThanOrEqual(24);
    expect(actualBottomMargin).toBeLessThanOrEqual(28);

    // Center of surveyor torso must be solid opaque
    expect(getPixel(data, 512, 256, 200)[3]).toBe(255);
  }, 30000);
});
