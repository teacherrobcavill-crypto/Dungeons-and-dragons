import { GRID_SIZE, createCell } from './gridEngine.js';

/**
 * Builds the 12x12 tactical map for "Triboar Trail — Goblin Ambush":
 * - Central cobblestone road running left-to-right (z = 5 and z = 6)
 * - Crashed supply wagon on the left road edge ((3, 5) and (4, 5))
 * - Dense pine trees along the perimeter and select flanking positions
 * - Rocky waterfall cliff and plunge pool in the back-right corner (x = 8..11, z = 0..2)
 * - Briar embankment tiles along both sides of the road granting half cover (+2 AC, cost 2)
 */
export function buildForestAmbushMap() {
  const grid = Array.from({ length: GRID_SIZE }, (_, z) =>
    Array.from({ length: GRID_SIZE }, (_, x) =>
      createCell(x, z, { terrain: 'grass', elevation: 0 })
    )
  );

  const setTile = (x, z, overrides) => {
    if (x >= 0 && x < GRID_SIZE && z >= 0 && z < GRID_SIZE) {
      grid[z][x] = createCell(x, z, overrides);
    }
  };

  // 1. Central cobblestone road running left-to-right (z = 5 and z = 6)
  for (let x = 0; x < GRID_SIZE; x++) {
    setTile(x, 5, { terrain: 'cobble', elevation: 0 });
    setTile(x, 6, { terrain: 'cobble', elevation: 0 });
  }

  // 2. Crashed supply wagon on the left road edge
  setTile(3, 5, { terrain: 'cobble', elevation: 0, obstacle: 'wagon' });
  setTile(4, 5, { terrain: 'cobble', elevation: 0, obstacle: 'wagon' });

  // 3. Briar embankment tiles overlooking the road (half cover, movementCost = 2)
  const briarCoords = [
    // North embankment
    [2, 3],
    [3, 3],
    [4, 3],
    [6, 3],
    [7, 3],
    [8, 3],
    [5, 4],
    [7, 4],
    // South embankment
    [4, 7],
    [6, 7],
    [3, 8],
    [4, 8],
    [6, 8],
    [7, 8],
    [8, 8],
  ];
  for (const [bx, bz] of briarCoords) {
    setTile(bx, bz, { terrain: 'briar', elevation: 0.25 });
  }

  // 4. Dense pine trees along the perimeter and tactical flanks
  const treeCoords = [
    // North perimeter
    [0, 0],
    [1, 0],
    [2, 0],
    [3, 0],
    [5, 0],
    [6, 0],
    [7, 0],
    [8, 0],
    // South perimeter
    [0, 11],
    [1, 11],
    [2, 11],
    [4, 11],
    [5, 11],
    [7, 11],
    [8, 11],
    [10, 11],
    [11, 11],
    // West & East forest edges
    [0, 1],
    [0, 2],
    [0, 9],
    [0, 10],
    [11, 9],
    [11, 10],
    // Tactical interior pine trees
    [6, 2],
    [5, 9],
  ];
  for (const [tx, tz] of treeCoords) {
    setTile(tx, tz, { terrain: 'grass', elevation: 0.35, obstacle: 'tree' });
  }

  // 5. Rocky waterfall cliff in the back-right corner (x = 8..11, z = 0..2)
  const cliffCoords = [
    [9, 0],
    [10, 0],
    [11, 0],
    [9, 1],
    [11, 1],
    [11, 2],
  ];
  for (const [cx, cz] of cliffCoords) {
    setTile(cx, cz, { terrain: 'grass', elevation: 2.0, obstacle: 'cliff' });
  }

  const waterCoords = [
    [10, 1],
    [10, 2],
    [9, 2],
  ];
  for (const [wx, wz] of waterCoords) {
    setTile(wx, wz, { terrain: 'water', elevation: -0.25 });
  }

  // Rocks bordering waterfall & roadside boulder (half cover)
  const rockCoords = [
    [8, 1],
    [8, 2],
    [7, 7],
  ];
  for (const [rx, rz] of rockCoords) {
    setTile(rx, rz, { terrain: 'grass', elevation: 0.5, obstacle: 'rock' });
  }

  return grid;
}

export const HERO_WEAPONS = [
  {
    id: 'longsword',
    name: 'Longsword',
    type: 'melee',
    range: 5,
    toHit: 5,
    attackBonus: 5,
    damage: '1d8+3',
  },
  {
    id: 'shortbow',
    name: 'Shortbow',
    type: 'ranged',
    range: 80,
    toHit: 5,
    attackBonus: 5,
    damage: '1d6+3',
  },
];

export const GOBLIN_ACTIONS = [
  {
    id: 'scimitar',
    name: 'Scimitar',
    type: 'melee',
    range: 5,
    toHit: 4,
    attackBonus: 4,
    damage: '1d6+2',
  },
  {
    id: 'shortbow',
    name: 'Shortbow',
    type: 'ranged',
    range: 80,
    toHit: 4,
    attackBonus: 4,
    damage: '1d6+2',
  },
];

