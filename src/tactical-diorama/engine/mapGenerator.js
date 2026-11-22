import {
  GRID_SIZE,
  createCell,
  getCell,
  isCellPassable,
  findPath,
  coordKey,
} from './gridEngine.js';
import { getBiomeConfig, resolveBiomeId } from './biomeRegistry.js';
import { buildForestAmbushMap } from './mockEncounter.js';
import { getScenePresetById, buildPresetGrid } from './scenePresets.js';

/**
 * Deterministic 32-bit FNV-1a string hash for seeding battlefield generation.
 */
export function hashSeed(seed = 'default') {
  const str = String(seed ?? 'default');
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/**
 * Mulberry32 deterministic PRNG returning floats in `[0, 1)`.
 */
export function createSeededRng(seed = 'default') {
  let state = typeof seed === 'number' ? seed >>> 0 : hashSeed(seed);
  if (state === 0) state = 0x9e3779b9;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isProtectedPartySpawn(x, z) {
  return x >= 0 && x <= 2 && z >= 4 && z <= 7;
}

function isProtectedEnemyAnchor(x, z) {
  return (
    (x === 8 && (z === 4 || z === 7)) ||
    (x === 9 && (z === 5 || z === 6)) ||
    (x === 7 && (z === 4 || z === 7))
  );
}

function isCornerFeatureZone(x, z) {
  return x >= 8 && z <= 2;
}

/**
 * Guarantees at least two independent walkable lanes from the left party spawn
 * (`x = 1`) to the right enemy flank (`x = 9`), verified via `findPath`.
 */
function ensureTwoWalkableLanes(grid, roadTerrain) {
  const startUpper = { x: 1, z: 4 };
  const goalUpper = { x: 9, z: 4 };
  const startLower = { x: 1, z: 7 };
  const goalLower = { x: 9, z: 7 };

  const carveRow = (rowZ) => {
    for (let x = 1; x <= 9; x++) {
      const c = getCell(grid, x, rowZ);
      if (!isCellPassable(c)) {
        grid[rowZ][x] = createCell(x, rowZ, {
          terrain: roadTerrain,
          elevation: 0,
          obstacle: null,
        });
      }
    }
  };

  let upperPath = findPath(grid, startUpper, goalUpper);
  if (upperPath.length === 0) {
    carveRow(4);
    upperPath = findPath(grid, startUpper, goalUpper);
  }

  let lowerPath = findPath(grid, startLower, goalLower);
  if (lowerPath.length === 0) {
    carveRow(7);
    lowerPath = findPath(grid, startLower, goalLower);
  }

  // Verify the two lanes do not share a single choke-point square:
  // block the middle of upperPath and confirm a distinct second route still exists!
  if (upperPath.length > 2) {
    const mid = upperPath[Math.floor(upperPath.length / 2)];
    const altPath = findPath(
      grid,
      { x: 1, z: 6 },
      { x: 9, z: 6 },
      new Set([coordKey(mid.x, mid.z)])
    );
    if (altPath.length === 0) {
      carveRow(7);
    }
  }
}

/**
 * Generates a deterministic, tactically balanced 12x12 battlefield for any story node:
 * - Preserves `'triboar_ambush'` preset via `buildForestAmbushMap()`.
 * - Supports `'forest' | 'cavern' | 'crypt' | 'volcano'` (plus story aliases).
 * - Guarantees clear left party spawns, right/flank enemy spawns, perimeter full-cover framing,
 *   central tactical half-cover props, difficult-terrain patches, and >= 2 verified walkable lanes.
 */
export function generateEncounterMap({
  seed = 'default_encounter',
  environment = 'forest',
  terrainFeature = '',
  preset = null,
} = {}) {
  // Phase 6C: bespoke scene-matched battlefields (falls through to the procedural generator otherwise)
  const registeredPreset = getScenePresetById(preset);
  if (registeredPreset) {
    return buildPresetGrid(registeredPreset);
  }
  if (preset === 'triboar_ambush' || seed === 'triboar_goblin_ambush') {
    return buildForestAmbushMap();
  }

  const biomeId = resolveBiomeId(environment);
  const biome = getBiomeConfig(biomeId);
  const featureLower = String(terrainFeature || '').toLowerCase();
  const rng = createSeededRng(`${biomeId}::${seed}::${featureLower}`);

  const { base, road, difficult, hazard } = biome.terrains;
  const { fullCover, cornerFeature, centerpiece, scatterHalf } = biome.props;

  // 1. Initialize 12x12 base floor
  const grid = Array.from({ length: GRID_SIZE }, (_, z) =>
    Array.from({ length: GRID_SIZE }, (_, x) =>
      createCell(x, z, { terrain: base, elevation: 0 })
    )
  );

  const setTile = (x, z, overrides) => {
    if (x >= 0 && x < GRID_SIZE && z >= 0 && z < GRID_SIZE) {
      grid[z][x] = createCell(x, z, overrides);
    }
  };

  // 2. Central 2-tile-wide road / mine-track / ceremonial aisle / obsidian walkway
  const curveShift = rng() > 0.5 ? 1 : -1;
  const bendStart = 4 + Math.floor(rng() * 3);
  for (let x = 0; x < GRID_SIZE; x++) {
    const zBase = x >= bendStart && x <= bendStart + 3 && rng() > 0.45 ? 5 + (curveShift > 0 ? 0 : -1) : 5;
    setTile(x, zBase, { terrain: road, elevation: 0 });
    setTile(x, zBase + 1, { terrain: road, elevation: 0 });
  }

  // Optional terrainFeature flavor: span / crevasse / pool / stream adds a secondary hazard pocket
  const hasSpanFeature =
    featureLower.includes('span') ||
    featureLower.includes('bridge') ||
    featureLower.includes('crevasse') ||
    featureLower.includes('flooded') ||
    featureLower.includes('lava') ||
    featureLower.includes('pool');

  if (hasSpanFeature) {
    const hx = 5 + Math.floor(rng() * 2);
    for (const hz of [2, 9]) {
      if (!isProtectedPartySpawn(hx, hz) && !isProtectedEnemyAnchor(hx, hz)) {
        setTile(hx, hz, { terrain: hazard, elevation: -0.25 });
      }
    }
  }

  // 3. Signature Back-Right Corner Landmark (x = 9..11, z = 0..2)
  const cornerCliffs = [
    [9, 0],
    [10, 0],
    [11, 0],
    [9, 1],
    [11, 1],
    [11, 2],
  ];
  for (const [cx, cz] of cornerCliffs) {
    setTile(cx, cz, { terrain: base, elevation: 2.0, obstacle: cornerFeature });
  }
  for (const [wx, wz] of [
    [10, 1],
    [10, 2],
    [9, 2],
  ]) {
    setTile(wx, wz, { terrain: hazard, elevation: -0.25 });
  }
  // Flanking scatter rocks/crystals/altars beside corner landmark
  setTile(8, 1, { terrain: base, elevation: 0.45, obstacle: scatterHalf });
  if (rng() > 0.35) {
    setTile(8, 2, { terrain: base, elevation: 0.4, obstacle: scatterHalf });
  }

  // 4. Perimeter Full-Cover Framing (North, South, and Outer Corners)
  for (let x = 0; x <= 8; x++) {
    if (x === 4 || (rng() < 0.18 && x > 1)) continue;
    setTile(x, 0, { terrain: base, elevation: 0.35, obstacle: fullCover });
  }
  for (let x = 0; x < GRID_SIZE; x++) {
    if (x === 3 || x === 9 || (rng() < 0.18 && x > 1 && x < 10)) continue;
    setTile(x, 11, { terrain: base, elevation: 0.35, obstacle: fullCover });
  }
  for (const [ex, ez] of [
    [0, 1],
    [0, 2],
    [0, 9],
    [0, 10],
    [11, 9],
    [11, 10],
  ]) {
    if (rng() > 0.15) {
      setTile(ex, ez, { terrain: base, elevation: 0.35, obstacle: fullCover });
    }
  }

  // 1-2 Interior LOS-Breaking Full-Cover Props (pillars / spires / stalagmites / pines)
  const interiorCandidates = [
    [5, 2],
    [6, 2],
    [7, 2],
    [5, 9],
    [6, 9],
    [7, 9],
  ];
  const pickA = interiorCandidates[Math.floor(rng() * 3)];
  const pickB = interiorCandidates[3 + Math.floor(rng() * 3)];
  setTile(pickA[0], pickA[1], { terrain: base, elevation: 0.3, obstacle: fullCover });
  setTile(pickB[0], pickB[1], { terrain: base, elevation: 0.3, obstacle: fullCover });

  // 5. Central Tactical Half-Cover Centerpiece (2-tile wagon / minecart / sarcophagus / brazier)
  const cpX = 3 + Math.floor(rng() * 2); // 3 or 4
  const cpZ = rng() > 0.5 ? 5 : 6;
  setTile(cpX, cpZ, { terrain: road, elevation: 0, obstacle: centerpiece });
  setTile(cpX + 1, cpZ, { terrain: road, elevation: 0, obstacle: centerpiece });

  // 2-3 Midfield Half-Cover Scatter Props (crystals / altars / magma boulders / rocks)
  const scatterPool = [
    [6, 4],
    [7, 5],
    [6, 7],
    [7, 8],
    [4, 3],
    [4, 8],
  ];
  let placedScatter = 0;
  for (const [sx, sz] of scatterPool) {
    if (placedScatter >= 3) break;
    if (isProtectedPartySpawn(sx, sz) || isProtectedEnemyAnchor(sx, sz)) continue;
    if (grid[sz][sx].obstacle) continue;
    if (rng() > 0.42) {
      setTile(sx, sz, { terrain: base, elevation: 0.35, obstacle: scatterHalf });
      placedScatter++;
    }
  }

  // 6. Difficult Terrain + Half-Cover Embankments (10-14 tiles)
  const diffCandidates = [
    [2, 3],
    [3, 3],
    [4, 3],
    [5, 3],
    [6, 3],
    [7, 3],
    [8, 3],
    [5, 4],
    [7, 4],
    [3, 7],
    [5, 7],
    [7, 7],
    [2, 8],
    [3, 8],
    [4, 8],
    [6, 8],
    [7, 8],
    [8, 8],
  ];
  for (const [dx, dz] of diffCandidates) {
    if (isProtectedPartySpawn(dx, dz) || isCornerFeatureZone(dx, dz)) continue;
    if (grid[dz][dx].obstacle) continue;
    if (rng() > 0.34) {
      setTile(dx, dz, { terrain: difficult, elevation: 0.25 });
    }
  }

  // 7. Enforce clear Party & Enemy spawn tiles + verify >= 2 independent walkable lanes
  for (let z = 4; z <= 7; z++) {
    for (let x = 0; x <= 2; x++) {
      if (!isCellPassable(grid[z][x])) {
        setTile(x, z, {
          terrain: z === 5 || z === 6 ? road : base,
          elevation: 0,
          obstacle: null,
        });
      }
    }
  }
  for (const [ex, ez] of [
    [8, 4],
    [8, 7],
    [9, 5],
    [9, 6],
    [7, 4],
    [7, 7],
  ]) {
    if (!isCellPassable(grid[ez][ex])) {
      setTile(ex, ez, {
        terrain: ez === 5 || ez === 6 ? road : base,
        elevation: 0,
        obstacle: null,
      });
    }
  }

  ensureTwoWalkableLanes(grid, road);

  return grid;
}

/**
 * Ensures any unit position lies on a passable, unoccupied tile on `grid`.
 */
export function findNearestValidSpawn(grid, preferred, takenKeys, isEnemy = false) {
  const prefX = preferred?.x ?? (isEnemy ? 8 : 1);
  const prefZ = preferred?.z ?? 5;

  const prefCell = getCell(grid, prefX, prefZ);
  const prefKey = coordKey(prefX, prefZ);
  if (isCellPassable(prefCell) && !takenKeys.has(prefKey)) {
    takenKeys.add(prefKey);
    return { x: prefX, z: prefZ };
  }

  // Spiral search outward within appropriate side of the board
  let best = null;
  let bestDist = Infinity;
  for (let z = 1; z < GRID_SIZE - 1; z++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const k = coordKey(x, z);
      if (takenKeys.has(k)) continue;
      if (!isCellPassable(getCell(grid, x, z))) continue;
      const sidePenalty = isEnemy && x < 5 ? 20 : !isEnemy && x > 4 ? 20 : 0;
      const d = Math.hypot(x - prefX, z - prefZ) + sidePenalty;
      if (d < bestDist) {
        bestDist = d;
        best = { x, z };
      }
    }
  }

  const chosen = best || { x: prefX, z: prefZ };
  takenKeys.add(coordKey(chosen.x, chosen.z));
  return chosen;
}

export { buildForestAmbushMap };
export default generateEncounterMap;
