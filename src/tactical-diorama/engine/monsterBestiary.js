/**
 * Phase 6B — 3D Monster Miniature Bestiary resolver.
 *
 * `resolveMonsterVisualSpec(unit)` deterministically maps ANY monster / tactical enemy unit
 * (by exact monster ID, creature `type` tag, then name keywords, then a clean fallback) onto
 * one of seven painted-miniature archetypes plus a sub-variant, palette, weapon prop,
 * scale, and a per-archetype `labelHeight` (world units above the pedestal) that keeps
 * HP bars and floating combat callouts clear of tall brutes and dragon wings.
 *
 * Pure data + string logic (no React / THREE imports) so it is trivially unit-testable.
 */

export const MONSTER_ARCHETYPES = Object.freeze([
  'goblin',
  'brute',
  'wolf',
  'undead',
  'spider',
  'humanoid_enemy',
  'dragon',
]);

/** Nameplate / callout clearance (world units above pedestal top) per archetype. */
export const ARCHETYPE_LABEL_HEIGHT = Object.freeze({
  goblin: 1.22,
  brute: 1.72,
  wolf: 1.08,
  undead: 1.38,
  spider: 1.0,
  humanoid_enemy: 1.46,
  dragon: 2.35,
});

/** Invisible hit-cylinder size (radius, height) so thin bones / legs / wings stay clickable. */
export const ARCHETYPE_HITBOX = Object.freeze({
  goblin: { radius: 0.42, height: 1.0 },
  brute: { radius: 0.46, height: 1.45 },
  wolf: { radius: 0.46, height: 0.85 },
  undead: { radius: 0.44, height: 1.2 },
  spider: { radius: 0.48, height: 0.8 },
  humanoid_enemy: { radius: 0.44, height: 1.25 },
  dragon: { radius: 0.5, height: 1.9 },
});

/** Base scale multiplier per archetype (brute 1.25x, dragon 1.4x per design brief). */
export const ARCHETYPE_SCALE = Object.freeze({
  goblin: 1,
  brute: 1.25,
  wolf: 1,
  undead: 1,
  spider: 1,
  humanoid_enemy: 1,
  dragon: 1.4,
});

/**
 * Exact monster-ID table: id -> [archetype, variant, weapon, paletteKey?, scaleMul?, extra?]
 * Every ID in `src/data/monsters.js` is listed here (and tested), so resolution of the
 * shipped bestiary never relies on keyword guessing.
 */
