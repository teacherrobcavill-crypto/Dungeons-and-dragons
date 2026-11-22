/**
 * Trait-Based Prop Catalog & Biome Registry for Dynamic D&D 5e Tactical Dioramas.
 * Decouples spatial rules (`gridEngine.js`) from biome-specific prop names while
 * maintaining 100% backwards compatibility with classic forest identifiers
 * (`tree`, `cliff`, `wagon`, `rock`, `briar`, `water`, `grass`, `cobble`).
 */

export const BIOME_IDS = ['forest', 'cavern', 'crypt', 'volcano'];

/**
 * Mechanical terrain catalog:
 * - `blocksMovement`: impassable to walking units (pools, chasms, lava)
 * - `blocksLOS`: whether terrain itself blocks line of sight
 * - `cover`: `'none' | 'half' | 'full'` granted to defenders / along LOS rays
 * - `movementCost`: `1` normal, `2` difficult terrain, `Infinity` impassable
 * - `recessedY`: optional negative Y depression for sculpted ground mesh
 */
export const TERRAIN_CATALOG = {
  // Forest
  grass: {
    id: 'grass',
    label: 'Mossy Grass',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  cobble: {
    id: 'cobble',
    label: 'Cobblestone Trail',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  briar: {
    id: 'briar',
    label: 'Briar',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'half',
    movementCost: 2,
  },
  water: {
    id: 'water',
    label: 'Deep Pool',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'none',
    movementCost: Infinity,
    recessedY: -0.22,
  },

  // Cavern
  slate: {
    id: 'slate',
    label: 'Damp Slate',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  dirt_track: {
    id: 'dirt_track',
    label: 'Mine Track',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  scree: {
    id: 'scree',
    label: 'Rocky Scree',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'half',
    movementCost: 2,
  },

  // Crypt
  flagstone: {
    id: 'flagstone',
    label: 'Cracked Flagstone',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  aisle: {
    id: 'aisle',
    label: 'Ceremonial Aisle',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  rubble: {
    id: 'rubble',
    label: 'Bone Rubble',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'half',
    movementCost: 2,
  },
  chasm: {
    id: 'chasm',
    label: 'Dark Chasm',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'none',
    movementCost: Infinity,
    recessedY: -0.34,
  },

  // Volcano
  basalt: {
    id: 'basalt',
    label: 'Charred Basalt',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  obsidian_path: {
    id: 'obsidian_path',
    label: 'Obsidian Walkway',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  ash_drift: {
    id: 'ash_drift',
    label: 'Ash Drift',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'half',
    movementCost: 2,
  },
  lava: {
    id: 'lava',
    label: 'Molten Lava',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'none',
    movementCost: Infinity,
    recessedY: -0.2,
  },

  // Phase 6C scene set-piece terrain (walkable unless noted)
  plank_bridge: {
    id: 'plank_bridge',
    label: 'Plank Bridge',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  stone_bridge: {
    id: 'stone_bridge',
    label: 'Stone Bridge',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  dais: {
    id: 'dais',
    label: 'Raised Dais',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  marble: {
    id: 'marble',
    label: 'Polished Marble',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
  web: {
    id: 'web',
    label: 'Spider Webbing',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 2,
  },
  ritual_circle: {
    id: 'ritual_circle',
    label: 'Ritual Circle',
    blocksMovement: false,
    blocksLOS: false,
    cover: 'none',
    movementCost: 1,
  },
};

/**
 * Mechanical 3D obstacle prop catalog:
 * - Full-cover obstacles (`blocksMovement: true, blocksLOS: true, cover: 'full'`)
 * - Half-cover obstacles (`blocksMovement: true, blocksLOS: false, cover: 'half'`)
 */
export const PROP_CATALOG = {
  // Forest & Classic
  tree: {
    id: 'tree',
    label: 'Pine Tree',
    category: 'fullCover',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
  },
  cliff: {
    id: 'cliff',
    label: 'Cliff',
    category: 'cornerFeature',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
    clampGroundY: 0.55,
  },
  wagon: {
    id: 'wagon',
    label: 'Wagon',
    category: 'centerpiece',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  rock: {
    id: 'rock',
    label: 'Rock',
    category: 'scatterHalf',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },

  // Cavern
  stalagmite: {
    id: 'stalagmite',
    label: 'Stalagmite',
    category: 'fullCover',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
  },
  cavern_wall: {
    id: 'cavern_wall',
    label: 'Cave Crag',
    category: 'cornerFeature',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
    clampGroundY: 0.55,
  },
  minecart: {
    id: 'minecart',
    label: 'Minecart',
    category: 'centerpiece',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  crystal: {
    id: 'crystal',
    label: 'Crystal',
    category: 'scatterHalf',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },

  // Crypt
  pillar: {
    id: 'pillar',
    label: 'Stone Pillar',
    category: 'fullCover',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
  },
  crypt_wall: {
    id: 'crypt_wall',
    label: 'Crypt Monolith',
    category: 'cornerFeature',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
    clampGroundY: 0.55,
  },
  sarcophagus: {
    id: 'sarcophagus',
    label: 'Sarcophagus',
    category: 'centerpiece',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  altar: {
    id: 'altar',
    label: 'Bone Altar',
    category: 'scatterHalf',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },

  // Volcano
  obsidian_spire: {
    id: 'obsidian_spire',
    label: 'Obsidian Spire',
    category: 'fullCover',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
  },
  volcano_crag: {
    id: 'volcano_crag',
    label: 'Basalt Crag',
    category: 'cornerFeature',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
    clampGroundY: 0.55,
  },
  magma_boulder: {
    id: 'magma_boulder',
    label: 'Magma Rock',
    category: 'scatterHalf',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  brazier: {
    id: 'brazier',
    label: 'Obsidian Altar',
    category: 'centerpiece',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  // Phase 6C scene set-piece props
  rock_wall: {
    id: 'rock_wall',
    label: 'Rock Wall',
    category: 'fullCover',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
  },
  ruin_wall: {
    id: 'ruin_wall',
    label: 'Ruined Wall',
    category: 'scatterHalf',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  crate: {
    id: 'crate',
    label: 'Supply Crates',
    category: 'scatterHalf',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  barrel: {
    id: 'barrel',
    label: 'Barrels',
    category: 'scatterHalf',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  obelisk: {
    id: 'obelisk',
    label: 'Arcane Obelisk',
    category: 'fullCover',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
  },
  statue: {
    id: 'statue',
    label: 'Statue',
    category: 'fullCover',
    blocksMovement: true,
    blocksLOS: true,
    cover: 'full',
    movementCost: Infinity,
  },
  throne: {
    id: 'throne',
    label: 'Throne',
    category: 'centerpiece',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  piano: {
    id: 'piano',
    label: 'Grand Piano',
    category: 'centerpiece',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  fire_pit: {
    id: 'fire_pit',
    label: 'Campfire Ring',
    category: 'centerpiece',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
  forge: {
    id: 'forge',
    label: 'Runic Forge',
    category: 'centerpiece',
    blocksMovement: true,
    blocksLOS: false,
    cover: 'half',
    movementCost: Infinity,
  },
};

export function getTerrainTraits(terrain) {
  if (!terrain) return TERRAIN_CATALOG.grass;
  return (
    TERRAIN_CATALOG[terrain] || {
      id: terrain,
      label: String(terrain),
      blocksMovement: false,
      blocksLOS: false,
      cover: 'none',
      movementCost: 1,
    }
  );
}

export function getPropTraits(obstacle) {
  if (!obstacle) return null;
  return (
    PROP_CATALOG[obstacle] || {
      id: obstacle,
      label: String(obstacle),
      category: 'scatterHalf',
      blocksMovement: true,
      blocksLOS: false,
      cover: 'half',
      movementCost: Infinity,
    }
  );
}

/**
 * Returns a concise UI label for a cell granting half cover (e.g. `'Briar'`, `'Minecart'`, `'Sarcophagus'`).
 */
export function describeCellCoverLabel(cell) {
  if (!cell) return null;
  if (cell.obstacle) {
    const p = getPropTraits(cell.obstacle);
    if (p && p.cover === 'half') return p.label;
  }
  const t = getTerrainTraits(cell.terrain);
  if (t && t.cover === 'half') return t.label;
  if (cell.cover === 'half') return 'Half';
  return null;
}

/**
 * Normalizes any story node `environment` string to one of the 4 supported 3D biomes.
 */
export function resolveBiomeId(environment = 'forest') {
  const key = String(environment || 'forest').trim().toLowerCase();
  if (BIOME_REGISTRY[key]) return key;
  if (key === 'jungle' || key === 'woods' || key === 'town' || key === 'road') {
    return 'forest';
  }
  if (key === 'cave' || key === 'mine' || key === 'underdark' || key === 'dungeon') {
    return 'cavern';
  }
  if (
    key === 'tomb' ||
    key === 'necropolis' ||
    key === 'temple' ||
    key === 'manor' ||
    key === 'city'
  ) {
    return 'crypt';
  }
  if (key === 'lava' || key === 'magma' || key === 'lair' || key === 'hell') {
    return 'volcano';
  }
  return 'forest';
}

/**
 * Complete registry for the 4 environments in story data (`forest`, `cavern`, `crypt`, `volcano`).
 */
export const BIOME_REGISTRY = {
  forest: {
    id: 'forest',
    name: 'Shadowed Forest Trail',
    terrains: {
      base: 'grass',
      road: 'cobble',
      difficult: 'briar',
      hazard: 'water',
    },
    props: {
      fullCover: 'tree',
      cornerFeature: 'cliff',
      centerpiece: 'wagon',
      scatterHalf: 'rock',
    },
    palette: {
      baseDark: [28, 49, 24],
      baseLight: [56, 88, 42],
      baseAccent: [44, 71, 33],
      patch: [68, 52, 36],
      difficultTint: [48, 56, 26],
      roadA: [106, 104, 100],
      roadB: [134, 121, 102],
      roadC: [148, 134, 112],
      mortar: [42, 41, 38],
      cragA: [66, 65, 64],
      cragB: [92, 88, 83],
      poolDeep: [16, 76, 94],
      poolBright: [42, 138, 156],
      poolFoam: [215, 246, 252],
      gridLine: [16, 19, 24],
      liquidColor: '#1e8ca3',
      liquidEmissive: '#0d4a5a',
      liquidEmissiveIntensity: 0.28,
      liquidOpacity: 0.82,
    },
    lighting: {
      background: '#06070a',
      fog: '#06070a',
      ambientColor: '#182236',
      ambientIntensity: 0.48,
      hemiSky: '#466399',
      hemiGround: '#141b29',
      hemiIntensity: 0.65,
      dirColor: '#a3c6ff',
      dirIntensity: 1.55,
      fillColor: '#ffe2ba',
      fillIntensity: 0.48,
      fixtureType: 'lantern',
      fixtureColor: '#ffaa44',
      wispCore: '#d9ffe6',
      wispGlow: '#55ff88',
      weather: 'rain',
      particleColor: '#a8cbff',
    },
  },

  cavern: {
    id: 'cavern',
    name: 'Subterranean Crystal Cavern',
    terrains: {
      base: 'slate',
      road: 'dirt_track',
      difficult: 'scree',
      hazard: 'water',
    },
    props: {
      fullCover: 'stalagmite',
      cornerFeature: 'cavern_wall',
      centerpiece: 'minecart',
      scatterHalf: 'crystal',
    },
    palette: {
      baseDark: [26, 31, 42],
      baseLight: [48, 56, 72],
      baseAccent: [36, 44, 60],
      patch: [58, 52, 66],
      difficultTint: [64, 70, 84],
      roadA: [78, 63, 48],
      roadB: [98, 79, 58],
      roadC: [112, 92, 68],
      mortar: [34, 29, 25],
      cragA: [42, 49, 64],
      cragB: [68, 82, 102],
      poolDeep: [10, 52, 78],
      poolBright: [28, 168, 198],
      poolFoam: [165, 248, 255],
      gridLine: [12, 16, 24],
      liquidColor: '#149bb8',
      liquidEmissive: '#0ea5e9',
      liquidEmissiveIntensity: 0.55,
      liquidOpacity: 0.85,
    },
    lighting: {
      background: '#05070d',
      fog: '#05070d',
      ambientColor: '#161e34',
      ambientIntensity: 0.52,
      hemiSky: '#38bdf8',
      hemiGround: '#111625',
      hemiIntensity: 0.58,
      dirColor: '#7dd3fc',
      dirIntensity: 1.32,
      fillColor: '#ffba7a',
      fillIntensity: 0.5,
      fixtureType: 'torch',
      fixtureColor: '#ff8c38',
      wispCore: '#e0f2fe',
      wispGlow: '#38bdf8',
      weather: 'spores',
      particleColor: '#67e8f9',
    },
  },

  crypt: {
    id: 'crypt',
    name: 'Sunken Gothic Crypt',
    terrains: {
      base: 'flagstone',
      road: 'aisle',
      difficult: 'rubble',
      hazard: 'chasm',
    },
    props: {
      fullCover: 'pillar',
      cornerFeature: 'crypt_wall',
      centerpiece: 'sarcophagus',
      scatterHalf: 'altar',
    },
    palette: {
      baseDark: [36, 36, 44],
      baseLight: [64, 63, 75],
      baseAccent: [50, 48, 59],
      patch: [44, 52, 49],
      difficultTint: [82, 78, 72],
      roadA: [88, 84, 96],
      roadB: [112, 106, 118],
      roadC: [130, 124, 134],
      mortar: [24, 23, 30],
      cragA: [48, 47, 56],
      cragB: [78, 76, 88],
      poolDeep: [6, 9, 14],
      poolBright: [18, 54, 58],
      poolFoam: [94, 234, 212],
      gridLine: [15, 15, 21],
      liquidColor: '#0c1d24',
      liquidEmissive: '#14b8a6',
      liquidEmissiveIntensity: 0.36,
      liquidOpacity: 0.9,
    },
    lighting: {
      background: '#060709',
      fog: '#060709',
      ambientColor: '#1c202b',
      ambientIntensity: 0.5,
      hemiSky: '#5eead4',
      hemiGround: '#15141d',
      hemiIntensity: 0.52,
      dirColor: '#cbd5e1',
      dirIntensity: 1.38,
      fillColor: '#fde68a',
      fillIntensity: 0.42,
      fixtureType: 'brazier',
      fixtureColor: '#2dd4bf',
      wispCore: '#ccfbf1',
      wispGlow: '#2dd4bf',
      weather: 'dust',
      particleColor: '#cbd5e1',
    },
  },

  volcano: {
    id: 'volcano',
    name: 'Obsidian Caldera',
    terrains: {
      base: 'basalt',
      road: 'obsidian_path',
      difficult: 'ash_drift',
      hazard: 'lava',
    },
    props: {
      fullCover: 'obsidian_spire',
      cornerFeature: 'volcano_crag',
      centerpiece: 'brazier',
      scatterHalf: 'magma_boulder',
    },
    palette: {
      baseDark: [24, 20, 22],
      baseLight: [48, 39, 41],
      baseAccent: [36, 29, 31],
      patch: [74, 38, 24],
      difficultTint: [62, 54, 52],
      roadA: [36, 34, 42],
      roadB: [56, 50, 62],
      roadC: [86, 48, 34],
      mortar: [175, 62, 18],
      cragA: [30, 24, 26],
      cragB: [62, 36, 32],
      poolDeep: [188, 42, 8],
      poolBright: [255, 126, 18],
      poolFoam: [255, 232, 92],
      gridLine: [14, 10, 11],
      liquidColor: '#ff5500',
      liquidEmissive: '#ff3b00',
      liquidEmissiveIntensity: 1.45,
      liquidOpacity: 0.96,
    },
    lighting: {
      background: '#090505',
      fog: '#090505',
      ambientColor: '#2c1614',
      ambientIntensity: 0.54,
      hemiSky: '#fb923c',
      hemiGround: '#1c0c0a',
      hemiIntensity: 0.62,
      dirColor: '#fdba74',
      dirIntensity: 1.42,
      fillColor: '#fed7aa',
      fillIntensity: 0.45,
      fixtureType: 'magma_vent',
      fixtureColor: '#ff5a1f',
      wispCore: '#fef08a',
      wispGlow: '#f97316',
      weather: 'embers',
      particleColor: '#fb923c',
    },
  },
};

export function getBiomeConfig(environment = 'forest') {
  return BIOME_REGISTRY[resolveBiomeId(environment)];
}

export default BIOME_REGISTRY;
