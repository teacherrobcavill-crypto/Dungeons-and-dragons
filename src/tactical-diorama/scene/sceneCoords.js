/**
 * Spatial coordinate mapping between the 12x12 logical grid (0..11)
 * and Three.js world space centered at [0, 0, 0] spanning [-6, +6].
 */

export const GRID_CENTER_OFFSET = 5.5;
export const ELEVATION_WORLD_SCALE = 0.35;
export const BOARD_WORLD_SIZE = 12;
export const BOARD_HALF_EXTENT = 6;

/**
 * Converts grid coordinates `(x, z, elevation)` into Three.js world coordinates.
 * - `worldX = x - 5.5` (centers 0..11 tiles cleanly inside -6..+6)
 * - `worldY = elevation * 0.35`
 * - `worldZ = z - 5.5`
 *
 * Returns a `[worldX, worldY, worldZ]` tuple that also exposes `.x`, `.y`, `.z`
 * properties so it works directly as an R3F `position` prop, array tuple, or `{ x, y, z }` object.
 */
export function gridToWorld(x, z, elevation = 0) {
  const worldX = x - GRID_CENTER_OFFSET;
  const worldY = elevation * ELEVATION_WORLD_SCALE;
  const worldZ = z - GRID_CENTER_OFFSET;

  const coords = [worldX, worldY, worldZ];
  coords.x = worldX;
  coords.y = worldY;
  coords.z = worldZ;
  return coords;
}

/**
 * Converts world `(worldX, worldZ)` back to integer grid indices `{ x, z }`.
 */
export function worldToGrid(worldX, worldZ) {
  return {
    x: Math.round(worldX + GRID_CENTER_OFFSET),
    z: Math.round(worldZ + GRID_CENTER_OFFSET),
  };
}