const EXACT = {
  'giant-rat': ['wolf', 'rat', 'bite', 'rat', 0.55],
  kobold: ['goblin', 'kobold', 'dagger', 'kobold', 0.92],
  bandit: ['humanoid_enemy', 'redbrand', 'shortsword', 'redbrand'],
  cultist: ['humanoid_enemy', 'cultist', 'staff', 'cultist'],
  guard: ['humanoid_enemy', 'redbrand', 'spear', 'guard'],
  stirge: ['spider', 'stirge', 'proboscis', 'stirge', 0.5],
  goblin: ['goblin', 'goblin', 'scimitar', 'goblin'],
  'goblin-boss': ['goblin', 'goblin_boss', 'scimitar', 'goblin_boss', 1.18],
  skeleton: ['undead', 'skeleton', 'blade', 'skeleton'],
  zombie: ['undead', 'zombie', 'claws', 'zombie'],
  ghoul: ['undead', 'ghoul', 'claws', 'ghoul'],
  ghast: ['undead', 'ghoul', 'claws', 'ghast', 1.1],
  wolf: ['wolf', 'wolf', 'bite', 'wolf'],
  'dire-wolf': ['wolf', 'dire_wolf', 'bite', 'dire_wolf', 1.3],
  warg: ['wolf', 'dire_wolf', 'bite', 'dire_wolf', 1.25],
  orc: ['brute', 'orc', 'greataxe', 'orc'],
  hobgoblin: ['brute', 'hobgoblin', 'longsword', 'hobgoblin', 0.95],
  klarg: ['brute', 'bugbear', 'morningstar', 'bugbear', 1.1],
  ogre: ['brute', 'ogre', 'greatclub', 'ogre', 1.12],
  troll: ['brute', 'troll', 'claws', 'troll', 1.12],
  'giant-spider': ['spider', 'giant_spider', 'fangs', 'giant_spider'],
  'phase-spider': ['spider', 'phase_spider', 'fangs', 'phase_spider'],
  basilisk: ['spider', 'basilisk', 'fangs', 'basilisk', 1.05],
  harpy: ['humanoid_enemy', 'harpy', 'club', 'harpy'],
  specter: ['undead', 'wraith', 'touch', 'specter'],
  wraith: ['undead', 'wraith', 'touch', 'wraith', 1.1],
  banshee: ['undead', 'wraith', 'touch', 'banshee', 1.05],
  ghost: ['undead', 'wraith', 'touch', 'ghost'],
  wight: ['undead', 'skeleton', 'blade', 'wight', 1.1],
  mummy: ['undead', 'zombie', 'claws', 'mummy', 1.05],
  'vampire-spawn': ['undead', 'ghoul', 'claws', 'vampire', 1.08],
  lich: ['undead', 'wraith', 'staff', 'lich', 1.15],
  beholder: ['undead', 'beholder', 'eyes', 'beholder', 1.3],
  nothic: ['undead', 'ghoul', 'claws', 'nothic'],
  'animated-armor': ['brute', 'armor', 'longsword', 'armor', 0.95],
  'helmed-horror': ['brute', 'armor', 'longsword', 'helmed', 1.0],
  'stone-golem': ['brute', 'golem', 'fists', 'golem', 1.25],
  gargoyle: ['brute', 'gargoyle', 'claws', 'gargoyle', 0.95],
  mimic: ['brute', 'mimic', 'pseudopod', 'mimic', 0.85],
  'gelatinous-cube': ['brute', 'cube', 'pseudopod', 'cube', 1.0],
  owlbear: ['wolf', 'owlbear', 'claws', 'owlbear', 1.35],
  'displacer-beast': ['wolf', 'displacer', 'tentacles', 'displacer', 1.2],
  'hell-hound': ['wolf', 'hellhound', 'bite', 'hellhound', 1.1],
  'cult-fanatic': ['humanoid_enemy', 'cultist', 'staff', 'fanatic'],
  'green-hag': ['humanoid_enemy', 'hag', 'staff', 'hag'],
  'black-spider': ['humanoid_enemy', 'drow', 'spider_staff', 'drow', 1.05],
  vespera: ['humanoid_enemy', 'redbrand', 'shortsword', 'vespera', 1.02],
  'mind-flayer': ['humanoid_enemy', 'mindflayer', 'staff', 'mindflayer', 1.08],
  'yuan-ti-malison': ['humanoid_enemy', 'yuanti', 'scimitar', 'yuanti'],
  'yuan-ti-abomination': ['humanoid_enemy', 'yuanti', 'scimitar', 'yuanti_abom', 1.25],
  venomfang: ['dragon', 'green', 'jaws', 'green_dragon'],
  voranthos: ['dragon', 'red', 'jaws', 'red_dragon', 1.12],
};

/** Aliases accepted in adventure data (mirrors `MONSTER_ALIASES` in data/monsters.js). */
const ID_ALIASES = {
  bugbear: 'klarg',
  doppelganger: 'black-spider',
  assassin: 'vespera',
  'young-green-dragon': 'venomfang',
  'young-red-dragon': 'voranthos',
  dragon: 'voranthos',
  'cave-spider': 'giant-spider',
  'wolf-pack': 'wolf',
  'goblin-archer': 'goblin',
  'redbrand-ruffian': 'bandit',
  ruffian: 'bandit',
  thug: 'bandit',
  mage: 'cultist',
  'evil-mage': 'cultist',
  drow: 'black-spider',
  nezznar: 'black-spider',
  wyrmling: 'venomfang',
  'dragon-wyrmling': 'venomfang',
  skeletal: 'skeleton',
  spectre: 'specter',
};

/** Creature `type` tag -> [archetype, variant, weapon, paletteKey]. */
const TYPE_TAGS = [
  ['dragon', ['dragon', 'green', 'jaws', 'green_dragon']],
  ['undead', ['undead', 'skeleton', 'blade', 'skeleton']],
  ['beast', ['wolf', 'wolf', 'bite', 'wolf']],
  ['giant', ['brute', 'ogre', 'greatclub', 'ogre']],
  ['construct', ['brute', 'armor', 'longsword', 'armor']],
  ['ooze', ['brute', 'cube', 'pseudopod', 'cube']],
  ['aberration', ['humanoid_enemy', 'mindflayer', 'staff', 'mindflayer']],
  ['goblinoid', ['goblin', 'goblin', 'scimitar', 'goblin']],
  ['fey', ['goblin', 'goblin', 'scimitar', 'goblin']],
  ['monstrosity', ['spider', 'giant_spider', 'fangs', 'giant_spider']],
  ['humanoid', ['humanoid_enemy', 'redbrand', 'shortsword', 'redbrand']],
];

