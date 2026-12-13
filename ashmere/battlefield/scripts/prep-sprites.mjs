#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

export const STANDARD_SIZE = 512;
export const BOSS_SIZE = 768;
export const DEFAULT_BOTTOM_MARGIN_RATIO = 0.05;
export const DEFAULT_TOP_MARGIN_RATIO = 0.03;
export const DEFAULT_SIDE_MARGIN_RATIO = 0.03;
export const DEFAULT_TOLERANCE = 24;
export const DEFAULT_SOFT_BAND = 64;
export const DEFAULT_WEBP_QUALITY = 88;
export const DEFAULT_TRIM_ALPHA_THRESHOLD = 4;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_ASHMERE_ROOT = path.resolve(__dirname, "..", "..");

function clampByte(value) {
  if (value <= 0) return 0;
  if (value >= 255) return 255;
  return Math.round(value);
}

/**
 * Chebyshev distance from pure white #FFFFFF.
 * Ensures all three RGB channels are close to 255 (and therefore also low saturation).
 */
export function whiteDistance(r, g, b) {
  const dr = 255 - r;
  const dg = 255 - g;
  const db = 255 - b;
  return dr >= dg ? (dr >= db ? dr : db) : (dg >= db ? dg : db);
}

/**
 * Edge-connected white-background flood-fill removal.
 * Seeds ONLY from the 4 outer image borders so pale interior highlights
 * enclosed by darker pixels remain 100% opaque.
 *
 * Also applies a 1-pixel soft-edge alpha ramp on near-white silhouette pixels
 * directly touching the flood-filled background so anti-aliased borders stay smooth.
 */
export function removeWhiteBackgroundFloodFill(
  rgba,
  width,
  height,
  options = {}
) {
  const tolerance = options.tolerance ?? DEFAULT_TOLERANCE;
  const softBand = options.softBand ?? DEFAULT_SOFT_BAND;

  const pixelCount = width * height;
  const bgMask = new Uint8Array(pixelCount);
  const queue = new Int32Array(pixelCount);
  let head = 0;
  let tail = 0;

  const isBackgroundCandidate = (idx) => {
    const off = idx * 4;
    const a = rgba[off + 3];
    if (a === 0) return true;
    return whiteDistance(rgba[off], rgba[off + 1], rgba[off + 2]) <= tolerance;
  };

  const tryEnqueue = (idx) => {
    if (bgMask[idx] !== 0) return;
    if (!isBackgroundCandidate(idx)) return;
    bgMask[idx] = 1;
    queue[tail++] = idx;
  };

  // Seed all 4 perimeter edges
  for (let x = 0; x < width; x++) {
    tryEnqueue(x);
    if (height > 1) {
      tryEnqueue((height - 1) * width + x);
    }
  }
  for (let y = 1; y < height - 1; y++) {
    tryEnqueue(y * width);
    if (width > 1) {
      tryEnqueue(y * width + (width - 1));
    }
  }

  // 4-connected BFS avoids leaking diagonally through 1px dark outlines
  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) tryEnqueue(idx - 1);
    if (x + 1 < width) tryEnqueue(idx + 1);
    if (y > 0) tryEnqueue(idx - width);
    if (y + 1 < height) tryEnqueue(idx + width);
  }

  // Clear flood-filled background pixels
  let removedPixels = 0;
  for (let idx = 0; idx < pixelCount; idx++) {
    if (bgMask[idx] === 1) {
      const off = idx * 4;
      rgba[off] = 0;
      rgba[off + 1] = 0;
      rgba[off + 2] = 0;
      rgba[off + 3] = 0;
      removedPixels++;
    }
  }

  // Soft-edge anti-aliasing on foreground pixels 8-adjacent to the removed background
  let featheredPixels = 0;
  if (softBand > 0) {
    const upperDist = tolerance + softBand;
    for (let y = 0; y < height; y++) {
      const yMin = y > 0 ? y - 1 : 0;
      const yMax = y + 1 < height ? y + 1 : height - 1;

      for (let x = 0; x < width; x++) {
        const idx = y * width + x;
        if (bgMask[idx] !== 0) continue;

        const off = idx * 4;
        const a = rgba[off + 3];
        if (a === 0) continue;

        const dist = whiteDistance(rgba[off], rgba[off + 1], rgba[off + 2]);
        if (dist >= upperDist) continue;

        // Check if 8-adjacent to flood-filled background
        let touchesBg = false;
        const xMin = x > 0 ? x - 1 : 0;
        const xMax = x + 1 < width ? x + 1 : width - 1;
        for (let ny = yMin; ny <= yMax && !touchesBg; ny++) {
          const row = ny * width;
          for (let nx = xMin; nx <= xMax; nx++) {
            if (bgMask[row + nx] === 1) {
              touchesBg = true;
              break;
            }
          }
        }

        if (!touchesBg) continue;

        const t = Math.max(0, Math.min(1, (dist - tolerance) / softBand));
        const nextAlpha = Math.round(a * t);
        if (nextAlpha <= 0) {
          rgba[off] = 0;
          rgba[off + 1] = 0;
          rgba[off + 2] = 0;
          rgba[off + 3] = 0;
          removedPixels++;
        } else {
          rgba[off + 3] = nextAlpha;
          featheredPixels++;
        }
      }
    }
  }

  return { bgMask, removedPixels, featheredPixels };
}

