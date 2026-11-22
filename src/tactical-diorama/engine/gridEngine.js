/**
 * Pure Tactical Grid & Spatial Engine for a 12x12 D&D 5e battlefield (1 square = 5 ft).
 * No 3D rendering dependencies.
 */

import { getPropTraits, getTerrainTraits } from './biomeRegistry.js';

export const GRID_SIZE = 12;
export const FEET_PER_SQUARE = 5;

/**
 * Computes default cover and movement cost for a cell given its terrain and obstacle
 * via the trait-based biome prop & terrain catalog.
 */
export function deriveCellAttributes(terrain = 'grass', obstacle = null) {
  if (obstacle) {
    const propTraits = getPropTraits(obstacle);
    if (propTraits) {
      return {
        cover: propTraits.cover ?? 'half',
        movementCost: propTraits.blocksMovement
          ? Infinity
          : (propTraits.movementCost ?? 1),
      };
    }
  }

  const terrainTraits = getTerrainTraits(terrain);
  return {
    cover: terrainTraits.cover ?? 'none',
    movementCost: terrainTraits.blocksMovement
      ? Infinity
      : (terrainTraits.movementCost ?? 1),
  };
}

/**
 * Creates a single grid cell adhering to the schema:
 * { x, z, terrain, elevation, obstacle, cover, movementCost }
 */
export function createCell(x, z, overrides = {}) {
  const terrain = overrides.terrain ?? 'grass';
  const obstacle = overrides.obstacle ?? null;
  const elevation = overrides.elevation ?? 0;
  const derived = deriveCellAttributes(terrain, obstacle);

  return {
    x,
    z,
    terrain,
    elevation,
    obstacle,
    cover: overrides.cover ?? derived.cover,
    movementCost: overrides.movementCost ?? derived.movementCost,
  };
}

/**
 * Safely retrieves a cell at (x, z) from a 2D grid (indexed [z][x] or [x][z]) or a flat cell array.
 */
export function getCell(grid, x, z) {
  if (!grid || x < 0 || z < 0 || x >= GRID_SIZE || z >= GRID_SIZE) {
    return null;
  }

  // Primary convention: grid[z][x]
  if (Array.isArray(grid[z]) && grid[z][x]) {
    const candidate = grid[z][x];
    if (candidate.x === x && candidate.z === z) {
      return candidate;
    }
  }

  // Fallback convention: grid[x][z]
  if (Array.isArray(grid[x]) && grid[x][z]) {
    const candidate = grid[x][z];
    if (candidate.x === x && candidate.z === z) {
      return candidate;
    }
  }

  // Fallback if grid[z][x] didn't have explicit x/z mismatches
  if (Array.isArray(grid[z]) && grid[z][x]) {
    return grid[z][x];
  }

  // Fallback for flat array of cells
  if (Array.isArray(grid)) {
    return grid.find((c) => c && c.x === x && c.z === z) || null;
  }

  return null;
}

/**
 * Coordinate key helper: "x,z"
 */
export function coordKey(x, z) {
  return `${x},${z}`;
}

/**
 * Normalizes various representations of occupied positions into a Set of "x,z" strings,
 * excluding the optional `excludePos` (typically the active unit's starting tile).
 */
export function normalizeOccupiedSet(occupiedSet, excludePos = null) {
  const result = new Set();
  if (!occupiedSet) return result;

  const excludeKey =
    excludePos && typeof excludePos.x === 'number' && typeof excludePos.z === 'number'
      ? coordKey(excludePos.x, excludePos.z)
      : null;

  const addEntry = (entry) => {
    if (!entry) return;
    if (typeof entry === 'string') {
      if (entry !== excludeKey) result.add(entry);
    } else if (typeof entry === 'object' && typeof entry.x === 'number' && typeof entry.z === 'number') {
      const key = coordKey(entry.x, entry.z);
      if (key !== excludeKey) result.add(key);
    }
  };

  if (occupiedSet instanceof Set || Array.isArray(occupiedSet)) {
    for (const item of occupiedSet) {
      addEntry(item);
    }
  } else if (typeof occupiedSet === 'object') {
    for (const [k, v] of Object.entries(occupiedSet)) {
      if (k.includes(',') && v) {
        addEntry(k);
      } else if (v && typeof v === 'object') {
        addEntry(v);
      }
    }
  }

  return result;
}

/**
 * Returns true if a cell is passable (no movement-blocking prop/terrain and finite movementCost).
 */
export function isCellPassable(cell) {
  if (!cell) return false;
  if (cell.obstacle !== null && cell.obstacle !== undefined) {
    const propTraits = getPropTraits(cell.obstacle);
    if (!propTraits || propTraits.blocksMovement) return false;
  }
  const terrainTraits = getTerrainTraits(cell.terrain);
  if (terrainTraits.blocksMovement) return false;
  if (!Number.isFinite(cell.movementCost) || cell.movementCost <= 0) return false;
  return true;
}