/** Name-keyword rules (checked in order; first hit wins). */
const NAME_RULES = [
  [/dragon|wyrm|drake|venomfang|voranthos/, 'venomfang'],
  [/beholder|eye tyrant/, 'beholder'],
  [/lich|archlich/, 'lich'],
  [/vampire|carmilla/, 'vampire-spawn'],
  [/wraith|banshee|specter|spectre|ghost|phantom|shade|spirit/, 'wraith'],
  [/skelet|\bbones?\b|\bwights?\b/, 'skeleton'],
  [/zombie|mummy|revenant/, 'zombie'],
  [/ghoul|ghast|nothic/, 'ghoul'],
  [/spider|nezznar|drow/, 'giant-spider'],
  [/basilisk|stirge/, 'basilisk'],
  [/dire wolf|warg/, 'dire-wolf'],
  [/hell ?hound/, 'hell-hound'],
  [/wolf|hound|jackal|mastiff|\bdogs?\b/, 'wolf'],
  [/owlbear|\bbears?\b/, 'owlbear'],
  [/displacer/, 'displacer-beast'],
  [/\brats?\b|vermin/, 'giant-rat'],
  [/bugbear|klarg/, 'klarg'],
  [/hobgoblin/, 'hobgoblin'],
  [/goblin boss|yeemik/, 'goblin-boss'],
  [/goblin|kobold|gremlin/, 'goblin'],
  [/\bogres?\b|\bgiants?\b/, 'ogre'],
  [/troll/, 'troll'],
  [/\borcs?\b|\borcish\b/, 'orc'],
  [/golem/, 'stone-golem'],
  [/gargoyle/, 'gargoyle'],
  [/armor|helmed|guardian|sentinel/, 'animated-armor'],
  [/mimic/, 'mimic'],
  [/cube|ooze|jelly/, 'gelatinous-cube'],
  [/harpy/, 'harpy'],
  [/hag|witch/, 'green-hag'],
  [/flayer|illithid/, 'mind-flayer'],
  [/yuan|serpent|snake|naga/, 'yuan-ti-malison'],
  [/assassin|vespera|rogue|thief/, 'vespera'],
  [/cult|fanatic|acolyte|priest|mage|wizard|sorcer|warlock/, 'cultist'],
  [/redbrand|ruffian|bandit|brigand|thug|pirate/, 'bandit'],
  [/guard|soldier|knight|watch/, 'guard'],
];

/** Fallback when nothing matches: a generic dark-leather humanoid. */
const FALLBACK = ['humanoid_enemy', 'redbrand', 'shortsword', 'redbrand'];