/**
 * Defringe semi-transparent edge pixels against a white (#FFFFFF) matte.
 *
 * For pixels with 0 < alpha < 255, unmixes the white background contribution:
 *   C_fg = (C_obs - (1 - a) * 255) / a
 * For very low-alpha fringe pixels (a < 96), blends the unmixed color toward
 * nearby fully-opaque interior neighbors to prevent noise amplification or
 * harsh dark outlines.
 */
export function defringeWhiteMatte(rgba, width, height) {
  let defringedPixels = 0;

  for (let y = 0; y < height; y++) {
    const yMin = y > 0 ? y - 1 : 0;
    const yMax = y + 1 < height ? y + 1 : height - 1;

    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const off = idx * 4;
      const a = rgba[off + 3];
      if (a === 0 || a === 255) continue;

      const alpha = a / 255;
      const matteWeight = (1 - alpha) * 255;

      let fgR = clampByte((rgba[off] - matteWeight) / alpha);
      let fgG = clampByte((rgba[off + 1] - matteWeight) / alpha);
      let fgB = clampByte((rgba[off + 2] - matteWeight) / alpha);

      if (a < 96) {
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let count = 0;
        const xMin = x > 0 ? x - 1 : 0;
        const xMax = x + 1 < width ? x + 1 : width - 1;

        for (let ny = yMin; ny <= yMax; ny++) {
          const row = ny * width;
          for (let nx = xMin; nx <= xMax; nx++) {
            const nOff = (row + nx) * 4;
            if (rgba[nOff + 3] === 255) {
              sumR += rgba[nOff];
              sumG += rgba[nOff + 1];
              sumB += rgba[nOff + 2];
              count++;
            }
          }
        }

        if (count > 0) {
          const blend = 1 - a / 96;
          const avgR = sumR / count;
          const avgG = sumG / count;
          const avgB = sumB / count;
          fgR = clampByte(fgR * (1 - blend) + avgR * blend);
          fgG = clampByte(fgG * (1 - blend) + avgG * blend);
          fgB = clampByte(fgB * (1 - blend) + avgB * blend);
        }
      }

      rgba[off] = fgR;
      rgba[off + 1] = fgG;
      rgba[off + 2] = fgB;
      defringedPixels++;
    }
  }

  return { defringedPixels };
}

/**
 * Find the tight bounding box of non-transparent pixels.
 * Ignores stray sub-threshold alpha specks unless the entire image is below threshold.
 */
export function findOpaqueBounds(
  rgba,
  width,
  height,
  alphaThreshold = DEFAULT_TRIM_ALPHA_THRESHOLD
) {
  const scan = (threshold) => {
    let minX = width;
    let minY = height;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < height; y++) {
      const row = y * width;
      for (let x = 0; x < width; x++) {
        if (rgba[(row + x) * 4 + 3] > threshold) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX < minX || maxY < minY) return null;
    return {
      minX,
      minY,
      maxX,
      maxY,
      width: maxX - minX + 1,
      height: maxY - minY + 1
    };
  };

  return scan(alphaThreshold) ?? (alphaThreshold > 0 ? scan(0) : null);
}

/**
 * Full sprite prep pipeline on an image Buffer:
 * 1. Edge-connected white-background flood-fill removal
 * 2. Defringe semi-transparent edges against white matte
 * 3. Trim excess transparency
 * 4. Fit & pad to bottom-center square with 5% bottom margin (512 standard, 768 boss)
 * 5. Export optimized WebP
 */