/**
 * Returns valid neighboring cells from (x, z) without corner clipping around obstacles.
 * Supports 8-directional D&D 5e grid movement while preventing diagonal movement that clips
 * past any adjacent cardinal obstacle or impassable tile.
 */
export function getNeighbors(grid, x, z, occupiedKeys) {
  const dirs = [
    { dx: 0, dz: -1, diagonal: false },
    { dx: 1, dz: 0, diagonal: false },
    { dx: 0, dz: 1, diagonal: false },
    { dx: -1, dz: 0, diagonal: false },
    { dx: 1, dz: -1, diagonal: true },
    { dx: 1, dz: 1, diagonal: true },
    { dx: -1, dz: 1, diagonal: true },
    { dx: -1, dz: -1, diagonal: true },
  ];

  const neighbors = [];

  for (const { dx, dz, diagonal } of dirs) {
    const nx = x + dx;
    const nz = z + dz;
    const cell = getCell(grid, nx, nz);
    if (!isCellPassable(cell)) continue;
    if (occupiedKeys && occupiedKeys.has(coordKey(nx, nz))) continue;

    if (diagonal) {
      // Prevent corner clipping: both cardinal-adjacent tiles must be passable and unoccupied
      const cardinalA = getCell(grid, x + dx, z);
      const cardinalB = getCell(grid, x, z + dz);
      if (!isCellPassable(cardinalA) || !isCellPassable(cardinalB)) continue;
      if (
        occupiedKeys &&
        (occupiedKeys.has(coordKey(x + dx, z)) || occupiedKeys.has(coordKey(x, z + dz)))
      ) {
        continue;
      }
    }

    neighbors.push({ cell, diagonal });
  }

  return neighbors;
}

/**
 * D&D 5e Chebyshev grid distance (5 ft per square).
 */
export function getDistanceFeet(a, b) {
  if (!a || !b) return Infinity;
  const dx = Math.abs(a.x - b.x);
  const dz = Math.abs(a.z - b.z);
  return Math.max(dx, dz) * FEET_PER_SQUARE;
}

/**
 * Dijkstra / weighted BFS solver returning all reachable tiles within `maxMovePoints`.
 * Accounts for cell `movementCost` (briar = 2, normal = 1) and blocking obstacles/units.
 * (30 ft speed = 6 movement points).
 *
 * @returns {Array<{ x: number, z: number, cost: number, terrain: string }>}
 */
export function getReachableTiles(grid, start, maxMovePoints, occupiedSet = new Set()) {
  if (!grid || !start || maxMovePoints <= 0) return [];

  const occupiedKeys = normalizeOccupiedSet(occupiedSet, start);
  const startKey = coordKey(start.x, start.z);

  const bestCost = new Map([[startKey, 0]]);
  const queue = [{ x: start.x, z: start.z, cost: 0 }];
  const reachable = new Map();

  while (queue.length > 0) {
    // Pop lowest-cost node (Dijkstra priority order)
    queue.sort((a, b) => a.cost - b.cost);
    const current = queue.shift();
    const currentKey = coordKey(current.x, current.z);

    if (current.cost > (bestCost.get(currentKey) ?? Infinity)) {
      continue;
    }

    const neighbors = getNeighbors(grid, current.x, current.z, occupiedKeys);
    for (const { cell } of neighbors) {
      const stepCost = cell.movementCost;
      const nextCost = current.cost + stepCost;
      if (nextCost > maxMovePoints) continue;

      const nKey = coordKey(cell.x, cell.z);
      const prevBest = bestCost.get(nKey);
      if (prevBest === undefined || nextCost < prevBest) {
        bestCost.set(nKey, nextCost);
        queue.push({ x: cell.x, z: cell.z, cost: nextCost });
        if (nKey !== startKey) {
          reachable.set(nKey, {
            x: cell.x,
            z: cell.z,
            cost: nextCost,
            terrain: cell.terrain,
          });
        }
      }
    }
  }

  return Array.from(reachable.values());
}

/**
 * A* pathfinder returning an ordered array of `{ x, z }` waypoints from `start` to `goal`
 * (excluding `start`, ending at `goal`), routing cleanly around obstacles and occupied tiles
 * without corner clipping.
 *
 * Returns `[]` if no valid path exists or if `start` equals `goal`.
 */
