import {
  GRID_SIZE,
  getCell,
  getDistanceFeet,
  getLineOfSightAndCover,
} from './gridEngine.js';

/**
 * Friendly buff/support spell IDs whose target is self or an ally rather than an enemy.
 */
const FRIENDLY_BUFF_IDS = new Set([
  'bless',
  'shield-of-faith',
  'aid',
  'guidance',
  'light',
  'mage-hand',
  'minor-illusion',
  'prestidigitation',
  'thaumaturgy',
  'druidcraft',
  'detect-magic',
  'speak-with-animals',
  'shield',
  'mirror-image',
  'armor-of-agathys',
  'divine-favor',
  'misty-step',
]);

/**
 * Visual color theme per D&D 5e damage/magic type for 3D board VFX & AoE tile highlights.
 */
export function getSpellDamageTheme(damageType = '', spellType = '') {
  if (spellType === 'heal') {
    return {
      hex: '#34d399',
      glowHex: '#fde047',
      calloutRGB: [74, 222, 128],
    };
  }
  const lower = String(damageType || '').toLowerCase();
  if (lower.includes('fire')) {
    return {
      hex: '#f97316',
      glowHex: '#fde047',
      calloutRGB: [251, 146, 60],
    };
  }
  if (lower.includes('radiant')) {
    return {
      hex: '#facc15',
      glowHex: '#fef9c3',
      calloutRGB: [253, 224, 71],
    };
  }
  if (lower.includes('cold')) {
    return {
      hex: '#38bdf8',
      glowHex: '#e0f2fe',
      calloutRGB: [125, 211, 252],
    };
  }
  if (lower.includes('lightning') || lower.includes('thunder')) {
    return {
      hex: '#60a5fa',
      glowHex: '#dbeafe',
      calloutRGB: [147, 197, 253],
    };
  }
  if (lower.includes('necrotic') || lower.includes('poison') || lower.includes('acid')) {
    return {
      hex: '#a855f7',
      glowHex: '#e9d5ff',
      calloutRGB: [192, 132, 252],
    };
  }
  return {
    hex: '#c084fc',
    glowHex: '#f3e8ff',
    calloutRGB: [216, 180, 254],
  };
}

/**
 * Parses a spell from `src/data/spells.js` into spatial grid rules:
 * - `castingTime`: `'action' | 'bonus'`
 * - `targetTeam`: `'self' | 'ally' | 'enemy'`
 * - `rangeFeet`: cast range in feet (`0` for Self, `5` for Touch, `N` for `N ft`)
 * - `isAoE`: whether the spell highlights and affects a multi-tile area
 * - `aoeRadiusFeet`: radius around the AoE center tile (`5` = 3x3 / 15-ft cube, `10` = 20-ft cube/10-ft sphere, `20` = 20-ft sphere)
 * - `selfCenteredAoE`: true when the AoE emanates from the caster's own square
 */