export async function processSpriteBuffer(inputBuffer, options = {}) {
  const size = options.size ?? (options.isBoss ? BOSS_SIZE : STANDARD_SIZE);
  const bottomMarginRatio = options.bottomMarginRatio ?? DEFAULT_BOTTOM_MARGIN_RATIO;
  const topMarginRatio = options.topMarginRatio ?? DEFAULT_TOP_MARGIN_RATIO;
  const sideMarginRatio = options.sideMarginRatio ?? DEFAULT_SIDE_MARGIN_RATIO;
  const tolerance = options.tolerance ?? DEFAULT_TOLERANCE;
  const softBand = options.softBand ?? DEFAULT_SOFT_BAND;
  const quality = options.quality ?? DEFAULT_WEBP_QUALITY;
  const trimAlphaThreshold = options.trimAlphaThreshold ?? DEFAULT_TRIM_ALPHA_THRESHOLD;

  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  const { removedPixels, featheredPixels } = removeWhiteBackgroundFloodFill(
    rgba,
    info.width,
    info.height,
    { tolerance, softBand }
  );
  const { defringedPixels } = defringeWhiteMatte(rgba, info.width, info.height);

  const bounds = findOpaqueBounds(rgba, info.width, info.height, trimAlphaThreshold);
  if (!bounds) {
    throw new Error("Sprite became completely transparent after background removal.");
  }

  const bottomMargin = Math.round(size * bottomMarginRatio);
  const topMargin = Math.round(size * topMarginRatio);
  const sideMargin = Math.round(size * sideMarginRatio);
  const maxContentWidth = Math.max(1, size - sideMargin * 2);
  const maxContentHeight = Math.max(1, size - topMargin - bottomMargin);

  const trimmedPng = sharp(Buffer.from(rgba.buffer, rgba.byteOffset, rgba.byteLength), {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4
    }
  })
    .extract({
      left: bounds.minX,
      top: bounds.minY,
      width: bounds.width,
      height: bounds.height
    })
    .resize({
      width: maxContentWidth,
      height: maxContentHeight,
      fit: "inside",
      kernel: sharp.kernel.lanczos3,
      withoutEnlargement: false
    });

  const { data: resizedBuf, info: resizedInfo } = await trimmedPng
    .png()
    .toBuffer({ resolveWithObject: true });

  const left = Math.round((size - resizedInfo.width) / 2);
  const top = Math.max(0, size - bottomMargin - resizedInfo.height);

  const outputBuffer = await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([{ input: resizedBuf, left, top }])
    .webp({
      quality,
      alphaQuality: 100,
      effort: 6
    })
    .toBuffer();

  return {
    buffer: outputBuffer,
    width: size,
    height: size,
    sourceWidth: info.width,
    sourceHeight: info.height,
    trimmedWidth: bounds.width,
    trimmedHeight: bounds.height,
    resizedWidth: resizedInfo.width,
    resizedHeight: resizedInfo.height,
    left,
    top,
    bottomMargin,
    removedPixels,
    featheredPixels,
    defringedPixels,
    bytes: outputBuffer.length
  };
}

/**
 * Inspect `ashmere/assets/data/<bookId>.json` (if present) and return the Set
 * of unit slugs that belong to boss encounters (`encounter.isBoss === true`)
 * or have `unit.isBoss === true`.
 */
export function resolveBossSlugs(bookId, ashmereRoot = DEFAULT_ASHMERE_ROOT) {
  const bossSlugs = new Set();
  const dataPath = path.join(ashmereRoot, "assets", "data", `${bookId}.json`);
  if (!fs.existsSync(dataPath)) {
    return bossSlugs;
  }

  try {
    const book = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const units = book?.units ?? {};
    const encounters = book?.encounters ?? {};

    const slugFromUnit = (unitId) => {
      const unit = units[unitId];
      if (unit && typeof unit.sprite === "string") {
        return path.basename(unit.sprite, path.extname(unit.sprite));
      }
      if (typeof unitId === "string") {
        const parts = unitId.split(":");
        return parts[parts.length - 1];
      }
      return null;
    };

    for (const [unitId, unit] of Object.entries(units)) {
      if (unit && unit.isBoss === true) {
        const slug = slugFromUnit(unitId);
        if (slug) bossSlugs.add(slug);
      }
    }

    for (const encounter of Object.values(encounters)) {
      if (!encounter || encounter.isBoss !== true) continue;
      for (const enemy of encounter.enemies ?? []) {
        const slug = slugFromUnit(enemy?.unitId);
        if (slug) bossSlugs.add(slug);
      }
    }
  } catch {
    // Non-fatal: fall back to CLI flags if book JSON cannot be parsed
  }

  return bossSlugs;
}