/** Palette table keyed by paletteKey (body / accent / cloth / metal / eye / trim). */
const PALETTES = {
  goblin: { body: '#5c8f2e', accent: '#3c2d25', cloth: '#2d211c', metal: '#dce4ee', eye: '#fde047', trim: '#ca8a04' },
  goblin_boss: { body: '#4f7f26', accent: '#7f1d1d', cloth: '#3b1d1d', metal: '#e5e7eb', eye: '#f97316', trim: '#fbbf24' },
  kobold: { body: '#b4412c', accent: '#6b3a22', cloth: '#3d2a1c', metal: '#cbd5e1', eye: '#fde047', trim: '#d97706' },
  bugbear: { body: '#8b5a2b', accent: '#5a3a1e', cloth: '#4a2f1a', metal: '#94a3b8', eye: '#ef4444', trim: '#d97706' },
  hobgoblin: { body: '#a0522d', accent: '#9b1c1c', cloth: '#7f1d1d', metal: '#cbd5e1', eye: '#fde047', trim: '#fbbf24' },
  orc: { body: '#5f7a3a', accent: '#4a3322', cloth: '#3a2a1c', metal: '#9ca3af', eye: '#ef4444', trim: '#b45309' },
  ogre: { body: '#a3835a', accent: '#6b4a2a', cloth: '#4f3a24', metal: '#78716c', eye: '#fde68a', trim: '#92400e' },
  troll: { body: '#5d8a5a', accent: '#3f5e3d', cloth: '#3a3226', metal: '#78716c', eye: '#facc15', trim: '#65a30d' },
  armor: { body: '#94a3b8', accent: '#475569', cloth: '#334155', metal: '#cbd5e1', eye: '#7dd3fc', trim: '#38bdf8' },
  helmed: { body: '#64748b', accent: '#1e293b', cloth: '#1e293b', metal: '#94a3b8', eye: '#60a5fa', trim: '#38bdf8' },
  golem: { body: '#8d8a82', accent: '#5b5851', cloth: '#6b6860', metal: '#a8a29e', eye: '#38bdf8', trim: '#7dd3fc' },
  gargoyle: { body: '#6b7280', accent: '#374151', cloth: '#4b5563', metal: '#9ca3af', eye: '#f87171', trim: '#ef4444' },
  mimic: { body: '#7c4a21', accent: '#d4a017', cloth: '#5a3315', metal: '#d4a017', eye: '#fca5a5', trim: '#fbbf24' },
  cube: { body: '#86efac', accent: '#4ade80', cloth: '#22c55e', metal: '#bbf7d0', eye: '#f0fdf4', trim: '#86efac' },
  wolf: { body: '#6b7280', accent: '#374151', cloth: '#9ca3af', metal: '#e5e7eb', eye: '#f59e0b', trim: '#f59e0b' },
  dire_wolf: { body: '#3f4651', accent: '#1f2937', cloth: '#6b7280', metal: '#e5e7eb', eye: '#fbbf24', trim: '#f59e0b' },
  rat: { body: '#7a6a5a', accent: '#d6a5a0', cloth: '#5a4a3a', metal: '#e5e7eb', eye: '#ef4444', trim: '#d6a5a0' },
  owlbear: { body: '#7c5a3a', accent: '#d9c9a3', cloth: '#5a3f26', metal: '#f5f5dc', eye: '#fde047', trim: '#f59e0b' },
  displacer: { body: '#2f3b4a', accent: '#0f766e', cloth: '#1e293b', metal: '#e2e8f0', eye: '#2dd4bf', trim: '#14b8a6' },
  hellhound: { body: '#3b1210', accent: '#f97316', cloth: '#7f1d1d', metal: '#fed7aa', eye: '#fb923c', trim: '#ef4444' },
  skeleton: { body: '#efe8d4', accent: '#8a8478', cloth: '#6b5d45', metal: '#9a6b4b', eye: '#22d3ee', trim: '#a16207' },
  wight: { body: '#cfc9b5', accent: '#334155', cloth: '#1e293b', metal: '#64748b', eye: '#34d399', trim: '#475569' },
  zombie: { body: '#7b8a6a', accent: '#5d6a50', cloth: '#6b5d45', metal: '#78716c', eye: '#fde047', trim: '#78716c' },
  ghoul: { body: '#8a9484', accent: '#4b5548', cloth: '#4f4535', metal: '#d6d3d1', eye: '#facc15', trim: '#78716c' },
  ghast: { body: '#7d8a78', accent: '#3f4a3d', cloth: '#3a3328', metal: '#d6d3d1', eye: '#f97316', trim: '#78716c' },
  mummy: { body: '#d9c8a0', accent: '#b8a479', cloth: '#cdb98a', metal: '#a8a29e', eye: '#f87171', trim: '#a16207' },
  vampire: { body: '#d8d0cc', accent: '#7f1d1d', cloth: '#3b0a0a', metal: '#e5e7eb', eye: '#ef4444', trim: '#b91c1c' },
  nothic: { body: '#a6a08a', accent: '#6b6652', cloth: '#4f4a38', metal: '#d6d3d1', eye: '#facc15', trim: '#a16207' },
  specter: { body: '#7dd3c8', accent: '#312e81', cloth: '#1e1b4b', metal: '#99f6e4', eye: '#5eead4', trim: '#2dd4bf' },
  wraith: { body: '#4338ca', accent: '#1e1b4b', cloth: '#1e1b4b', metal: '#99f6e4', eye: '#2dd4bf', trim: '#14b8a6' },
  banshee: { body: '#a5b4fc', accent: '#4338ca', cloth: '#312e81', metal: '#e0e7ff', eye: '#67e8f9', trim: '#818cf8' },
  ghost: { body: '#cbd5e1', accent: '#64748b', cloth: '#94a3b8', metal: '#f1f5f9', eye: '#7dd3fc', trim: '#93c5fd' },
  lich: { body: '#d9d2bd', accent: '#4c1d95', cloth: '#2e1065', metal: '#a78bfa', eye: '#a3e635', trim: '#c4b5fd' },
  beholder: { body: '#7c3aed', accent: '#4c1d95', cloth: '#3b0764', metal: '#e9d5ff', eye: '#a3e635', trim: '#c084fc' },
  giant_spider: { body: '#2b2437', accent: '#7f1d1d', cloth: '#1c1626', metal: '#f1f5f9', eye: '#ef4444', trim: '#dc2626' },
  phase_spider: { body: '#312e81', accent: '#a855f7', cloth: '#1e1b4b', metal: '#f5f3ff', eye: '#e879f9', trim: '#a855f7' },
  basilisk: { body: '#6b7a3a', accent: '#3f4a1f', cloth: '#4a5428', metal: '#fef9c3', eye: '#fde047', trim: '#a3a33a' },
  stirge: { body: '#8b4a3a', accent: '#5a1f1f', cloth: '#6b3a2f', metal: '#fecaca', eye: '#ef4444', trim: '#b91c1c' },
  redbrand: { body: '#c68a63', accent: '#b91c1c', cloth: '#2f2420', metal: '#cbd5e1', eye: '#1f2937', trim: '#dc2626' },
  guard: { body: '#c9946e', accent: '#1d4ed8', cloth: '#374151', metal: '#cbd5e1', eye: '#1f2937', trim: '#9ca3af' },
  vespera: { body: '#b98a6a', accent: '#6d28d9', cloth: '#1c1917', metal: '#e2e8f0', eye: '#a78bfa', trim: '#7c3aed' },
  cultist: { body: '#b8926f', accent: '#5b21b6', cloth: '#1e1b2e', metal: '#c4b5fd', eye: '#e879f9', trim: '#8b5cf6' },
  fanatic: { body: '#b8926f', accent: '#b91c1c', cloth: '#2a1520', metal: '#fca5a5', eye: '#f87171', trim: '#dc2626' },
  hag: { body: '#6b8e4e', accent: '#3f2f22', cloth: '#2a2a1e', metal: '#a3e635', eye: '#fde047', trim: '#65a30d' },
  drow: { body: '#3b4256', accent: '#6d28d9', cloth: '#1e1b3a', metal: '#c4b5fd', eye: '#e879f9', trim: '#a855f7' },
  mindflayer: { body: '#9b7bb5', accent: '#4c1d95', cloth: '#2e1065', metal: '#e9d5ff', eye: '#f0abfc', trim: '#c084fc' },
  yuanti: { body: '#5a8f4a', accent: '#a16207', cloth: '#365314', metal: '#d4d4a8', eye: '#fde047', trim: '#ca8a04' },
  yuanti_abom: { body: '#4a7f3a', accent: '#a16207', cloth: '#2f4a14', metal: '#d4d4a8', eye: '#f97316', trim: '#eab308' },
  harpy: { body: '#c68a63', accent: '#7c2d12', cloth: '#92400e', metal: '#fde68a', eye: '#f59e0b', trim: '#d97706' },
  green_dragon: { body: '#2f9e6b', accent: '#14532d', cloth: '#a7f3d0', metal: '#fde68a', eye: '#bef264', trim: '#34d399' },
  red_dragon: { body: '#8f1d1d', accent: '#1f1b1b', cloth: '#f97316', metal: '#fbbf24', eye: '#fde047', trim: '#ef4444' },
};