export function parseSpellTacticalProfile(spell = {}) {
  const rawRange = String(spell.range || '60 ft').trim();
  const lowerRange = rawRange.toLowerCase();
  const spellId = String(spell.id || '').toLowerCase();
  const spellType = String(spell.type || 'attack').toLowerCase();
  const rawCastingTime = String(spell.castingTime || 'action').toLowerCase();
  const castingTime = rawCastingTime.includes('bonus') ? 'bonus' : 'action';

  const isSelfRange = lowerRange.startsWith('self');
  const isTouchRange = lowerRange.startsWith('touch');

  // Parse leading cast range in feet
  let rangeFeet = 60;
  if (isSelfRange) {
    rangeFeet = 0;
  } else if (isTouchRange) {
    rangeFeet = 5;
  } else {
    const leadMatch = /^(\d+)(?:-|\s*)ft/i.exec(rawRange);
    if (leadMatch) {
      rangeFeet = Math.max(5, parseInt(leadMatch[1], 10));
    }
  }

  // Parse AoE template size
  const isAoE = Boolean(spell.isAoE);
  let aoeRadiusFeet = 0;
  let selfCenteredAoE = false;

  if (isAoE) {
    const shapeMatch = /(\d+)-ft\s*(sphere|radius|cube|square|cone|cylinder|emanation|aura|line)/i.exec(
      rawRange
    );
    if (isSelfRange) {
      selfCenteredAoE = true;
      const emanationFt = shapeMatch ? parseInt(shapeMatch[1], 10) : 15;
      aoeRadiusFeet = Math.max(5, emanationFt);
    } else if (shapeMatch) {
      const dim = parseInt(shapeMatch[1], 10);
      const shape = shapeMatch[2].toLowerCase();
      if (shape === 'cube' || shape === 'square' || shape === 'cone') {
        // 15-ft cube/cone = 3x3 tiles (radius 5 ft around target tile); 20-ft cube = radius 10 ft; 30-ft cube = radius 15 ft
        aoeRadiusFeet = dim <= 15 ? 5 : Math.max(5, Math.floor(dim / 2));
      } else if (shape === 'line') {
        aoeRadiusFeet = 5;
      } else {
        // sphere / radius / cylinder (e.g. 20-ft sphere Fireball, 10-ft sphere Shatter, 5-ft cylinder Moonbeam)
        aoeRadiusFeet = Math.max(5, dim);
      }
    } else {
      // e.g. Mass Healing Word (60 ft party heal)
      aoeRadiusFeet = spellType === 'heal' ? rangeFeet : 10;
      if (spellType === 'heal') {
        selfCenteredAoE = true;
      }
    }
  }

  // Determine target team
  let targetTeam = 'enemy';
  if (spellType === 'heal') {
    targetTeam = isSelfRange && !isAoE ? 'self' : 'ally';
  } else if (spellType === 'buff' || spellType === 'utility') {
    if (spellId === 'hunters-mark' || spellId === 'hex') {
      targetTeam = 'enemy';
    } else if (isSelfRange && !isAoE) {
      targetTeam = 'self';
    } else if (FRIENDLY_BUFF_IDS.has(spellId)) {
      targetTeam = rangeFeet === 0 ? 'self' : 'ally';
    } else {
      targetTeam = rangeFeet === 0 ? 'self' : 'enemy';
    }
  }

  const theme = getSpellDamageTheme(spell.damageType, spellType);

  return {
    castingTime,
    level: Number(spell.level) || 0,
    rangeFeet,
    isAoE,
    aoeRadiusFeet,
    selfCenteredAoE,
    targetTeam,
    ignoresCover: spellId === 'sacred-flame' || spellType === 'autoHit',
    isMistyStep: spellId === 'misty-step',
    themeHex: theme.hex,
    glowHex: theme.glowHex,
    calloutRGB: theme.calloutRGB,
  };
}

/**
 * Checks whether `casterPos` has range and line of sight to cast `spell` at `targetTile`.
 */
export function canCastSpellAtTile(grid, casterPos, targetTile, spellOrProfile) {
  if (!casterPos || !targetTile) return false;
  const profile = spellOrProfile?.targetTeam
    ? spellOrProfile
    : parseSpellTacticalProfile(spellOrProfile);

  if (profile.targetTeam === 'self' || profile.selfCenteredAoE) {
    return true;
  }

  const cell = getCell(grid, targetTile.x, targetTile.z);
  if (!cell) return false;

  const dist = getDistanceFeet(casterPos, targetTile);
  if (dist > profile.rangeFeet) return false;

  if (dist === 0) return true;

  const los = getLineOfSightAndCover(grid, casterPos, targetTile);
  return los.hasLOS;
}

/**
 * Computes the list of affected `{ x, z }` grid squares when aiming or casting `spell` at `targetTile`.
 */
export function getAffectedSpellTiles(grid, casterPos, targetTile, spellOrProfile) {
  if (!casterPos) return [];
  const profile = spellOrProfile?.targetTeam
    ? spellOrProfile
    : parseSpellTacticalProfile(spellOrProfile);

  if (profile.targetTeam === 'self' && !profile.isAoE) {
    return [{ x: casterPos.x, z: casterPos.z }];
  }

  const origin = profile.selfCenteredAoE ? casterPos : targetTile;
  if (!origin) return [];

  if (!canCastSpellAtTile(grid, casterPos, origin, profile)) {
    return [];
  }

  if (!profile.isAoE) {
    return [{ x: origin.x, z: origin.z }];
  }

  const radiusFt = Math.max(5, profile.aoeRadiusFeet || 10);
  const affected = [];

  for (let z = 0; z < GRID_SIZE; z++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const cell = getCell(grid, x, z);
      if (!cell || cell.blocksMovement || !Number.isFinite(cell.movementCost)) continue;
      const dist = getDistanceFeet(origin, { x, z });
      if (dist > radiusFt) continue;

      // Directional offensive cones/cubes (e.g. Burning Hands / Thunderwave) exclude caster's own square
      if (
        profile.targetTeam === 'enemy' &&
        !profile.selfCenteredAoE &&
        x === casterPos.x &&
        z === casterPos.z &&
        (origin.x !== casterPos.x || origin.z !== casterPos.z)
      ) {
        continue;
      }

      if (dist > 0) {
        const blastLos = getLineOfSightAndCover(grid, origin, { x, z });
        if (!blastLos.hasLOS) continue;
      }
      affected.push({ x, z });
    }
  }

  return affected;
}
