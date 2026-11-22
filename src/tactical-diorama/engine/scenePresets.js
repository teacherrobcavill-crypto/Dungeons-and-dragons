/**
 * Phase 6C — Scene-matched tactical battlefields.
 *
 * Every combat story node is mapped to a bespoke 12x12 battlefield that mirrors the
 * composition of its chapter painting (bridges over chasms, twin pools, dais + throne,
 * ritual circles, lava arches, ...). `generateEncounterMap` stays the fallback for any
 * dynamic / unmapped encounter.
 *
 * A preset = ASCII layout (z rows × x columns) + spawn lanes + a visual `theme`
 * (palette tint, lighting mood, point lights, set-piece props). Pure data / pure functions:
 * no React or THREE imports so it is unit-testable under Node.
 */

import { GRID_SIZE, createCell } from './gridEngine.js';
import { getBiomeConfig } from './biomeRegistry.js';
import { buildForestAmbushMap } from './mockEncounter.js';

/* ------------------------------------------------------------------ */
/* ASCII legend                                                        */
/* ------------------------------------------------------------------ */

/** Terrain glyphs. `floor` / `road` / `hazard` / `difficult` resolve per preset biome. */
const TERRAIN_GLYPHS = {
  '.': { kind: 'floor' },
  ',': { kind: 'road' },
  '~': { kind: 'hazard', elevation: -0.25 },
  ';': { kind: 'difficult', elevation: 0.25 },
  '=': { terrain: 'plank_bridge' },
  '-': { terrain: 'stone_bridge' },
  m: { terrain: 'marble' },
  w: { terrain: 'web' },
  o: { terrain: 'ritual_circle' },
};

/** Prop glyphs -> obstacle ids (all of which have meshes in EnvironmentProps / SetPieces). */
const PROP_GLYPHS = {
  T: 'tree',
  R: 'rock',
  S: 'stalagmite',
  K: 'crystal',
  P: 'pillar',
  W: 'ruin_wall',
  H: 'rock_wall',
  B: 'crate',
  b: 'barrel',
  O: 'obelisk',
  X: 'throne',
  N: 'statue',
  A: 'altar',
  F: 'fire_pit',
  G: 'forge',
  Z: 'sarcophagus',
  V: 'wagon',
  M: 'minecart',
  Y: 'brazier',
  I: 'obsidian_spire',
  J: 'magma_boulder',
  Q: 'piano',
};

const FULL_COVER_PROPS = new Set([
  'tree',
  'stalagmite',
  'pillar',
  'rock_wall',
  'obelisk',
  'statue',
  'obsidian_spire',
]);

export const PRESET_GLYPHS = Object.freeze({
  terrain: Object.keys(TERRAIN_GLYPHS),
  props: Object.keys(PROP_GLYPHS),
});

/* ------------------------------------------------------------------ */
/* Spawn lane helpers                                                  */
/* ------------------------------------------------------------------ */

const PARTY_LANE = [
  { x: 1, z: 5 },
  { x: 1, z: 6 },
  { x: 2, z: 5 },
  { x: 2, z: 6 },
];

const ENEMY_RIGHT_LANE = [
  { x: 8, z: 5 },
  { x: 8, z: 6 },
  { x: 9, z: 4 },
  { x: 9, z: 7 },
  { x: 7, z: 4 },
  { x: 7, z: 7 },
  { x: 10, z: 5 },
  { x: 10, z: 6 },
];

const pts = (...pairs) => pairs.map(([x, z]) => ({ x, z }));

/* ------------------------------------------------------------------ */
/* Preset registry                                                     */
/* ------------------------------------------------------------------ */

/**
 * Shared "mood" fragments so presets in the same biome still look distinct.
 * (Every preset overrides at least palette + lighting + lights + set pieces.)
 */
const TORCH_AMBER = '#ff9a3c';

function light(gx, gz, y, color, intensity = 5, distance = 6.5, flicker = true) {
  return { gx, gz, y, color, intensity, distance, flicker };
}