export function createGoblinSkirmisher(index, position) {
  return {
    id: `goblin_${index}`,
    monsterId: 'goblin',
    name: `Cragmaw Goblin Skirmisher ${index}`,
    team: 'enemy',
    isEnemy: true,
    ac: 15,
    hp: 7,
    maxHp: 7,
    speed: '30 ft',
    position: { ...position },
    actions: GOBLIN_ACTIONS.map((a) => ({ ...a })),
    weapons: GOBLIN_ACTIONS.map((a) => ({ ...a })),
  };
}

export function createMockEncounter() {
  const player = {
    id: 'player',
    name: 'Hero',
    team: 'ally',
    isEnemy: false,
    hp: 24,
    maxHp: 24,
    ac: 16,
    speed: 30,
    portrait: '/images/hero_sample.png',
    position: { x: 1, z: 6 },
    weapons: HERO_WEAPONS.map((w) => ({ ...w })),
    actions: HERO_WEAPONS.map((w) => ({ ...w })),
  };

  const companion = {
    id: 'companion_1',
    name: 'Aelar',
    team: 'ally',
    isEnemy: false,
    hp: 18,
    maxHp: 18,
    ac: 15,
    speed: 30,
    portrait: '/images/hero_sample.png',
    position: { x: 2, z: 5 },
    weapons: HERO_WEAPONS.map((w) => ({ ...w })),
    actions: HERO_WEAPONS.map((w) => ({ ...w })),
  };

  const enemies = [
    createGoblinSkirmisher(1, { x: 5, z: 4 }),
    createGoblinSkirmisher(2, { x: 6, z: 7 }),
    createGoblinSkirmisher(3, { x: 8, z: 3 }),
    createGoblinSkirmisher(4, { x: 8, z: 6 }),
  ];

  const units = [player, companion, ...enemies];
  const initialPositions = {};
  for (const unit of units) {
    initialPositions[unit.id] = { ...unit.position };
  }

  return {
    id: 'triboar_goblin_ambush',
    title: 'Triboar Trail — Goblin Ambush',
    name: 'Triboar Trail — Goblin Ambush',
    environment: 'forest',
    grid: buildForestAmbushMap(),
    player,
    companions: [companion],
    enemies,
    monsters: enemies,
    units,
    initialPositions,
  };
}

export const MOCK_ENCOUNTER = createMockEncounter();

const BIOME_ENCOUNTER_THEMES = {
  forest: {
    id: 'triboar_goblin_ambush',
    title: 'Triboar Trail — Goblin Ambush',
    enemyName: 'Cragmaw Goblin Skirmisher',
    terrainFeature: 'Dense Briar Embankment (Half Cover & Difficult Terrain)',
    preset: 'triboar_ambush',
  },
  cavern: {
    id: 'cragmaw_crystal_delve',
    title: 'Cragmaw Hideout — Crystal Delve',
    enemyName: 'Cavern Goblin Raider',
    terrainFeature: 'Stalagmite Chain Tethers & Narrow Rock Chimney',
    preset: null,
  },
  crypt: {
    id: 'sunken_necropolis_vault',
    title: 'Sunken Crypt — Crusader Vault',
    enemyName: 'Crypt Cultist Skirmisher',
    terrainFeature: 'Ankle-Deep Flooded Crypts & Crusader Sarcophagi',
    preset: null,
  },
  volcano: {
    id: 'obsidian_caldera_span',
    title: 'Dragon Lair — Obsidian Caldera',
    enemyName: 'Ashclaw Kobold Stalker',
    terrainFeature: 'Narrow Basalt Span over Bubbling Lava',
    preset: null,
  },
};

/**
 * Builds a ready-to-play D&D 5e tactical encounter for any of the 4 biomes
 * (`'forest' | 'cavern' | 'crypt' | 'volcano'`).
 */
export function createEncounterForBiome(environment = 'forest', customSeed = null) {
  const base = createMockEncounter();
  const key = BIOME_ENCOUNTER_THEMES[environment] ? environment : 'forest';
  if (key === 'forest' && !customSeed) {
    return base;
  }

  const theme = BIOME_ENCOUNTER_THEMES[key];
  const enemies = base.enemies.map((e, idx) => ({
    ...e,
    name: `${theme.enemyName} ${idx + 1}`,
  }));
  const units = [base.player, ...base.companions, ...enemies];

  return {
    ...base,
    id: customSeed || theme.id,
    title: theme.title,
    name: theme.title,
    environment: key,
    terrainFeature: theme.terrainFeature,
    preset: theme.preset,
    grid: null, // Generated deterministically by mapGenerator via tacticalController
    enemies,
    monsters: enemies,
    units,
  };
}

export default MOCK_ENCOUNTER;