/** Weapon prop actually mounted on the miniature for a resolved weapon key. */
const RANGED_ALT = {
  goblin: 'shortbow',
  hobgoblin: 'longbow',
  skeleton: 'shortbow',
  bandit: 'crossbow',
  redbrand: 'crossbow',
  kobold: 'sling',
  orc: 'javelin',
  klarg: 'javelin',
  ogre: 'javelin',
};

export const BOSS_MONSTER_IDS = Object.freeze([
  'goblin-boss',
  'klarg',
  'green-hag',
  'black-spider',
  'vespera',
  'venomfang',
  'voranthos',
  'banshee',
  'lich',
  'wraith',
  'vampire-spawn',
  'mind-flayer',
  'beholder',
  'yuan-ti-abomination',
  'stone-golem',
]);

function normalizeKey(raw) {
  return String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/[_\s]+/g, '-')
    .replace(/-#?\d+(-[a-z0-9]+)?$/i, '');
}

function lookupExactId(candidates) {
  for (const cand of candidates) {
    if (!cand) continue;
    const key = normalizeKey(cand);
    const aliased = ID_ALIASES[key] || key;
    if (EXACT[aliased]) return aliased;
    // instance ids look like "goblin-1731-ab12": walk back through dash prefixes
    const parts = aliased.split('-');
    for (let n = parts.length - 1; n >= 1; n -= 1) {
      const prefix = parts.slice(0, n).join('-');
      const a = ID_ALIASES[prefix] || prefix;
      if (EXACT[a]) return a;
    }
  }
  return null;
}