export const SCENE_PRESETS = [
  /* ============================ LOST MINE ============================ */
  {
    id: 'triboar_ambush',
    nodeIds: ['ambush_trail'],
    label: 'Triboar Trail — Goblin Ambush',
    legacyBuilder: true,
    biome: 'forest',
    description: 'Overturned supply wagon on a muddy cobble road; briar banks, plunge pool + waterfall.',
    theme: {
      corner: true,
      fixtures: true,
      pointLights: [light(3.5, 5.2, 0.9, '#ffb25a', 3.2, 5)],
      setPieces: [],
    },
  },
  {
    id: 'cragmaw_hideout',
    nodeIds: ['cragmaw_entrance'],
    label: 'Cragmaw Hideout — Cave Mouth & Briar Blind',
    biome: 'forest',
    hazard: 'water',
    map: [
      'HHH.T~~.TT.T',
      'HH..R~~..;;T',
      'T...R~~.;;;.',
      '....T~~..;R.',
      '.....==.....',
      '.....~~..R..',
      '.....~~.....',
      '..R..~~..;;.',
      '.....--.....',
      'T....~~..R.T',
      'TT...~~...TT',
      'TTT..~~..TTT',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([8, 4], [8, 7], [9, 6], [7, 6], [7, 3], [10, 5], [8, 9], [10, 7]),
    theme: {
      palette: {
        baseDark: [22, 44, 26],
        baseLight: [48, 84, 50],
        baseAccent: [30, 62, 40],
        poolDeep: [24, 70, 82],
        poolBright: [120, 176, 190],
        poolFoam: [236, 250, 252],
      },
      lighting: {
        ambientColor: '#1c2e28',
        hemiSky: '#6f9c86',
        dirColor: '#c9e6d8',
        weather: 'spores',
        particleColor: '#bfe3d0',
        wispGlow: '#9be8c0',
      },
      pointLights: [light(1.2, 1.0, 0.8, '#7fbf9f', 2.4, 5, false)],
      setPieces: [
        { kind: 'cave_mouth', gx: 1.2, gz: 0.9, scale: 1.1 },
        { kind: 'nest', gx: 9.6, gz: 1.6, scale: 1.15 },
        { kind: 'torch', gx: 4.2, gz: 3.6 },
      ],
    },
  },
  {
    id: 'wolf_kennel',
    nodeIds: ['wolf_kennel'],
    label: 'Wolf Kennel — Chained Cavern & Light Shaft',
    biome: 'cavern',
    hazard: 'water',
    map: [
      'HHSS....SSHH',
      'HS....;...SH',
      'S..;....;..S',
      '...;..S..;..',
      '....S....S..',
      '....;;;;;...',
      '....;;;;;...',
      '....S....S..',
      '...;..S..;..',
      'S..;....;..S',
      'HS....;...SH',
      'HHSS....SSHH',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([7, 5], [7, 6], [9, 5], [9, 6], [8, 3], [8, 8], [5, 3], [5, 8]),
    theme: {
      palette: {
        baseDark: [30, 32, 38],
        baseLight: [66, 70, 78],
        baseAccent: [44, 48, 56],
        difficultTint: [150, 140, 120],
      },
      lighting: {
        ambientColor: '#1d2230',
        dirColor: '#dbe9ff',
        dirIntensity: 1.9,
        hemiSky: '#8fa6c8',
        weather: 'dust',
        particleColor: '#d9e4f5',
      },
      pointLights: [light(5.5, 5.5, 3.2, '#dbe9ff', 9, 9, false)],
      setPieces: [
        { kind: 'skull_pile', gx: 4.6, gz: 6.4 },
        { kind: 'skull_pile', gx: 6.4, gz: 4.7 },
        { kind: 'skull_pile', gx: 3.2, gz: 8.2 },
      ],
    },
  },
  {
    id: 'klarg_twin_pool',
    nodeIds: ['klarg_throne'],
    label: "Klarg's Twin-Pool Cavern — Sub-Boss Sanctum",
    biome: 'cavern',
    hazard: 'water',
    map: [
      'HH.~~~.SSHHH',
      'H..~~~.....H',
      'S...~~..bB.H',
      '...;.......B',
      '..;........B',
      '......F....X',
      '..;........B',
      '...;.......B',
      'S...~~..bB.H',
      'H..~~~.....H',
      'HH.~~~.SSHHH',
      'HH..~~.SSHHH',
    ],
    raised: [{ x0: 9, z0: 3, x1: 11, z1: 7, elevation: 1.2 }],
    partySpawns: PARTY_LANE,
    bossSpawn: { x: 10, z: 5 },
    enemySpawns: pts([8, 3], [8, 7], [7, 5], [9, 3], [9, 7], [6, 3], [6, 7], [8, 5]),
    theme: {
      palette: {
        baseDark: [34, 36, 34],
        baseLight: [72, 70, 60],
        baseAccent: [50, 50, 44],
        patch: [84, 62, 40],
        poolDeep: [22, 70, 78],
        poolBright: [80, 150, 150],
      },
      lighting: {
        ambientColor: '#2a2018',
        ambientIntensity: 0.62,
        hemiSky: '#7a6a58',
        dirColor: '#ffc88a',
        dirIntensity: 1.1,
        fillColor: '#ff9a50',
        fillIntensity: 0.7,
        weather: 'embers',
        particleColor: '#ffb060',
      },
      pointLights: [
        light(6, 5, 0.9, '#ff8a2a', 9, 8),
        light(1.2, 3.2, 1.3, TORCH_AMBER, 4, 5),
        light(11, 1.4, 1.3, TORCH_AMBER, 4, 5),
        light(1.2, 8.6, 1.3, TORCH_AMBER, 4, 5),
      ],
      setPieces: [
        { kind: 'torch', gx: 2.2, gz: 3.8 },
        { kind: 'torch', gx: 2.2, gz: 8.2 },
        { kind: 'torch', gx: 10.4, gz: 2.4 },
      ],
    },
  },
  {
    id: 'tresendar_cellar',
    nodeIds: ['redbrand_cellar'],
    label: 'Tresendar Cellar — The Cold Crevasse',
    biome: 'cavern',
    hazard: 'chasm',
    floor: 'flagstone',
    road: 'flagstone',
    map: [
      'W.P..~~..P.W',
      '.....~~.....',
      '.P...~~...P.',
      '.....~~.....',
      '.....==.....',
      '.....~~..B..',
      '..P..~~..b..',
      '.....~~.....',
      '.....--.....',
      '.P...~~...P.',
      '.....~~.....',
      'W.P..~~..P.W',
    ],
    partySpawns: pts([1, 6], [1, 5], [2, 5], [1, 4]),
    enemySpawns: pts([8, 4], [8, 8], [8, 6], [7, 5], [7, 7], [9, 3], [9, 9], [10, 6]),
    theme: {
      palette: {
        baseDark: [34, 34, 40],
        baseLight: [76, 74, 82],
        baseAccent: [52, 52, 60],
        poolDeep: [14, 6, 32],
        poolBright: [96, 190, 150],
        poolFoam: [180, 120, 230],
        gridLine: [10, 10, 16],
      },
      lighting: {
        ambientColor: '#241a30',
        hemiSky: '#6a4f8a',
        dirColor: '#c4a8ff',
        dirIntensity: 1.2,
        fillColor: '#ffb070',
        weather: 'spores',
        particleColor: '#b78cff',
        wispGlow: '#7cf0b0',
      },
      pointLights: [
        light(5.5, 5.5, 0.1, '#9a6bff', 7, 7, false),
        light(0.4, 3, 1.4, TORCH_AMBER, 4, 5),
        light(11.4, 3, 1.4, TORCH_AMBER, 4, 5),
        light(11.4, 8, 1.4, TORCH_AMBER, 4, 5),
      ],
      setPieces: [
        { kind: 'torch', gx: 0.6, gz: 2.4 },
        { kind: 'torch', gx: 11.4, gz: 2.4 },
        { kind: 'torch', gx: 11.4, gz: 9.2 },
      ],
    },
  },
  {
    id: 'wave_echo_forge',
    nodeIds: ['wave_echo_forge'],
    label: 'Wave Echo Cave — Green-Flame Forge',
    biome: 'cavern',
    hazard: 'water',
    map: [
      'HHS.....SHHH',
      'HS........SH',
      'S...;.......',
      '..;.........',
      '............',
      '..........G.',
      '............',
      '..;.........',
      '~~........S.',
      '~~~~.....S..',
      '~~~~~....SHH',
      '~~~~~~..HHHH',
    ],
    raised: [
      { x0: 9, z0: 3, x1: 11, z1: 7, elevation: 1.2 },
      { x0: 8, z0: 4, x1: 8, z1: 6, elevation: 0.6 },
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([9, 5], [8, 3], [7, 4], [7, 6], [8, 7], [6, 5], [9, 3], [9, 7]),
    theme: {
      palette: {
        baseDark: [22, 34, 34],
        baseLight: [48, 76, 70],
        baseAccent: [30, 52, 50],
        poolDeep: [14, 58, 74],
        poolBright: [74, 168, 186],
      },
      lighting: {
        ambientColor: '#12261f',
        hemiSky: '#3a8a6c',
        dirColor: '#7dffb8',
        dirIntensity: 1.1,
        fillColor: '#5affb0',
        fillIntensity: 0.55,
        weather: 'spores',
        particleColor: '#7dffb8',
        wispGlow: '#4dff9a',
        wispCore: '#d9fff0',
      },
      pointLights: [light(10, 5, 2.0, '#39ff88', 12, 9)],
      setPieces: [
        { kind: 'flame', gx: 10, gz: 5, y: 0.55, color: '#43ff8e', scale: 1.5 },
        { kind: 'skull_pile', gx: 1.4, gz: 3.8 },
        { kind: 'skull_pile', gx: 6.5, gz: 8.4 },
      ],
    },
  },
  {
    id: 'black_spider_temple',
    nodeIds: ['black_spider_sanctum'],
    label: 'Temple of Dumathoin — Sanctum of the Black Spider',
    biome: 'cavern',
    hazard: 'chasm',
    floor: 'flagstone',
    road: 'flagstone',
    map: [
      'ww.........w',
      'w..........w',
      '...P..P.....',
      '...ww.ww....',
      '............',
      '.........A.N',
      '............',
      '...ww.ww....',
      '...P..P.....',
      'w..........w',
      'ww.........w',
      'w....w.....w',
    ],
    raised: [{ x0: 9, z0: 3, x1: 11, z1: 8, elevation: 1.2 }],
    partySpawns: PARTY_LANE,
    bossSpawn: { x: 10, z: 5 },
    enemySpawns: pts([8, 3], [8, 8], [9, 7], [9, 3], [8, 5], [7, 4], [7, 7], [10, 7]),
    theme: {
      palette: {
        baseDark: [24, 26, 34],
        baseLight: [58, 62, 74],
        baseAccent: [38, 42, 54],
        mortar: [18, 20, 26],
      },
      surfaces: { web: [214, 220, 230], dais: [70, 74, 88] },
      lighting: {
        ambientColor: '#1a2030',
        hemiSky: '#6a7aa0',
        dirColor: '#a8bce0',
        dirIntensity: 1.25,
        fillColor: '#ffb870',
        fillIntensity: 0.5,
        weather: 'dust',
        particleColor: '#c8d4e8',
        wispGlow: '#b49cff',
      },
      pointLights: [
        light(0.6, 3.2, 1.5, TORCH_AMBER, 4.5, 5.5),
        light(0.6, 8.2, 1.5, TORCH_AMBER, 4.5, 5.5),
        light(10.4, 5.5, 2.4, '#8a9cff', 4, 5, false),
      ],
      setPieces: [
        { kind: 'web_canopy', gx: 3.5, gz: 2.4, scale: 1.2 },
        { kind: 'web_canopy', gx: 6.5, gz: 8.4, scale: 1.2 },
        { kind: 'web_canopy', gx: 9, gz: 5.5, scale: 1.5 },
        { kind: 'torch', gx: 0.6, gz: 3.6 },
        { kind: 'torch', gx: 0.6, gz: 8.4 },
      ],
    },
  },

  /* =========================== DRAGON LAIR =========================== */
  {
    id: 'kobold_gallery',
    nodeIds: ['kobold_gallery'],
    label: 'Kobold Gallery — Trapped Mine Tracks',
    biome: 'cavern',
    hazard: 'water',
    map: [
      'HHHH..SS.HHH',
      'H.........BH',
      '....K..;....',
      '............',
      ',,,,,M,,,,,,',
      '..;.........',
      '.........;..',
      ',,,,,,,M,,,,',
      '............',
      '....K..;....',
      'H.........bH',
      'HHHH..SS.HHH',
    ],
    partySpawns: pts([1, 5], [1, 4], [2, 4], [1, 7]),
    enemySpawns: pts([8, 4], [9, 7], [7, 2], [9, 5], [6, 6], [8, 9], [10, 4], [10, 7]),
    theme: {
      palette: {
        baseDark: [38, 30, 28],
        baseLight: [82, 64, 54],
        baseAccent: [54, 42, 36],
        roadA: [96, 70, 50],
        roadB: [120, 88, 62],
      },
      lighting: {
        ambientColor: '#2a1a14',
        hemiSky: '#8a5a44',
        dirColor: '#ffb98a',
        dirIntensity: 1.1,
        fillColor: '#ff7a3a',
        fillIntensity: 0.65,
        weather: 'dust',
        particleColor: '#d8a070',
      },
      pointLights: [
        light(4, 2.4, 1.4, '#ff8844', 5, 6),
        light(8.5, 9.4, 1.4, '#ff8844', 5, 6),
        light(5, 5.5, 0.6, '#ff6a2a', 3, 5),
      ],
      setPieces: [
        { kind: 'torch', gx: 3.6, gz: 2.0 },
        { kind: 'torch', gx: 8.6, gz: 9.6 },
      ],
    },
  },
  {
    id: 'tiamat_shrine',
    nodeIds: ['tiamat_shrine'],
    label: 'Shrine of Tiamat — Obelisk Ritual Plaza',
    biome: 'crypt',
    hazard: 'chasm',
    map: [
      'P..........P',
      '............',
      '...O....O...',
      '....oooo....',
      '...ooooooo..',
      '...oooAooo..',
      '...ooooooo..',
      '....oooo....',
      '...O....O...',
      '............',
      'P..........P',
      '............',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([7, 4], [7, 7], [8, 5], [8, 6], [9, 4], [9, 7], [6, 3], [6, 8]),
    theme: {
      palette: {
        baseDark: [24, 24, 40],
        baseLight: [56, 58, 86],
        baseAccent: [38, 40, 64],
        mortar: [16, 16, 30],
      },
      surfaces: { ritual: [176, 70, 255] },
      lighting: {
        ambientColor: '#1c1a3a',
        hemiSky: '#6a60c0',
        dirColor: '#a99cff',
        dirIntensity: 1.2,
        fillColor: '#ff7ab8',
        fillIntensity: 0.4,
        weather: 'dust',
        particleColor: '#b0a0ff',
      },
      pointLights: [light(6, 5, 1.0, '#a855f7', 9, 8, false)],
      setPieces: [
        { kind: 'ritual_flames', gx: 5.5, gz: 5, scale: 1.0, color: '#b86bff' },
        { kind: 'floating_gem', gx: 6, gz: 5, y: 1.9, color: '#d38bff' },
      ],
    },
  },
  {
    id: 'magma_bridge',
    nodeIds: ['magma_bridge'],
    label: 'Magma Bridge — Obsidian Arch over the Lava River',
    biome: 'volcano',
    hazard: 'lava',
    map: [
      'II..~~~~..II',
      'I...~~~~...I',
      '....~~~~.J..',
      '.J..~~~~....',
      '....~~~~....',
      '....----....',
      '....----....',
      '....~~~~..J.',
      '....~~~~....',
      '..J.~~~~.J..',
      'I...~~~~...I',
      'II..~~~~..II',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([7, 5], [7, 6], [9, 4], [9, 7], [8, 5], [8, 6], [10, 5], [10, 6]),
    theme: {
      surfaces: { stoneBridge: [30, 26, 28] },
      lighting: {
        ambientColor: '#2a1008',
        hemiSky: '#9a4a24',
        dirColor: '#ff9a5a',
        dirIntensity: 0.9,
        fillColor: '#ff5a1f',
        fillIntensity: 0.6,
      },
      pointLights: [
        light(5.5, 3.5, 0.2, '#ff5a1f', 10, 8, false),
        light(5.5, 8.5, 0.2, '#ff5a1f', 10, 8, false),
      ],
      setPieces: [],
    },
  },
  {
    id: 'obsidian_antechamber',
    nodeIds: ['obsidian_antechamber'],
    label: 'Obsidian Antechamber — Spire Hall & Lava Moats',
    biome: 'volcano',
    hazard: 'lava',
    map: [
      '~~~~~~~~~~~~',
      '~~,,,,,,,,~~',
      '.I..;..;..I.',
      '............',
      '..Y......Y..',
      ',,,,,,,,,,,,',
      ',,,,,,,,,,,,',
      '..Y......Y..',
      '............',
      '.I..;..;..I.',
      '~~,,,,,,,,~~',
      '~~~~~~~~~~~~',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([8, 5], [8, 6], [6, 3], [8, 4], [8, 7], [7, 8], [10, 5], [10, 6]),
    theme: {
      palette: {
        baseDark: [26, 20, 24],
        baseLight: [58, 48, 56],
        baseAccent: [40, 32, 40],
        roadA: [44, 38, 52],
        roadB: [70, 58, 76],
        roadC: [92, 78, 100],
      },
      lighting: {
        ambientColor: '#241420',
        hemiSky: '#8a3a3a',
        dirColor: '#ff8a7a',
        dirIntensity: 0.95,
        fillColor: '#ff3a1a',
        fillIntensity: 0.5,
      },
      pointLights: [
        light(2.5, 4, 1.2, '#ff6a2a', 5, 6),
        light(9.5, 4, 1.2, '#ff6a2a', 5, 6),
        light(2.5, 7, 1.2, '#ff6a2a', 5, 6),
        light(9.5, 7, 1.2, '#ff6a2a', 5, 6),
      ],
      setPieces: [],
    },
  },
  {
    id: 'voranthos_caldera',
    nodeIds: ['voranthos_caldera'],
    label: 'Caldera of Voranthos — Gold Hoard Arena',
    biome: 'volcano',
    hazard: 'lava',
    map: [
      '~~~~~~~~~~~~',
      '~~~..~~~~~~~',
      '....J.......',
      '..I.....J...',
      '............',
      '.....J......',
      '............',
      '............',
      '..I.....J...',
      '....J.......',
      '~~~..~~~~~~~',
      '~~~~~~~~~~~~',
    ],
    raised: [{ x0: 8, z0: 4, x1: 10, z1: 7, elevation: 1.5 }],
    partySpawns: PARTY_LANE,
    bossSpawn: { x: 9, z: 5 },
    enemySpawns: pts([8, 5], [8, 6], [10, 5], [10, 6], [7, 4], [7, 7], [6, 5], [6, 6]),
    theme: {
      corner: false,
      palette: {
        baseDark: [30, 22, 22],
        baseLight: [66, 50, 46],
        baseAccent: [44, 34, 32],
      },
      surfaces: { dais: [150, 112, 38] },
      lighting: {
        ambientColor: '#301008',
        ambientIntensity: 0.6,
        hemiSky: '#c0502a',
        dirColor: '#ffb070',
        dirIntensity: 1.25,
        fillColor: '#ff4a14',
        fillIntensity: 0.7,
        weather: 'embers',
      },
      pointLights: [
        light(9, 5.5, 2.2, '#ffc24a', 8, 7, false),
        light(2.5, 0.8, 0.2, '#ff5a1f', 8, 7, false),
        light(8.5, 10.6, 0.2, '#ff5a1f', 8, 7, false),
      ],
      setPieces: [{ kind: 'hoard', gx: 9, gz: 5.5, y: 0.52, scale: 1.55 }],
    },
  },

  /* =========================== HAUNTED MANOR =========================== */
  {
    id: 'grand_foyer',
    nodeIds: ['grand_foyer'],
    label: 'Grand Foyer — Checkered Hall & Grand Staircase',
    biome: 'crypt',
    hazard: 'chasm',
    floor: 'marble',
    road: 'marble',
    map: [
      'N..........N',
      '............',
      '..Q.....N...',
      '............',
      '............',
      '............',
      '............',
      '............',
      '........N...',
      '............',
      '............',
      'N..........N',
    ],
    raised: [
      { x0: 8, z0: 3, x1: 8, z1: 8, elevation: 0.5 },
      { x0: 9, z0: 3, x1: 9, z1: 8, elevation: 1.0 },
      { x0: 10, z0: 3, x1: 11, z1: 8, elevation: 1.5 },
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([8, 5], [7, 4], [7, 7], [9, 5], [6, 6], [9, 3], [9, 8], [6, 3]),
    theme: {
      palette: {
        baseDark: [30, 30, 36],
        baseLight: [70, 72, 82],
        mortar: [14, 14, 18],
      },
      surfaces: { marbleA: [196, 198, 206], marbleB: [26, 26, 32], dais: [96, 38, 44] },
      lighting: {
        ambientColor: '#1c2236',
        hemiSky: '#7a8cb8',
        dirColor: '#b8ccff',
        dirIntensity: 1.35,
        fillColor: '#ffe0b0',
        fillIntensity: 0.45,
        weather: 'dust',
        particleColor: '#c8d6f0',
        wispGlow: '#8ad0ff',
      },
      pointLights: [
        light(4, 3, 2.2, '#cfe0ff', 5, 7, false),
        light(7, 8, 2.2, '#cfe0ff', 5, 7, false),
        light(2, 2, 0.9, '#7ab8ff', 3, 4, false),
      ],
      setPieces: [
        { kind: 'candelabra', gx: 4.5, gz: 1.4 },
        { kind: 'candelabra', gx: 4.5, gz: 10.2 },
      ],
    },
  },
  {
    id: 'whispering_gallery',
    nodeIds: ['master_study'],
    label: 'Whispering Gallery — Portrait Corridor',
    biome: 'crypt',
    hazard: 'chasm',
    floor: 'flagstone',
    map: [
      'WWWWWWWWWWWW',
      'WWWWWWWWWWWW',
      'W.P..P..P..W',
      '............',
      '............',
      ',,,,,,,,,B,,',
      ',,,,,,,,,,,,',
      '............',
      '............',
      'W.P..P..P..W',
      'WWWWWWWWWWWW',
      'WWWWWWWWWWWW',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([8, 6], [9, 4], [9, 7], [7, 3], [7, 8], [10, 5], [10, 6], [6, 4]),
    theme: {
      palette: {
        baseDark: [28, 26, 32],
        baseLight: [58, 54, 62],
        roadA: [78, 38, 46],
        roadB: [96, 48, 56],
        roadC: [112, 60, 66],
        mortar: [18, 16, 20],
      },
      lighting: {
        ambientColor: '#1a1822',
        ambientIntensity: 0.42,
        hemiSky: '#605a78',
        dirColor: '#8a90b8',
        dirIntensity: 0.8,
        fillColor: '#ffc880',
        fillIntensity: 0.55,
        weather: 'dust',
      },
      pointLights: [
        light(3, 3, 1.3, '#ffcf88', 4.5, 5),
        light(7, 3, 1.3, '#ffcf88', 4.5, 5),
        light(3, 8, 1.3, '#ffcf88', 4.5, 5),
        light(7, 8, 1.3, '#ffcf88', 4.5, 5),
      ],
      setPieces: [
        { kind: 'candelabra', gx: 3.5, gz: 3.2 },
        { kind: 'candelabra', gx: 7.5, gz: 3.2 },
        { kind: 'candelabra', gx: 3.5, gz: 8.0 },
        { kind: 'candelabra', gx: 7.5, gz: 8.0 },
      ],
    },
  },
  {
    id: 'sunken_crypts',
    nodeIds: ['sunken_crypts'],
    label: 'Sunken Crypts — Flooded Ossuary Channel',
    biome: 'crypt',
    hazard: 'water',
    map: [
      'PZ........ZP',
      '............',
      '..;;..~~....',
      '.....~~~~;..',
      '....~~~~....',
      '....~--~....',
      '....~--~....',
      '....~~~~....',
      '.....~~~~;..',
      '..;;..~~....',
      '............',
      'PZ........ZP',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([8, 5], [8, 6], [9, 4], [9, 7], [8, 2], [8, 9], [10, 5], [10, 6]),
    theme: {
      palette: {
        baseDark: [24, 30, 30],
        baseLight: [52, 62, 60],
        baseAccent: [34, 44, 44],
        poolDeep: [10, 44, 52],
        poolBright: [56, 150, 150],
        poolFoam: [180, 230, 224],
      },
      lighting: {
        ambientColor: '#14262a',
        hemiSky: '#4a8a8a',
        dirColor: '#9be0d8',
        dirIntensity: 1.1,
        fillColor: '#6af0d0',
        fillIntensity: 0.35,
        weather: 'spores',
        particleColor: '#8ae8d8',
        wispGlow: '#5affd8',
      },
      pointLights: [light(5.5, 5.5, 0.4, '#3adcc8', 6, 6, false)],
      setPieces: [
        { kind: 'skull_pile', gx: 2.2, gz: 3.2 },
        { kind: 'skull_pile', gx: 9.4, gz: 9.6 },
      ],
    },
  },
  {
    id: 'ritual_ossuary',
    nodeIds: ['ritual_ossuary'],
    label: 'Ritual Ossuary — Violet Flame Circle & Draped Altar',
    biome: 'crypt',
    hazard: 'chasm',
    map: [
      'P..........P',
      '..;.......;.',
      '...P....P...',
      '....ooo.....',
      '...ooooo....',
      '...oooooo.A.',
      '...ooooo....',
      '....ooo.....',
      '...P....P...',
      '..;.......;.',
      '............',
      'P..........P',
    ],
    raised: [{ x0: 9, z0: 4, x1: 11, z1: 6, elevation: 1.2 }],
    partySpawns: PARTY_LANE,
    bossSpawn: { x: 9, z: 5 },
    enemySpawns: pts([10, 4], [10, 6], [8, 3], [8, 9], [7, 2], [7, 9], [8, 5], [6, 5]),
    theme: {
      palette: {
        baseDark: [24, 24, 30],
        baseLight: [54, 54, 66],
        baseAccent: [34, 34, 44],
        mortar: [14, 14, 20],
      },
      surfaces: { ritual: [168, 85, 247], dais: [74, 70, 86] },
      lighting: {
        ambientColor: '#1a1626',
        hemiSky: '#6a5a96',
        dirColor: '#a898e8',
        dirIntensity: 1.05,
        fillColor: '#c084fc',
        fillIntensity: 0.45,
        weather: 'dust',
        particleColor: '#c8b8ff',
        wispGlow: '#d0a8ff',
      },
      pointLights: [
        light(5, 5, 1.2, '#b36bff', 9, 7, false),
        light(0.6, 1.4, 1.3, TORCH_AMBER, 3.5, 5),
        light(11.4, 9.6, 1.3, TORCH_AMBER, 3.5, 5),
      ],
      setPieces: [
        { kind: 'ritual_flames', gx: 5, gz: 5, scale: 1.45, color: '#b36bff' },
        { kind: 'skull_pile', gx: 0.8, gz: 10.4 },
        { kind: 'skull_pile', gx: 11.2, gz: 0.8 },
        { kind: 'skull_pile', gx: 3.0, gz: 2.4 },
        { kind: 'skull_pile', gx: 8.6, gz: 9.2 },
      ],
    },
  },

  /* =========================== THIEVES' GUILD =========================== */
  {
    id: 'smuggler_canal',
    nodeIds: ['smuggler_canal'],
    label: 'Smuggler Canal — Plank & Stone Crossings',
    biome: 'forest',
    hazard: 'water',
    floor: 'cobble',
    road: 'cobble',
    map: [
      'Bb........bB',
      '............',
      '............',
      '..B.......b.',
      '............',
      '...~~=~~~-~.',
      '...~~=~~~-~.',
      '............',
      '..B.......b.',
      '............',
      '............',
      'Bb........bB',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([8, 3], [9, 4], [10, 9], [7, 8], [8, 9], [9, 7], [6, 3], [10, 2]),
    theme: {
      palette: {
        baseDark: [30, 32, 38],
        baseLight: [66, 68, 76],
        baseAccent: [44, 46, 54],
        roadA: [84, 84, 92],
        roadB: [104, 102, 108],
        poolDeep: [12, 36, 54],
        poolBright: [40, 100, 128],
      },
      lighting: {
        ambientColor: '#161c2c',
        hemiSky: '#52668c',
        dirColor: '#8aa8e0',
        dirIntensity: 1.2,
        fillColor: '#ffb868',
        fillIntensity: 0.6,
        weather: 'rain',
        particleColor: '#9ab8e8',
      },
      pointLights: [
        light(2.4, 3.4, 1.5, '#ffb050', 5, 6),
        light(10.4, 8.4, 1.5, '#ffb050', 5, 6),
        light(9.5, 2.4, 1.5, '#ffb050', 4, 5),
      ],
      setPieces: [
        { kind: 'torch', gx: 2.0, gz: 3.8 },
        { kind: 'torch', gx: 10.6, gz: 8.0 },
        { kind: 'torch', gx: 9.8, gz: 2.6 },
      ],
    },
  },
  {
    id: 'hall_of_whispers',
    nodeIds: ['hall_of_whispers'],
    label: 'Hall of Whispers — Guild Atrium & Mezzanine',
    biome: 'crypt',
    hazard: 'chasm',
    floor: 'marble',
    road: 'marble',
    map: [
      'B.b.......bB',
      '............',
      '..P..P..P...',
      '..........B.',
      '............',
      '............',
      '............',
      '............',
      '..P..P..P.B.',
      '............',
      '............',
      'B.b.......bB',
    ],
    raised: [{ x0: 9, z0: 4, x1: 11, z1: 7, elevation: 1.0 }],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([8, 5], [8, 6], [9, 5], [9, 6], [6, 4], [6, 7], [10, 5], [10, 6]),
    theme: {
      palette: {
        baseDark: [26, 28, 34],
        baseLight: [60, 64, 74],
        mortar: [14, 16, 20],
      },
      surfaces: { marbleA: [150, 154, 166], marbleB: [34, 36, 44], dais: [60, 50, 90] },
      lighting: {
        ambientColor: '#1a1c2e',
        hemiSky: '#6a74a0',
        dirColor: '#9aa8d8',
        dirIntensity: 1.1,
        fillColor: '#ffd090',
        fillIntensity: 0.5,
        weather: 'dust',
      },
      pointLights: [
        light(2.5, 2.2, 1.4, '#ffd098', 4, 5.5),
        light(8.5, 2.2, 1.4, '#ffd098', 4, 5.5),
        light(5.5, 9.4, 1.4, '#ffd098', 4, 5.5),
      ],
      setPieces: [
        { kind: 'candelabra', gx: 3.5, gz: 1.6 },
        { kind: 'candelabra', gx: 8.5, gz: 1.6 },
      ],
    },
  },
  {
    id: 'rune_vault',
    nodeIds: ['rune_vault_corridor'],
    label: 'Rune Vault Corridor — Pressure-Plate Gallery',
    biome: 'cavern',
    hazard: 'chasm',
    floor: 'flagstone',
    road: 'flagstone',
    map: [
      'HHHHHHHHHHHH',
      'HHHHHHHHHHHH',
      'H..o..o..o.H',
      '............',
      '..W..o..W...',
      '............',
      '............',
      '..W..o..W...',
      '............',
      'H..o..o..o.H',
      'HHHHHHHHHHHH',
      'HHHHHHHHHHHH',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([8, 5], [8, 6], [9, 4], [9, 7], [10, 5], [10, 6], [7, 3], [7, 8]),
    theme: {
      palette: {
        baseDark: [24, 28, 38],
        baseLight: [56, 66, 84],
        baseAccent: [34, 42, 58],
        mortar: [14, 18, 26],
      },
      surfaces: { ritual: [64, 220, 255] },
      lighting: {
        ambientColor: '#12202e',
        hemiSky: '#3a7aa8',
        dirColor: '#7ad8ff',
        dirIntensity: 1.05,
        fillColor: '#40d0ff',
        fillIntensity: 0.4,
        weather: 'dust',
        particleColor: '#8ae0ff',
        wispGlow: '#40e0ff',
      },
      pointLights: [
        light(3, 2.5, 0.4, '#40d8ff', 4, 4.5, false),
        light(6, 4.5, 0.4, '#40d8ff', 4, 4.5, false),
        light(9, 9.5, 0.4, '#40d8ff', 4, 4.5, false),
      ],
      setPieces: [],
    },
  },
  {
    id: 'shadow_sanctum',
    nodeIds: ['shadow_sanctum'],
    label: 'Shadow Sanctum — Reflecting Pool & Throne Dais',
    biome: 'crypt',
    hazard: 'water',
    floor: 'marble',
    road: 'marble',
    map: [
      'P..........P',
      '............',
      '...P....P...',
      '..........N.',
      '...~~~~.....',
      '...~~~~....X',
      '...~~~~.....',
      '...~~~~.....',
      '...P....P.N.',
      '............',
      '............',
      'P..........P',
    ],
    raised: [{ x0: 9, z0: 4, x1: 11, z1: 6, elevation: 1.0 }],
    partySpawns: PARTY_LANE,
    bossSpawn: { x: 10, z: 5 },
    enemySpawns: pts([8, 3], [8, 9], [9, 3], [9, 8], [7, 2], [7, 9], [8, 5], [9, 7]),
    theme: {
      palette: {
        baseDark: [16, 16, 22],
        baseLight: [40, 38, 50],
        mortar: [8, 8, 12],
        poolDeep: [6, 6, 12],
        poolBright: [60, 30, 40],
        poolFoam: [180, 60, 70],
        liquidColor: '#0a0a14',
        liquidEmissive: '#3a0a14',
      },
      surfaces: { marbleA: [48, 46, 58], marbleB: [12, 12, 18], dais: [60, 36, 40] },
      lighting: {
        background: '#030307',
        fog: '#030307',
        ambientColor: '#140c18',
        ambientIntensity: 0.4,
        hemiSky: '#5a2a4a',
        dirColor: '#a06a90',
        dirIntensity: 0.9,
        fillColor: '#ff5a5a',
        fillIntensity: 0.4,
        weather: 'dust',
        particleColor: '#d08090',
      },
      pointLights: [
        light(10, 5, 3.2, '#ff3a4a', 9, 8, false),
        light(0.6, 3, 1.4, TORCH_AMBER, 3.5, 5),
        light(0.6, 8.4, 1.4, TORCH_AMBER, 3.5, 5),
      ],
      setPieces: [
        { kind: 'floating_gem', gx: 10.3, gz: 5, y: 2.6, color: '#ff3a52' },
        { kind: 'torch', gx: 0.6, gz: 3.6 },
        { kind: 'torch', gx: 0.6, gz: 8.4 },
      ],
    },
  },

  /* =========================== ANCIENT TEMPLE =========================== */
  {
    id: 'ziggurat_gates',
    nodeIds: ['ziggurat_gates'],
    label: 'Ziggurat Gates — Overgrown Approach',
    biome: 'forest',
    hazard: 'water',
    map: [
      'TTT...T..TTT',
      'TT.;....;..T',
      'T..;.P...;..',
      '..;.........',
      '..........;.',
      ',,,,,,,,,,,,',
      ',,,,,,,,,,,,',
      '..;.........',
      '..........;.',
      'T..;.P...;..',
      'TT.;....;..T',
      'TTT...T..TTT',
    ],
    raised: [
      { x0: 8, z0: 3, x1: 8, z1: 8, elevation: 0.5 },
      { x0: 9, z0: 3, x1: 9, z1: 8, elevation: 1.0 },
      { x0: 10, z0: 3, x1: 11, z1: 8, elevation: 1.5 },
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([9, 4], [9, 7], [8, 5], [8, 6], [10, 5], [10, 6], [7, 4], [7, 7]),
    theme: {
      palette: {
        baseDark: [20, 46, 24],
        baseLight: [52, 96, 44],
        baseAccent: [30, 70, 34],
        patch: [58, 76, 30],
        roadA: [92, 96, 84],
        roadB: [118, 120, 100],
      },
      lighting: {
        ambientColor: '#1a2e1c',
        ambientIntensity: 0.55,
        hemiSky: '#8ac07a',
        dirColor: '#ffe9a0',
        dirIntensity: 1.7,
        fillColor: '#ffd890',
        fillIntensity: 0.5,
        weather: 'spores',
        particleColor: '#e8f2a0',
        wispGlow: '#d0ff70',
      },
      pointLights: [light(9, 5.5, 1.6, '#ffe070', 3.5, 6, false)],
      setPieces: [{ kind: 'ziggurat', gx: 12.6, gz: 5.5, scale: 1.0 }],
    },
  },
  {
    id: 'sunken_cenote',
    nodeIds: ['sunken_cenote'],
    label: 'Sunken Cenote — Rope Bridge over the Sinkhole',
    biome: 'cavern',
    hazard: 'water',
    map: [
      'HHS.....wSHH',
      'HS........SH',
      '...~~~~.w...',
      '..~~~~~~....',
      '..~~~~~~.w..',
      '..======....',
      '..~~~~~~....',
      '..~~~~~~.w..',
      '...~~~~.....',
      '............',
      'HS.w......SH',
      'HHS.w...SSHH',
    ],
    partySpawns: pts([1, 5], [1, 4], [1, 6], [2, 5]),
    enemySpawns: pts([9, 5], [9, 4], [9, 6], [8, 2], [8, 8], [10, 5], [7, 9], [10, 3]),
    theme: {
      palette: {
        baseDark: [22, 34, 36],
        baseLight: [50, 78, 80],
        baseAccent: [30, 54, 56],
        poolDeep: [10, 62, 84],
        poolBright: [70, 188, 204],
        poolFoam: [220, 252, 255],
      },
      surfaces: { plank: [116, 84, 54] },
      lighting: {
        ambientColor: '#142830',
        hemiSky: '#5aa8c0',
        dirColor: '#c4ecff',
        dirIntensity: 1.8,
        fillColor: '#8adcff',
        fillIntensity: 0.35,
        weather: 'spores',
        particleColor: '#bfeaff',
        wispGlow: '#6af0ff',
      },
      pointLights: [light(5, 5.5, 3.0, '#d4f2ff', 8, 9, false)],
      setPieces: [{ kind: 'web_canopy', gx: 8.6, gz: 3.4, scale: 1.0 }],
    },
  },
  {
    id: 'serpent_altar',
    nodeIds: ['serpent_altar'],
    label: 'Serpent Altar — Coiled Idol Ring',
    biome: 'crypt',
    hazard: 'chasm',
    map: [
      'P..........P',
      '............',
      '..N......N..',
      '....oooo....',
      '...o....o...',
      '...o..A.o...',
      '...o....o...',
      '....oooo....',
      '..N......N..',
      '............',
      '............',
      'P..........P',
    ],
    partySpawns: PARTY_LANE,
    enemySpawns: pts([7, 4], [7, 7], [9, 5], [9, 6], [8, 3], [8, 8], [6, 4], [6, 6]),
    theme: {
      palette: {
        baseDark: [20, 34, 26],
        baseLight: [46, 76, 54],
        baseAccent: [30, 54, 38],
        mortar: [12, 22, 16],
      },
      surfaces: { ritual: [96, 230, 120] },
      lighting: {
        ambientColor: '#12281a',
        hemiSky: '#52b070',
        dirColor: '#b8f0a0',
        dirIntensity: 1.1,
        fillColor: '#ffd060',
        fillIntensity: 0.4,
        weather: 'spores',
        particleColor: '#b8ff90',
        wispGlow: '#90ff70',
      },
      pointLights: [light(6, 5, 1.0, '#7dff6a', 7, 6.5, false)],
      setPieces: [
        { kind: 'ritual_flames', gx: 6, gz: 5, scale: 0.7, color: '#7dff6a' },
        { kind: 'torch', gx: 2.4, gz: 2.6 },
        { kind: 'torch', gx: 9.4, gz: 8.4 },
      ],
    },
  },
  {
    id: 'throne_sleeping_god',
    nodeIds: ['throne_sleeping_god'],
    label: 'Throne of the Sleeping God — Armillary Observatory',
    biome: 'crypt',
    hazard: 'chasm',
    floor: 'marble',
    road: 'marble',
    map: [
      'O..........O',
      '............',
      '....oooo....',
      '...o....o...',
      '..o......o..',
      '..o......o.X',
      '..o......o..',
      '...o....o...',
      '....oooo....',
      '............',
      '............',
      'O..........O',
    ],
    raised: [{ x0: 10, z0: 4, x1: 11, z1: 6, elevation: 1.2 }],
    partySpawns: PARTY_LANE,
    bossSpawn: { x: 10, z: 5 },
    enemySpawns: pts([8, 4], [8, 7], [9, 3], [9, 8], [7, 5], [7, 6], [6, 2], [6, 9]),
    theme: {
      palette: {
        baseDark: [18, 20, 40],
        baseLight: [44, 50, 92],
        baseAccent: [28, 32, 64],
        mortar: [10, 12, 28],
      },
      surfaces: { marbleA: [60, 70, 130], marbleB: [20, 22, 54], ritual: [120, 140, 255], dais: [44, 48, 90] },
      lighting: {
        background: '#04050c',
        fog: '#04050c',
        ambientColor: '#161a40',
        hemiSky: '#5a6ad0',
        dirColor: '#a0b0ff',
        dirIntensity: 1.2,
        fillColor: '#c080ff',
        fillIntensity: 0.5,
        weather: 'dust',
        particleColor: '#a8b8ff',
        wispGlow: '#8aa0ff',
      },
      pointLights: [
        light(5.5, 5.5, 1.8, '#7a8cff', 9, 9, false),
        light(10, 5, 2.4, '#c080ff', 4, 5, false),
      ],
      setPieces: [{ kind: 'armillary', gx: 5.5, gz: 5.5, y: 0.7, scale: 0.78 }],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Lookup                                                              */
/* ------------------------------------------------------------------ */

export const SCENE_PRESET_BY_ID = Object.freeze(
  Object.fromEntries(SCENE_PRESETS.map((p) => [p.id, p]))
);

/** node.id -> preset id (also re-exported as `NODE_SCENE_PRESETS` by mainAppAdapter). */
export const NODE_SCENE_PRESET_IDS = Object.freeze(
  Object.fromEntries(SCENE_PRESETS.flatMap((p) => p.nodeIds.map((nodeId) => [nodeId, p.id])))
);

export function getScenePresetById(id) {
  return (id && SCENE_PRESET_BY_ID[id]) || null;
}

export function getScenePreset(nodeId) {
  return getScenePresetById(nodeId ? NODE_SCENE_PRESET_IDS[nodeId] : null);
}

/* ------------------------------------------------------------------ */
/* Grid construction                                                   */
/* ------------------------------------------------------------------ */

function resolveTerrain(preset, kind) {
  const biome = getBiomeConfig(preset.biome);
  switch (kind) {
    case 'floor':
      return preset.floor || biome.terrains.base;
    case 'road':
      return preset.road || biome.terrains.road;
    case 'hazard':
      return preset.hazard || biome.terrains.hazard;
    case 'difficult':
      return biome.terrains.difficult;
    default:
      return biome.terrains.base;
  }
}

export function validatePresetMap(preset) {
  const rows = preset.map;
  if (!Array.isArray(rows) || rows.length !== GRID_SIZE) {
    throw new Error(`Scene preset "${preset.id}" must define ${GRID_SIZE} map rows`);
  }
  rows.forEach((row, z) => {
    if (typeof row !== 'string' || row.length !== GRID_SIZE) {
      throw new Error(
        `Scene preset "${preset.id}" row z=${z} must be ${GRID_SIZE} chars (got ${row?.length})`
      );
    }
    for (const ch of row) {
      if (!(ch in TERRAIN_GLYPHS) && !(ch in PROP_GLYPHS)) {
        throw new Error(`Scene preset "${preset.id}" row z=${z} has unknown glyph "${ch}"`);
      }
    }
  });
}

/**
 * Builds the 12x12 `grid[z][x]` for a preset. Legacy presets delegate to their original builder.
 */
export function buildPresetGrid(presetOrId) {
  const preset = typeof presetOrId === 'string' ? getScenePresetById(presetOrId) : presetOrId;
  if (!preset) return null;
  if (preset.legacyBuilder) return buildForestAmbushMap();

  validatePresetMap(preset);

  const floorTerrain = resolveTerrain(preset, 'floor');
  const grid = Array.from({ length: GRID_SIZE }, (_, z) =>
    Array.from({ length: GRID_SIZE }, (_, x) => {
      const ch = preset.map[z][x];
      const tg = TERRAIN_GLYPHS[ch];
      if (tg) {
        const terrain = tg.terrain || resolveTerrain(preset, tg.kind);
        return createCell(x, z, { terrain, elevation: tg.elevation ?? 0 });
      }
      const obstacle = PROP_GLYPHS[ch];
      return createCell(x, z, {
        terrain: floorTerrain,
        obstacle,
        elevation: FULL_COVER_PROPS.has(obstacle) ? 0.35 : 0.3,
      });
    })
  );

  for (const r of preset.raised || []) {
    for (let z = r.z0; z <= r.z1; z++) {
      for (let x = r.x0; x <= r.x1; x++) {
        const cell = grid[z][x];
        const terrain =
          !cell.obstacle &&
          (cell.terrain === floorTerrain ||
            cell.terrain === resolveTerrain(preset, 'road') ||
            cell.terrain === 'marble')
            ? 'dais'
            : cell.terrain;
        grid[z][x] = createCell(x, z, {
          terrain,
          obstacle: cell.obstacle,
          elevation: r.elevation,
        });
      }
    }
  }

  return grid;
}

/* ------------------------------------------------------------------ */
/* Theme application                                                   */
/* ------------------------------------------------------------------ */

/**
 * Returns a biome config whose `palette` / `lighting` are merged with a preset theme.
 * Always returns the original object when no overrides apply (referentially stable).
 */
const themedBiomeCache = new WeakMap();
export function applySceneTheme(biome, theme) {
  if (!biome || !theme || (!theme.palette && !theme.lighting)) return biome;
  let perTheme = themedBiomeCache.get(theme);
  if (!perTheme) {
    perTheme = new Map();
    themedBiomeCache.set(theme, perTheme);
  }
  let merged = perTheme.get(biome.id);
  if (!merged) {
    merged = {
      ...biome,
      palette: { ...biome.palette, ...(theme.palette || {}) },
      lighting: { ...biome.lighting, ...(theme.lighting || {}) },
    };
    perTheme.set(biome.id, merged);
  }
  return merged;
}

/** Default surface colors for the Phase 6C terrain types; presets override via `theme.surfaces`. */
export const DEFAULT_SURFACES = Object.freeze({
  plank: [112, 78, 48],
  stoneBridge: [112, 110, 106],
  dais: [92, 88, 96],
  marbleA: [170, 172, 182],
  marbleB: [34, 34, 42],
  web: [226, 230, 238],
  ritual: [168, 85, 247],
});

export function getSurfaceColors(theme) {
  return theme?.surfaces ? { ...DEFAULT_SURFACES, ...theme.surfaces } : DEFAULT_SURFACES;
}