/**
 * Process a single raw PNG file and write the optimized WebP to `outputPath`.
 */
export async function prepSpriteFile(inputPath, outputPath, options = {}) {
  const inputBuffer = fs.readFileSync(inputPath);
  const result = await processSpriteBuffer(inputBuffer, options);

  if (!options.dryRun) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, result.buffer);
  }

  return {
    inputPath,
    outputPath,
    ...result
  };
}

export function parseCliArgs(argv) {
  const opts = {
    book: null,
    slugs: [],
    files: [],
    bossSlugs: new Set(),
    size: null,
    tolerance: DEFAULT_TOLERANCE,
    softBand: DEFAULT_SOFT_BAND,
    quality: DEFAULT_WEBP_QUALITY,
    dryRun: false,
    help: false
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
    } else if (arg === "--book" || arg === "-b") {
      opts.book = argv[++i];
    } else if (arg.startsWith("--book=")) {
      opts.book = arg.slice("--book=".length);
    } else if (arg === "--slug" || arg === "-s") {
      const val = argv[++i] ?? "";
      for (const s of val.split(",").map((x) => x.trim()).filter(Boolean)) {
        opts.slugs.push(s);
      }
    } else if (arg.startsWith("--slug=")) {
      for (const s of arg.slice("--slug=".length).split(",").map((x) => x.trim()).filter(Boolean)) {
        opts.slugs.push(s);
      }
    } else if (arg === "--boss") {
      const val = argv[++i] ?? "";
      for (const s of val.split(",").map((x) => x.trim()).filter(Boolean)) {
        opts.bossSlugs.add(s);
      }
    } else if (arg.startsWith("--boss=")) {
      for (const s of arg.slice("--boss=".length).split(",").map((x) => x.trim()).filter(Boolean)) {
        opts.bossSlugs.add(s);
      }
    } else if (arg === "--size") {
      opts.size = Number.parseInt(argv[++i], 10);
    } else if (arg.startsWith("--size=")) {
      opts.size = Number.parseInt(arg.slice("--size=".length), 10);
    } else if (arg === "--tolerance") {
      opts.tolerance = Number.parseInt(argv[++i], 10);
    } else if (arg.startsWith("--tolerance=")) {
      opts.tolerance = Number.parseInt(arg.slice("--tolerance=".length), 10);
    } else if (arg === "--soft-band") {
      opts.softBand = Number.parseInt(argv[++i], 10);
    } else if (arg.startsWith("--soft-band=")) {
      opts.softBand = Number.parseInt(arg.slice("--soft-band=".length), 10);
    } else if (arg === "--quality") {
      opts.quality = Number.parseInt(argv[++i], 10);
    } else if (arg.startsWith("--quality=")) {
      opts.quality = Number.parseInt(arg.slice("--quality=".length), 10);
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (!arg.startsWith("-")) {
      opts.files.push(arg);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return opts;
}

function printHelp() {
  console.log(`Usage: node battlefield/scripts/prep-sprites.mjs [options] [files...]

Prepare Nano Banana 3 raw PNG sprites for Ashmere 2.5D combat standees.

Pipeline:
  1. Edge-connected white (#FFFFFF) background flood-fill removal
  2. White-matte defringing on semi-transparent silhouette edges
  3. Tight transparency trim
  4. Bottom-center square pad with 5% bottom margin (512x512 standard, 768x768 boss)
  5. Optimized WebP export to ashmere/assets/art/<bookId>/units/<slug>.webp

Options:
  --book, -b <bookId>    Book folder under ashmere/art-raw/<bookId>/ (default: ashmere)
  --slug, -s <a,b>       Only process specific unit slug(s) within --book
  --boss <a,b>           Force boss size (768x768) for slug(s) (auto-detected from <bookId>.json)
  --size <px>            Override output square dimension for all processed files
  --tolerance <0-255>    Max RGB distance from #FFFFFF for flood-fill (default: ${DEFAULT_TOLERANCE})
  --soft-band <0-255>    Anti-aliased edge feather band above tolerance (default: ${DEFAULT_SOFT_BAND})
  --quality <1-100>      WebP quality (default: ${DEFAULT_WEBP_QUALITY})
  --dry-run              Run pipeline and print stats without writing files
  --help, -h             Show this help message

Examples:
  node battlefield/scripts/prep-sprites.mjs --book ashmere
  node battlefield/scripts/prep-sprites.mjs --book ashmere --slug surveyor
  node battlefield/scripts/prep-sprites.mjs art-raw/ashmere/surveyor.png`);
}

export async function runCli(argv = process.argv.slice(2), ashmereRoot = DEFAULT_ASHMERE_ROOT) {
  const opts = parseCliArgs(argv);
  if (opts.help) {
    printHelp();
    return 0;
  }

  /** @type {Array<{ bookId: string, slug: string, inputPath: string, outputPath: string }>} */
  const jobs = [];

  if (opts.files.length > 0) {
    for (const rawFile of opts.files) {
      const inputPath = path.resolve(rawFile);
      if (!fs.existsSync(inputPath)) {
        throw new Error(`Input file not found: ${inputPath}`);
      }
      const slug = path.basename(inputPath, path.extname(inputPath));
      const inferredBook = opts.book || path.basename(path.dirname(inputPath)) || "ashmere";
      const outputPath = path.join(ashmereRoot, "assets", "art", inferredBook, "units", `${slug}.webp`);
      jobs.push({ bookId: inferredBook, slug, inputPath, outputPath });
    }
  } else {
    const bookId = opts.book || "ashmere";
    const rawDir = path.join(ashmereRoot, "art-raw", bookId);
    if (!fs.existsSync(rawDir)) {
      throw new Error(`Raw art directory not found: ${rawDir}`);
    }

    const slugFilter = opts.slugs.length > 0 ? new Set(opts.slugs) : null;
    const rawFiles = fs
      .readdirSync(rawDir)
      .filter((name) => /\.(png|jpe?g)$/i.test(name))
      .sort();

    // Prefer .png over .jpg/.jpeg when both exist for the same slug
    const bySlug = new Map();
    for (const fileName of rawFiles) {
      const ext = path.extname(fileName).toLowerCase();
      const slug = path.basename(fileName, path.extname(fileName));
      if (!bySlug.has(slug) || ext === ".png") {
        bySlug.set(slug, fileName);
      }
    }

    for (const [slug, fileName] of bySlug.entries()) {
      if (slugFilter && !slugFilter.has(slug)) continue;
      const inputPath = path.join(rawDir, fileName);
      const outputPath = path.join(ashmereRoot, "assets", "art", bookId, "units", `${slug}.webp`);
      jobs.push({ bookId, slug, inputPath, outputPath });
    }

    if (slugFilter) {
      const found = new Set(jobs.map((j) => j.slug));
      for (const wanted of slugFilter) {
        if (!found.has(wanted)) {
          throw new Error(`Requested slug "${wanted}" not found in ${rawDir}`);
        }
      }
    }
  }

  if (jobs.length === 0) {
    console.log("No PNG files found to process.");
    return 0;
  }

  const bossCache = new Map();
  const getBossSet = (bookId) => {
    if (!bossCache.has(bookId)) {
      bossCache.set(bookId, resolveBossSlugs(bookId, ashmereRoot));
    }
    return bossCache.get(bookId);
  };

  for (const job of jobs) {
    const autoBosses = getBossSet(job.bookId);
    const isBoss = opts.bossSlugs.has(job.slug) || autoBosses.has(job.slug);
    const size = opts.size ?? (isBoss ? BOSS_SIZE : STANDARD_SIZE);

    const result = await prepSpriteFile(job.inputPath, job.outputPath, {
      size,
      isBoss,
      tolerance: opts.tolerance,
      softBand: opts.softBand,
      quality: opts.quality,
      dryRun: opts.dryRun
    });

    const kb = (result.bytes / 1024).toFixed(1);
    const tag = isBoss ? "boss" : "unit";
    const action = opts.dryRun ? "[dry-run]" : "wrote";
    const relOut = path.relative(ashmereRoot, job.outputPath);
    console.log(
      `${action} ${relOut} (${result.width}x${result.height} ${tag}, ${kb} KB, trim ${result.trimmedWidth}x${result.trimmedHeight} -> ${result.resizedWidth}x${result.resizedHeight}, bottom margin ${result.bottomMargin}px)`
    );
  }

  return 0;
}

const isDirectRun =
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isDirectRun) {
  runCli()
    .then((code) => process.exit(code))
    .catch((err) => {
      console.error(`prep-sprites error: ${err instanceof Error ? err.message : String(err)}`);
      process.exit(1);
    });
}