function lookupByType(typeStr) {
  const t = String(typeStr || '').toLowerCase();
  if (!t) return null;
  for (const [tag, spec] of TYPE_TAGS) {
    if (t.includes(tag)) return spec;
  }
  return null;
}

function lookupByName(text) {
  const t = String(text || '').toLowerCase();
  if (!t) return null;
  for (const [re, id] of NAME_RULES) {
    if (re.test(t)) return id;
  }
  return null;
}

function unitHasRangedLoadout(unit) {
  if (!unit) return false;
  if (unit.prefersRanged) return true;
  const list = Array.isArray(unit.weapons) && unit.weapons.length ? unit.weapons : unit.actions;
  if (!Array.isArray(list) || !list.length) return false;
  const first = list[0];
  return first?.type === 'ranged' || (typeof first?.range === 'number' && first.range > 10);
}

/**
 * Deterministically resolves a monster / unit to its painted-miniature visual spec.
 * Always returns a complete, valid spec (never throws, never returns null).
 */
export function resolveMonsterVisualSpec(unit = {}) {
  const u = unit || {};
  let exactId = lookupExactId([u.monsterId, u.id, u.instanceId]);
  let tuple = exactId ? EXACT[exactId] : null;

  if (!tuple) {
    const nameId = lookupByName(`${u.name || ''} ${u.monsterId || ''}`);
    if (nameId) {
      exactId = nameId;
      tuple = EXACT[nameId];
    }
  }
  if (!tuple) {
    const typeSpec = lookupByType(u.type);
    if (typeSpec) tuple = typeSpec;
  }
  if (!tuple) tuple = FALLBACK;

  const [archetype, variant, baseWeapon, paletteKey, scaleMul = 1] = tuple;
  const palette = { ...(PALETTES[paletteKey] || PALETTES.redbrand) };

  let weapon = baseWeapon;
  const ranged = unitHasRangedLoadout(u);
  if (ranged && exactId && RANGED_ALT[exactId]) weapon = RANGED_ALT[exactId];
  else if (ranged && !exactId && RANGED_ALT[variant]) weapon = RANGED_ALT[variant];

  const isBoss = Boolean(
    u.isBoss ||
      u.isBossMedallion ||
      u.boss ||
      (exactId && BOSS_MONSTER_IDS.includes(exactId))
  );

  const scale = ARCHETYPE_SCALE[archetype] * scaleMul;
  const floating =
    (archetype === 'undead' && (variant === 'wraith' || variant === 'beholder')) || false;
  // Labels must clear the scaled model; scale beyond the archetype baseline raises the plate a bit.
  const extraScale = Math.max(0, scaleMul - 1);
  const labelHeight =
    ARCHETYPE_LABEL_HEIGHT[archetype] * (1 + extraScale * 0.5) + (isBoss ? 0.12 : 0);

  return {
    monsterKey: exactId || null,
    archetype,
    variant,
    weapon,
    palette,
    paletteKey,
    scale,
    labelHeight,
    isBoss,
    floating,
    hitbox: { ...ARCHETYPE_HITBOX[archetype] },
  };
}

/** Convenience used by effects / HP bars when only a unit is known. */
export function getUnitLabelHeight(unit) {
  return resolveMonsterVisualSpec(unit).labelHeight;
}