export function findPath(grid, start, goal, occupiedSet = new Set()) {
  if (!grid || !start || !goal) return [];
  if (start.x === goal.x && start.z === goal.z) return [];

  const goalCell = getCell(grid, goal.x, goal.z);
  if (!isCellPassable(goalCell)) return [];

  const occupiedKeys = normalizeOccupiedSet(occupiedSet, start);
  const startKey = coordKey(start.x, start.z);
  const goalKey = coordKey(goal.x, goal.z);

  if (occupiedKeys.has(goalKey)) {
    return [];
  }

  const heuristic = (ax, az, bx, bz) => {
    const dx = Math.abs(ax - bx);
    const dz = Math.abs(az - bz);
    // Chebyshev distance with slight cardinal tie-breaker for clean paths
    return Math.max(dx, dz) + Math.min(dx, dz) * 0.001;
  };

  const gScore = new Map([[startKey, 0]]);
  const fScore = new Map([[startKey, heuristic(start.x, start.z, goal.x, goal.z)]]);
  const cameFrom = new Map();
  const posByKey = new Map([[startKey, { x: start.x, z: start.z }]]);
  const openSet = new Set([startKey]);

  while (openSet.size > 0) {
    let currentKey = null;
    let lowestF = Infinity;

    for (const key of openSet) {
      const f = fScore.get(key) ?? Infinity;
      if (f < lowestF) {
        lowestF = f;
        currentKey = key;
      }
    }

    if (!currentKey) break;

    if (currentKey === goalKey) {
      const path = [];
      let curr = currentKey;
      while (curr && curr !== startKey) {
        const pt = posByKey.get(curr);
        path.unshift({ x: pt.x, z: pt.z });
        curr = cameFrom.get(curr);
      }
      return path;
    }

    openSet.delete(currentKey);
    const currentPos = posByKey.get(currentKey);
    const currentG = gScore.get(currentKey) ?? Infinity;

    const neighbors = getNeighbors(grid, currentPos.x, currentPos.z, occupiedKeys);
    for (const { cell, diagonal } of neighbors) {
      const neighborKey = coordKey(cell.x, cell.z);
      // Slight tie-breaker against unnecessary zig-zags when cardinal cost is equal
      const tentativeG = currentG + cell.movementCost + (diagonal ? 0.0001 : 0);

      if (tentativeG < (gScore.get(neighborKey) ?? Infinity)) {
        cameFrom.set(neighborKey, currentKey);
        posByKey.set(neighborKey, { x: cell.x, z: cell.z });
        gScore.set(neighborKey, tentativeG);
        fScore.set(
          neighborKey,
          tentativeG + heuristic(cell.x, cell.z, goal.x, goal.z)
        );
        openSet.add(neighborKey);
      }
    }
  }

  return [];
}

/**
 * Generates integer grid coordinates along a Bresenham line from `from` to `to`.
 */
export function getBresenhamLine(from, to) {
  const points = [];
  let x0 = Math.round(from.x);
  let z0 = Math.round(from.z);
  const x1 = Math.round(to.x);
  const z1 = Math.round(to.z);

  const dx = Math.abs(x1 - x0);
  const dz = Math.abs(z1 - z0);
  const sx = x0 < x1 ? 1 : -1;
  const sz = z0 < z1 ? 1 : -1;
  let err = dx - dz;

  while (true) {
    points.push({ x: x0, z: z0 });
    if (x0 === x1 && z0 === z1) break;
    const e2 = 2 * err;
    if (e2 > -dz) {
      err -= dz;
      x0 += sx;
    }
    if (e2 < dx) {
      err += dx;
      z0 += sz;
    }
  }

  return points;
}

/**
 * Bresenham line-of-sight and cover check from `from` to `to`.
 * Excludes the attacker's own tile (`from`).
 * - Props/terrains with `blocksLOS` or `cover: 'full'` block LOS (`hasLOS: false`, `cover: 'full'`).
 * - Props/terrains with `cover: 'half'` grant `'half'` cover (+2 AC).
 *
 * @returns {{ hasLOS: boolean, cover: 'none' | 'half' | 'full' }}
 */
export function getLineOfSightAndCover(grid, from, to) {
  if (!grid || !from || !to) {
    return { hasLOS: false, cover: 'full' };
  }

  if (from.x === to.x && from.z === to.z) {
    return { hasLOS: true, cover: 'none' };
  }

  const line = getBresenhamLine(from, to);
  let cover = 'none';

  // Exclude index 0 (the attacker's own tile)
  for (let i = 1; i < line.length; i++) {
    const pt = line[i];
    const cell = getCell(grid, pt.x, pt.z);
    if (!cell) {
      return { hasLOS: false, cover: 'full' };
    }

    const propTraits = cell.obstacle ? getPropTraits(cell.obstacle) : null;
    const terrainTraits = getTerrainTraits(cell.terrain);

    if (
      propTraits?.blocksLOS ||
      terrainTraits?.blocksLOS ||
      propTraits?.cover === 'full' ||
      terrainTraits?.cover === 'full' ||
      cell.cover === 'full'
    ) {
      return { hasLOS: false, cover: 'full' };
    }

    if (
      propTraits?.cover === 'half' ||
      terrainTraits?.cover === 'half' ||
      cell.cover === 'half'
    ) {
      cover = 'half';
    }
  }

  return { hasLOS: true, cover };
}
