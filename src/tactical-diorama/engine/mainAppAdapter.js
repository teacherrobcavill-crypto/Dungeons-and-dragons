import {
  resolveAssetUrl,
  MONSTER_IMAGES,
  SCENE_IMAGES,
  getCharacterAvatar,
  getCompanionAvatar,
  getMonsterImage,
  getMonsterVisualProfile,
  getSceneImage,
  getVoiceTrack,
} from '../../data/assets.js';
import { getAdventureEpilogue } from '../../data/adventureEpilogues.js';
import { getClassById } from '../../data/classes.js';
import { getRaceById } from '../../data/races.js';
import {
  getSpellsForClass,
  getDefaultSpellsForClass,
  spells as ALL_SPELLS,
} from '../../data/spells.js';
import { normalizeCompanion } from '../../context/gameState.js';
import {
  resolveWeaponAttack,
  resolveSpellCast,
  resolveDeathSave,
  rollD20Test,
  rollDiceFormula,
  rollDie,
  getAbilityMod,
  getProficiencyBonus,
  CONDITIONS_INFO,
} from '../../services/dndEngine.js';
import {
  describePlayerWeaponAttack,
  describePlayerSpellCast,
  describeCompanionCombatAction,
  describeMonsterAttackTarget,
  describeMonsterSpellTarget,
  cleanProse,
  SPELL_CONDITION_EFFECTS,
} from '../../services/combatNarrative.js';
import { resolveBiomeId } from './biomeRegistry.js';
import { resolveMonsterVisualSpec } from './monsterBestiary.js';
import { getScenePreset, NODE_SCENE_PRESET_IDS } from './scenePresets.js';
import {
  parseSpellTacticalProfile,
  canCastSpellAtTile,
  getAffectedSpellTiles,
  getSpellDamageTheme,
} from './spellTemplates.js';

export {
  parseSpellTacticalProfile,
  canCastSpellAtTile,
  getAffectedSpellTiles,
  getSpellDamageTheme,
};

export const COOLDOWN_ROUNDS = 4;

/**
 * Node ID -> handcrafted diorama map preset registry.
 * Nodes not listed here automatically generate a deterministic seeded map via
 * `generateEncounterMap({ seed: nodeId, environment, terrainFeature })`.
 */
export const NODE_SCENE_PRESETS = NODE_SCENE_PRESET_IDS;

/**
 * Resolves any portrait or scene image path through `resolveAssetUrl()` / `import.meta.env.BASE_URL`
 * so assets load identically in local dev (`/`) and on GitHub Pages (`/Dungeons-and-dragons/`).
 */
export function resolveTacticalAssetUrl(rawPath) {
  return resolveAssetUrl(rawPath);
}

/**
 * Resolves a boss portrait URL if the monster matches `MONSTER_IMAGES` (or a named campaign boss);
 * returns `null` for standard monsters so they render as 3D miniatures on the tabletop.
 */
export function resolveBossMedallionPortrait(enemy = {}) {
  const idKey = String(enemy.monsterId || enemy.id || '')
    .toLowerCase()
    .trim();
  if (idKey && MONSTER_IMAGES[idKey]) {
    return resolveTacticalAssetUrl(MONSTER_IMAGES[idKey]);
  }
  const matched = getMonsterImage(enemy.monsterId || enemy.id, enemy.name || '');
  return matched ? resolveTacticalAssetUrl(matched) : null;
}

function isWeaponItem(item) {
  if (!item) return false;
  return (
    item.category === 'weapon' ||
    item.type === 'weapon' ||
    Boolean(item.weaponType) ||
    (Boolean(item.damageDice) && item.category !== 'consumable' && item.type !== 'consumable')
  );
}

function isRangedItem(item) {
  if (!item) return false;
  const props = item.properties || [];
  const wt = String(item.weaponType || '').toLowerCase();
  const name = String(item.name || '').toLowerCase();
  return (
    props.includes('ranged') ||
    wt.includes('ranged') ||
    name.includes('bow') ||
    name.includes('crossbow') ||
    name.includes('sling')
  );
}

function parseWeaponRangeFeet(item, fallbackRange) {
  if (typeof item?.range === 'number') return item.range;
  const desc = String(item?.description || '');
  const rangeMatch =
    /range\s+(\d+)(?:\/\d+)?\s*ft/i.exec(desc) || /\((\d+)\/\d+\s*ft\)/i.exec(desc);
  if (rangeMatch) {
    return Math.max(5, parseInt(rangeMatch[1], 10));
  }
  return fallbackRange;
}

function formatDamageFormula(damageDice = '1d8', bonus = 0) {
  const base = String(damageDice || '1d8').trim();
  if (!bonus) return base;
  if (/[+-]\s*\d+$/.test(base)) return base;
  return bonus > 0 ? `${base}+${bonus}` : `${base}${bonus}`;
}

/**
 * Normalizes a spell entry (either a full spell object or a spell ID string) and attaches `tactical`.
 */
function hydrateSpellEntry(rawSpell) {
  if (!rawSpell) return null;
  const spellObj =
    typeof rawSpell === 'string'
      ? ALL_SPELLS.find(
          (s) => s.id === rawSpell || s.name.toLowerCase() === rawSpell.toLowerCase()
        )
      : rawSpell.id && !rawSpell.type
        ? ALL_SPELLS.find((s) => s.id === rawSpell.id) || rawSpell
        : rawSpell;
  if (!spellObj || !spellObj.name) return null;
  return {
    ...spellObj,
    tactical: parseSpellTacticalProfile(spellObj),
  };
}

/**
 * Builds the deduplicated list of spells available to the player character (`character.spells` +
 * class spells when `classData.isSpellcaster`), enriched with spatial `tactical` metadata.
 */
export function buildHeroAvailableSpells(character = {}, classData = null) {
  const cls = classData || getClassById(character?.class || 'fighter');
  const charLevel = Math.max(1, Number(character?.level) || 1);
  const maxSpellLvl = charLevel >= 5 ? 3 : charLevel >= 3 ? 2 : 1;

  const rawExplicit = Array.isArray(character?.spells) ? character.spells : [];
  const classSpells = cls?.isSpellcaster
    ? [
        ...getDefaultSpellsForClass(character.class, charLevel),
        ...getSpellsForClass(character.class, maxSpellLvl),
      ]
    : [];

  // High Elf / Tiefling racial cantrips if applicable
  const raceId = String(character?.race || '').toLowerCase();
  const racialSpells = [];
  if (raceId === 'elf') {
    const fireBolt = ALL_SPELLS.find((s) => s.id === 'fire-bolt');
    if (fireBolt) racialSpells.push(fireBolt);
  } else if (raceId === 'tiefling') {
    const thaum = ALL_SPELLS.find((s) => s.id === 'thaumaturgy');
    if (thaum) racialSpells.push(thaum);
  }

  const seen = new Set();
  const list = [];
  for (const raw of [...rawExplicit, ...racialSpells, ...classSpells]) {
    const sp = hydrateSpellEntry(raw);
    if (!sp) continue;
    const key = sp.id || sp.name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    list.push(sp);
  }

  // Sort: cantrips first, then Lv1..3, combat spells before pure flavor cantrips
  return list.sort((a, b) => {
    const lvlDiff = (a.level || 0) - (b.level || 0);
    if (lvlDiff !== 0) return lvlDiff;
    const aUtility = a.type === 'utility' && !a.conditionApplied ? 1 : 0;
    const bUtility = b.type === 'utility' && !b.conditionApplied ? 1 : 0;
    return aUtility - bUtility;
  });
}

/**
 * Extracts healing potions & consumables (`quantity > 0`) from `state.inventory`.
 */
export function buildHeroConsumables(inventory = []) {
  if (!Array.isArray(inventory)) return [];
  return inventory
    .filter((item) => {
      if (!item || (item.quantity ?? 1) <= 0) return false;
      const lowerName = String(item.name || '').toLowerCase();
      return (
        Boolean(item.healDice) ||
        item.type === 'consumable' ||
        item.category === 'consumable' ||
        lowerName.includes('potion') ||
        lowerName.includes('elixir') ||
        lowerName.includes('draught') ||
        lowerName.includes('salve') ||
        lowerName.includes("healer's kit")
      );
    })
    .map((item) => ({
      ...item,
      quantity: item.quantity ?? 1,
      healDice:
        item.healDice ||
        (String(item.name || '').toLowerCase().includes('supreme')
          ? '10d4+20'
          : String(item.name || '').toLowerCase().includes('superior')
            ? '8d4+8'
            : String(item.name || '').toLowerCase().includes('greater')
              ? '4d4+4'
              : '2d4+2'),
    }));
}

/**
 * Extracts active class & racial features (`actionType !== 'passive'`) unlocked at `character.level`.
 */
export function buildHeroClassFeatures(character = {}, classData = null, raceData = null) {
  const cls = classData || getClassById(character?.class || 'fighter');
  const race = raceData || getRaceById(character?.race || 'human');
  const level = Math.max(1, Number(character?.level) || 1);

  const classFeats = (cls?.classFeatures || []).filter(
    (f) => (f.level || 1) <= level && f.actionType && f.actionType !== 'passive' && f.actionType !== 'reaction'
  );
  const racialFeats = (race?.racialAbilities || []).filter(
    (f) => f.actionType && f.actionType !== 'passive' && f.actionType !== 'reaction'
  );

  return [...classFeats, ...racialFeats].map((f) => {
    const featKey = String(f.id || f.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '_');
    const lowerName = String(f.name || '').toLowerCase();
    let targetMode = 'self';
    let rangeFeet = 0;
    if (lowerName.includes('flurry of blows') || lowerName.includes('stunning strike')) {
      targetMode = 'enemy';
      rangeFeet = 5;
    } else if (lowerName.includes('lay on hands')) {
      targetMode = 'ally';
      rangeFeet = 5;
    } else if (lowerName.includes('turn undead')) {
      targetMode = 'aoe_enemy';
      rangeFeet = 30;
    } else if (lowerName.includes('breath weapon')) {
      targetMode = 'aoe_enemy';
      rangeFeet = 15;
    }

    return {
      ...f,
      id: f.id || featKey,
      featKey,
      targetMode,
      rangeFeet,
    };
  });
}

function getAvailableSmiteSlotLevel(spellSlots = {}) {
  if ((spellSlots?.level1?.current ?? 0) > 0) return 1;
  if ((spellSlots?.level2?.current ?? 0) > 0) return 2;
  if ((spellSlots?.level3?.current ?? 0) > 0) return 3;
  return 0;
}

/**
 * Builds the Hero's melee and ranged tactical weapon descriptors from `equippedItems`,
 * `inventory`, and `derivedStats`, keeping `rawWeapon` intact for `resolveWeaponAttack`.
 */
export function buildHeroTacticalWeapons(
  character = {},
  equippedItems = [],
  inventory = [],
  derivedStats = null
) {
  const pb = derivedStats?.proficiencyBonus ?? getProficiencyBonus(character?.level || 1);
  const strMod = derivedStats?.mods?.strength ?? getAbilityMod(character?.stats?.strength || 10);
  const dexMod = derivedStats?.mods?.dexterity ?? getAbilityMod(character?.stats?.dexterity || 10);
  const cls = String(character?.class || 'fighter').toLowerCase();

  const allCandidateWeapons = [
    ...(equippedItems || []).filter(isWeaponItem),
    ...(inventory || []).filter(isWeaponItem),
  ];

  const foundMelee = allCandidateWeapons.find((w) => !isRangedItem(w));
  const foundRanged = allCandidateWeapons.find(
    (w) => isRangedItem(w) || (w.properties || []).includes('thrown')
  );

  const defaultMeleeByClass = {
    barbarian: { id: 'greataxe', name: 'Greataxe', damageDice: '1d12', damageType: 'Slashing', properties: ['heavy'] },
    rogue: { id: 'shortsword', name: 'Shortsword', damageDice: '1d6', damageType: 'Piercing', properties: ['finesse', 'light'] },
    bard: { id: 'rapier', name: 'Rapier', damageDice: '1d8', damageType: 'Piercing', properties: ['finesse'] },
    ranger: { id: 'shortsword', name: 'Shortsword', damageDice: '1d6', damageType: 'Piercing', properties: ['finesse'] },
    cleric: { id: 'mace', name: 'Mace', damageDice: '1d6', damageType: 'Bludgeoning', properties: [] },
    paladin: { id: 'warhammer', name: 'Warhammer', damageDice: '1d8', damageType: 'Bludgeoning', properties: ['versatile'] },
    wizard: { id: 'quarterstaff', name: 'Quarterstaff', damageDice: '1d6', damageType: 'Bludgeoning', properties: [] },
    sorcerer: { id: 'dagger', name: 'Dagger', damageDice: '1d4', damageType: 'Piercing', properties: ['finesse'] },
    warlock: { id: 'quarterstaff', name: 'Pact Blade', damageDice: '1d8', damageType: 'Slashing', properties: ['finesse'] },
    druid: { id: 'quarterstaff', name: 'Shillelagh Staff', damageDice: '1d8', damageType: 'Bludgeoning', properties: [] },
    monk: { id: 'quarterstaff', name: 'Martial Arts Strike', damageDice: '1d8', damageType: 'Bludgeoning', properties: ['finesse'] },
    fighter: { id: 'longsword', name: 'Longsword', damageDice: '1d8', damageType: 'Slashing', properties: ['versatile'] },
  };

  const defaultRangedByClass = {
    ranger: { id: 'longbow', name: 'Longbow', damageDice: '1d8', damageType: 'Piercing', properties: ['ranged'], range: 150 },
    fighter: { id: 'longbow', name: 'Longbow', damageDice: '1d8', damageType: 'Piercing', properties: ['ranged'], range: 120 },
    rogue: { id: 'shortbow', name: 'Shortbow', damageDice: '1d6', damageType: 'Piercing', properties: ['ranged'], range: 80 },
    bard: { id: 'shortbow', name: 'Shortbow', damageDice: '1d6', damageType: 'Piercing', properties: ['ranged'], range: 80 },
    barbarian: { id: 'handaxe-thrown', name: 'Thrown Handaxe', damageDice: '1d6', damageType: 'Slashing', properties: ['thrown'], range: 60 },
    paladin: { id: 'javelin', name: 'Javelin', damageDice: '1d6', damageType: 'Piercing', properties: ['thrown'], range: 60 },
    cleric: { id: 'light-crossbow', name: 'Sacred Bolt', damageDice: '1d8', damageType: 'Radiant', properties: ['ranged'], range: 80 },
    druid: { id: 'sling', name: 'Thorn Sling', damageDice: '1d6', damageType: 'Piercing', properties: ['ranged'], range: 60 },
    monk: { id: 'dart', name: 'Monastic Dart', damageDice: '1d6', damageType: 'Piercing', properties: ['finesse', 'ranged'], range: 60 },
    wizard: { id: 'fire-bolt', name: 'Fire Bolt', damageDice: '1d10', damageType: 'Fire', properties: ['ranged'], range: 120 },
    sorcerer: { id: 'chromatic-bolt', name: 'Sorcerous Bolt', damageDice: '1d10', damageType: 'Lightning', properties: ['ranged'], range: 120 },
    warlock: { id: 'eldritch-blast', name: 'Eldritch Blast', damageDice: '1d10', damageType: 'Force', properties: ['ranged'], range: 120 },
  };

  const rawMelee = foundMelee || defaultMeleeByClass[cls] || defaultMeleeByClass.fighter;
  const rawRanged = foundRanged || defaultRangedByClass[cls] || defaultRangedByClass.rogue;

  const normalizeForEngine = (item, forceMode) => {
    const isRanged = forceMode === 'ranged';
    const props = Array.from(
      new Set([...(item.properties || []), ...(isRanged ? ['ranged'] : [])])
    );
    const isFinesse = props.includes('finesse');
    const itemBonus = item.bonus ?? item.attackBonus ?? item.damageBonus ?? 0;
    const abilityMod = isRanged ? dexMod : isFinesse ? Math.max(strMod, dexMod) : strMod;
    const toHit = pb + abilityMod + itemBonus;
    const range = isRanged ? parseWeaponRangeFeet(item, item.range || 80) : 5;

    return {
      id: item.id || `${forceMode}_weapon`,
      name: item.name || (isRanged ? 'Ranged Attack' : 'Melee Attack'),
      type: forceMode,
      range,
      toHit,
      damage: formatDamageFormula(item.damageDice || '1d8', abilityMod + itemBonus),
      damageType: item.damageType || (isRanged ? 'Piercing' : 'Slashing'),
      rawWeapon: {
        ...item,
        bonus: itemBonus,
        properties: props,
        damageDice: item.damageDice || '1d8',
        damageType: item.damageType || (isRanged ? 'Piercing' : 'Slashing'),
      },
    };
  };

  return [normalizeForEngine(rawMelee, 'melee'), normalizeForEngine(rawRanged, 'ranged')];
}

/**
 * Builds synthesized stats & melee/ranged weapons for a Party Companion so companion attacks
 * also route cleanly through `resolveWeaponAttack` in `src/services/dndEngine.js`.
 */
export function buildCompanionCombatProfile(companion = {}, heroLevel = 1) {
  const cls = String(companion?.class || 'fighter').toLowerCase();
  const isDexFocused = ['rogue', 'ranger', 'monk', 'bard'].includes(cls);
  const isCaster = ['wizard', 'sorcerer', 'warlock', 'cleric', 'druid'].includes(cls);

  const syntheticStats = companion.stats || {
    strength: isDexFocused || isCaster ? 12 : 16,
    dexterity: isDexFocused ? 16 : isCaster ? 14 : 13,
    constitution: 14,
    intelligence: cls === 'wizard' ? 16 : 12,
    wisdom: ['cleric', 'druid', 'ranger'].includes(cls) ? 16 : 12,
    charisma: ['bard', 'paladin', 'sorcerer', 'warlock'].includes(cls) ? 16 : 12,
  };

  const syntheticChar = {
    name: companion.name || 'Companion',
    class: cls,
    race: String(companion.race || 'human').toLowerCase(),
    level: Math.max(1, Number(heroLevel) || 1),
    stats: syntheticStats,
    conditions: companion.conditions || [],
  };

  const weapons = buildHeroTacticalWeapons(syntheticChar, [], [], null);
  return { syntheticChar, weapons };
}

/**
 * Maps a monster's `actions` array from `src/data/monsters.js` / `combat.enemies`
 * into explicit melee/ranged tactical action descriptors with accurate reach/range.
 */
export function buildMonsterTacticalActions(enemy = {}) {
  const rawActions =
    Array.isArray(enemy?.actions) && enemy.actions.length > 0
      ? enemy.actions
      : [
          {
            name: 'Strike',
            toHit: 4,
            damageDice: '1d6+2',
            damageType: 'Slashing',
            description: 'Melee Weapon Attack',
          },
        ];

  return rawActions.map((act, idx) => {
    const text = `${act.name || ''} ${act.description || ''}`;
    const rangedRangeMatch =
      /\((\d+)\/\d+\s*ft\)/i.exec(text) ||
      /range\s+(\d+)(?:\/\d+)?\s*ft/i.exec(text) ||
      /(\d+)-foot\s+(?:cone|line|range)/i.exec(text);
    const reachMatch = /reach\s+(\d+)\s*ft/i.exec(text);
    const looksRanged =
      Boolean(rangedRangeMatch) ||
      /ranged|shortbow|longbow|crossbow|sling|javelin|bolt|ray|orb|blast|spit|web|breath|wail/i.test(
        text
      );

    const range = looksRanged
      ? Math.max(15, rangedRangeMatch ? parseInt(rangedRangeMatch[1], 10) : 60)
      : reachMatch
        ? Math.max(5, parseInt(reachMatch[1], 10))
        : 5;

    const damageFormula = formatDamageFormula(act.damageDice || '1d6', act.damageBonus || 0);

    return {
      id: `${enemy.instanceId || enemy.id || 'foe'}_act_${idx}`,
      name: act.name || 'Attack',
      type: looksRanged ? 'ranged' : 'melee',
      range,
      toHit: act.toHit ?? 4,
      damage: damageFormula,
      damageDice: damageFormula,
      damageType: act.damageType || 'Slashing',
      saveDc: act.saveDc || null,
      saveAbility: act.saveAbility || null,
      condition: act.condition || null,
      conditionDc: act.conditionDc || null,
      recharge: act.recharge || null,
      rawAction: act,
    };
  });
}

const ALLY_SPAWN_COORDS = [
  { x: 1, z: 6 },
  { x: 2, z: 5 },
  { x: 1, z: 4 },
  { x: 2, z: 7 },
];

const ENEMY_SPAWN_COORDS = [
  { x: 5, z: 4 },
  { x: 6, z: 7 },
  { x: 8, z: 3 },
  { x: 8, z: 6 },
  { x: 7, z: 5 },
  { x: 9, z: 5 },
  { x: 9, z: 7 },
  { x: 7, z: 8 },
];

/**
 * Builds the `<TacticalEncounter />` prop payload from the main app's `GameContext` state:
 * - Resolves Hero, Companion, Boss (`MONSTER_IMAGES`), and `sceneArtUrl` paths via `resolveAssetUrl()`
 * - Attaches full 5e action economy state (`spells`, `spellSlots`, `consumables`, `classFeatures`, `featureCooldowns`, `deathSaves`)
 */
export function buildTacticalEncounterFromGameState({
  state,
  currentNode,
  currentNodeId,
  derivedStats,
}) {
  const combat = state?.combat || {};
  const character = state?.character || {};
  const companions = state?.companions || [];
  const equippedItems = state?.equippedItems || [];
  const inventory = state?.inventory || [];

  const nodeId = currentNode?.id || currentNodeId || 'chamber_encounter';
  const rawEnvironment =
    currentNode?.environment || state?.adventure?.ambientTrack || 'forest';
  const scenePreset = getScenePreset(nodeId);
  const environment = scenePreset?.biome || resolveBiomeId(rawEnvironment);
  const preset = scenePreset?.id || null;
  const partySlots = scenePreset?.partySpawns || ALLY_SPAWN_COORDS;
  const enemySlots = scenePreset?.enemySpawns || ENEMY_SPAWN_COORDS;
  const bossSlot = scenePreset?.bossSpawn || null;
  const terrainFeature =
    combat?.terrainFeature || currentNode?.encounter?.terrainFeature || '';

  const rawSceneArt =
    SCENE_IMAGES[nodeId] ||
    currentNode?.image ||
    getSceneImage(nodeId, rawEnvironment);
  const sceneArtUrl = rawSceneArt ? resolveTacticalAssetUrl(rawSceneArt) : null;

  // Stable encounter ID per active combat session (never keyed off sliding rollingFeed)
  const sessionAnchor =
    combat?.encounterId ||
    combat?.id ||
    combat?.enemies?.[0]?.instanceId ||
    combat?.title ||
    'session';
  const encounterId = `${nodeId}::${sessionAnchor}`;
  const encounterKey = encounterId;

  const classData = getClassById(character.class || 'fighter');
  const raceData = getRaceById(character.race || 'human');

  const heroPortrait = getCharacterAvatar(character);
  const heroWeapons = buildHeroTacticalWeapons(
    character,
    equippedItems,
    inventory,
    derivedStats
  );
  const availableSpells = buildHeroAvailableSpells(character, classData);
  const consumables = buildHeroConsumables(inventory);
  const classFeatures = buildHeroClassFeatures(character, classData, raceData);
  const spellSlots = character.spellSlots || {
    level1: { current: 2, max: 2 },
    level2: { current: 0, max: 0 },
    level3: { current: 0, max: 0 },
  };
  const canDivineSmite =
    (String(character.class || '').toLowerCase() === 'paladin' &&
      (character.level || 1) >= 2) ||
    classFeatures.some((f) => f.id === 'divine-smite' || f.actionType === 'onHit');

  const units = [
    {
      id: 'player',
      name: character.name || 'Hero',
      class: character.class || 'fighter',
      race: character.race || 'human',
      level: character.level || 1,
      team: 'ally',
      isEnemy: false,
      hp: Math.max(0, character.hp ?? 10),
      maxHp: Math.max(1, character.maxHp ?? 10),
      ac: derivedStats?.ac ?? 14,
      speed: raceData?.speed || 30,
      portrait: heroPortrait ? resolveTacticalAssetUrl(heroPortrait) : null,
      weapons: heroWeapons,
      spells: availableSpells,
      classFeatures,
      canDivineSmite,
      conditions: character.conditions || [],
      position: partySlots[0],
    },
  ];

  companions.forEach((rawComp, idx) => {
    const comp = normalizeCompanion(rawComp, idx);
    if (!comp) return;
    const compPortrait = getCompanionAvatar(comp);
    const { syntheticChar, weapons } = buildCompanionCombatProfile(
      comp,
      character.level || 1
    );
    units.push({
      id: comp.id || `companion_${idx + 1}`,
      companionIndex: idx,
      name: comp.name || `Companion ${idx + 1}`,
      class: comp.class,
      race: comp.race,
      team: 'ally',
      isEnemy: false,
      hp: comp.isDead ? 0 : Math.max(0, comp.hp ?? comp.maxHp ?? 18),
      maxHp: Math.max(1, comp.maxHp ?? 18),
      ac: comp.ac ?? 15,
      speed: 30,
      portrait: compPortrait ? resolveTacticalAssetUrl(compPortrait) : null,
      syntheticCharacter: syntheticChar,
      weapons,
      conditions: comp.conditions || [],
      position: partySlots[(idx + 1) % partySlots.length],
    });
  });

  const enemies = Array.isArray(combat?.enemies) ? combat.enemies : [];
  enemies.forEach((enemy, idx) => {
    const mappedActions = buildMonsterTacticalActions(enemy);
    const bestiarySpec = resolveMonsterVisualSpec({
      ...enemy,
      monsterId: enemy.monsterId || enemy.id,
    });
    const isBossUnit =
      Boolean(enemy.isBoss) ||
      bestiarySpec.isBoss ||
      (combat?.difficulty === 'Boss' && idx === 0);
    const bossPortrait = isBossUnit ? resolveBossMedallionPortrait(enemy) : null;
    const hasRanged = mappedActions.some((a) => a.type === 'ranged');
    const prefersRanged =
      hasRanged && (idx >= 2 || mappedActions[0]?.type === 'ranged');

    units.push({
      id: enemy.instanceId || enemy.id || `enemy_${idx + 1}`,
      instanceId: enemy.instanceId || enemy.id || `enemy_${idx + 1}`,
      monsterId: enemy.monsterId || enemy.id || 'goblin',
      name: enemy.name || `Enemy #${idx + 1}`,
      type: enemy.type || 'Humanoid',
      team: 'enemy',
      isEnemy: true,
      hp: Math.max(0, enemy.hp ?? 10),
      maxHp: Math.max(1, enemy.maxHp ?? enemy.hp ?? 10),
      ac: enemy.ac ?? 13,
      speed: enemy.speed || 30,
      isBoss: isBossUnit,
      isBossMedallion: Boolean(bossPortrait),
      portrait: bossPortrait,
      monsterArchetype: bestiarySpec.archetype,
      labelHeight: bestiarySpec.labelHeight,
      visualProfile: getMonsterVisualProfile(enemy),
      prefersRanged,
      weapons: mappedActions,
      actions: mappedActions,
      conditions: enemy.conditions || [],
      position:
        bossSlot && idx === 0
          ? bossSlot
          : enemySlots[(bossSlot ? idx - 1 : idx) % enemySlots.length],
    });
  });

  return {
    id: nodeId,
    encounterId,
    encounterKey,
    nodeId,
    combatRound: combat?.round || 1,
    actionUsed: Boolean(combat?.actionUsed),
    bonusActionUsed: Boolean(combat?.bonusActionUsed),
    title:
      combat?.title ||
      currentNode?.encounter?.title ||
      currentNode?.title ||
      'Tactical Encounter',
    environment,
    rawEnvironment,
    terrainFeature,
    preset,
    sceneTheme: scenePreset?.theme || null,
    sceneLabel: scenePreset?.label || null,
    sceneArtUrl,
    difficulty:
      combat?.difficulty || currentNode?.encounter?.difficulty || 'Moderate',
    xpReward: combat?.xpReward || currentNode?.encounter?.xpReward || 150,
    enableDeathSaves: true,
    spellSlots,
    availableSpells,
    consumables,
    classFeatures,
    canDivineSmite,
    featureCooldowns: combat?.featureCooldowns || {},
    deathSaves: character.deathSaves || { successes: 0, failures: 0 },
    conditions: character.conditions || [],
    spellSaveDc: derivedStats?.spellSaveDc ?? null,
    spellAttackBonus: derivedStats?.spellAttackBonus ?? null,
    units,
  };
}

/**
 * Single-Source-of-Truth Attack Resolver wired to `src/services/dndEngine.js`:
 * - Uses `resolveWeaponAttack` for Hero & Companions (including Paladin `Divine Smite` slot deduction)
 * - Uses monster `actions` + `rollD20Test` / `rollDiceFormula` for Enemies
 * - Applies `+2 AC` Half Cover bonus & `dodging` Disadvantage
 * - Handles coup-de-grâce Death Save failures if an unconscious Hero is struck
 */
export function resolveTacticalAttackWithEngine({
  attacker,
  defender,
  weapon,
  cover = 'none',
  useDivineSmite = false,
  liveMirror,
  derivedStats,
  callbacks = {},
}) {
  const {
    updateHp,
    setCompanions,
    updateCombat,
    consumeSpellSlot,
    addCondition,
    removeCondition,
    setDeathSaves,
    addChatMessage,
    soundService,
  } = callbacks;

  const coverAcBonus = cover === 'half' ? 2 : cover === 'full' ? 5 : 0;
  const coverTag = cover === 'half' ? ' (+2 Cover)' : '';

  // ================= 1. ALLY (HERO OR COMPANION) ATTACKING AN ENEMY =================
  if (!attacker?.isEnemy) {
    const isHero = attacker.id === 'player';
    const liveCharacter = liveMirror.character || {};
    const liveEnemies = liveMirror.enemies || [];
    const liveCompanions = liveMirror.companions || [];

    const targetEnemy =
      liveEnemies.find(
        (e) => e.instanceId === defender.id || e.id === defender.id
      ) || {
        instanceId: defender.id,
        name: defender.name || 'Enemy',
        ac: defender.ac ?? 13,
        hp: defender.hp ?? 7,
        maxHp: defender.maxHp ?? 7,
        type: defender.type || 'Humanoid',
        conditions: defender.conditions || [],
        resistances: [],
        immunities: [],
      };

    const baseAc = targetEnemy.ac ?? defender.ac ?? 13;
    const effectiveAc = baseAc + coverAcBonus;
    const livingCompanionsCount = liveCompanions.filter(
      (c) => !c.isDead && (c.hp !== undefined ? c.hp : c.maxHp || 18) > 0
    ).length;

    const attackerCharSheet = isHero
      ? liveCharacter
      : attacker.syntheticCharacter ||
        buildCompanionCombatProfile(attacker, liveCharacter.level || 1).syntheticChar;

    const engineWeapon = weapon?.rawWeapon || {
      name: weapon?.name || 'Weapon',
      damageDice: String(weapon?.damage || '1d8').replace(/[+-]\d+$/, ''),
      damageType: weapon?.damageType || 'Slashing',
      bonus: 0,
      properties: weapon?.type === 'ranged' ? ['ranged'] : [],
    };

    const isMeleeStrike = !engineWeapon.properties?.includes('ranged');
    const smiteSlotLvl =
      isHero && useDivineSmite && isMeleeStrike
        ? getAvailableSmiteSlotLevel(liveMirror.spellSlots || liveCharacter.spellSlots)
        : 0;

    const engineResult = resolveWeaponAttack({
      character: attackerCharSheet,
      weapon: engineWeapon,
      targetEnemy: { ...targetEnemy, ac: effectiveAc },
      rollMode: 'normal',
      useDivineSmite: smiteSlotLvl > 0,
      companionCount: livingCompanionsCount,
    });

    // Deduct Divine Smite spell slot only when the melee attack actually connects
    let smiteConsumedSlot = 0;
    if (smiteSlotLvl > 0 && engineResult.hit) {
      smiteConsumedSlot = smiteSlotLvl;
      consumeSpellSlot?.(smiteSlotLvl);
      const slotKey = `level${smiteSlotLvl}`;
      if (liveMirror.spellSlots?.[slotKey]) {
        liveMirror.spellSlots = {
          ...liveMirror.spellSlots,
          [slotKey]: {
            ...liveMirror.spellSlots[slotKey],
            current: Math.max(0, (liveMirror.spellSlots[slotKey].current ?? 1) - 1),
          },
        };
      }
    }

    // Consume 1-use attack buffs (Hidden / Bardic Inspiration) after attacking
    if (isHero && (liveCharacter.conditions || []).includes('hidden')) {
      removeCondition?.('hidden');
      liveMirror.character = {
        ...liveCharacter,
        conditions: (liveCharacter.conditions || []).filter((c) => c !== 'hidden'),
      };
    }

    const dmg = engineResult.hit ? engineResult.totalDamage : 0;
    const nextEnemyHp = Math.max(0, (targetEnemy.hp ?? defender.hp ?? 0) - dmg);
    const isFatal = engineResult.hit && nextEnemyHp <= 0;

    const nextEnemies = liveEnemies.map((e) =>
      e.instanceId === targetEnemy.instanceId || e.id === defender.id
        ? { ...e, hp: nextEnemyHp }
        : e
    );
    liveMirror.enemies = nextEnemies;

    const smiteTag = smiteConsumedSlot > 0 ? ' + Divine Smite!' : '';
    const rollLine = `d20(${engineResult.attackRoll.natural}) + ${engineResult.attackRoll.totalMod} = ${engineResult.attackRoll.total} vs AC ${effectiveAc}${coverTag}`;
    const conciseSummary = engineResult.hit
      ? `⚔️ ${attacker.name} hits ${targetEnemy.name} with ${engineResult.weaponName}${smiteTag}${
          engineResult.attackRoll.isCrit ? ' (CRIT!)' : ''
        } [${rollLine}] → ${dmg} dmg (${nextEnemyHp}/${targetEnemy.maxHp ?? defender.maxHp} HP)`
      : `⚔️ ${attacker.name} misses ${targetEnemy.name} with ${engineResult.weaponName} [${rollLine}]`;

    const narrative = isHero
      ? describePlayerWeaponAttack({
          heroName: liveCharacter.name || 'You',
          weaponName: engineResult.weaponName,
          targetName: targetEnemy.name,
          hit: engineResult.hit,
          isCrit: engineResult.attackRoll.isCrit,
          damage: dmg,
          damageType: smiteConsumedSlot > 0 ? 'radiant' : engineWeapon.damageType || 'slashing',
          isFatal,
          remainingHp: nextEnemyHp,
          breakdown: engineResult.damageBreakdown,
        })
      : describeCompanionCombatAction({
          companionName: attacker.name,
          companionClass: attacker.class || 'Fighter',
          actionName: engineResult.weaponName,
          targetName: targetEnemy.name,
          hit: engineResult.hit,
          damage: dmg,
          isFatal,
          remainingHp: nextEnemyHp,
          companionBark: engineResult.hit
            ? `${attacker.name} strikes ${targetEnemy.name} for ${dmg} damage!`
            : `${targetEnemy.name} deflects ${attacker.name}'s attack!`,
        });

    const feedEntry = {
      id: `tac-atk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: isFatal
        ? 'fatal_blow'
        : engineResult.hit
          ? isHero
            ? 'hero_attack'
            : 'companion_attack'
          : 'miss',
      title: narrative.title,
      text: narrative.prose,
      rollText: `${engineResult.attackRoll.total} vs AC ${effectiveAc}${coverTag}${
        dmg > 0 ? ` · -${dmg} HP` : ''
      }`,
      attackerName: attacker.name,
      targetName: targetEnemy.name,
      damage: dmg,
      timestamp: Date.now(),
    };

    if (isHero) {
      liveMirror.actionUsed = true;
    }
    liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
    liveMirror.combatLog = [...(liveMirror.combatLog || []), conciseSummary].slice(-40);

    updateCombat?.({
      enemies: nextEnemies,
      actionUsed: Boolean(liveMirror.actionUsed),
      rollingFeed: liveMirror.rollingFeed,
      combatLog: liveMirror.combatLog,
    });

    addChatMessage?.({
      type: 'combat',
      subtype: feedEntry.type,
      title: narrative.title,
      text: narrative.prose,
      rollText: feedEntry.rollText,
      attackerName: attacker.name,
      targetName: targetEnemy.name,
      damage: dmg,
      isNew: true,
      timestamp: new Date().toISOString(),
    });

    if (isFatal || smiteConsumedSlot > 0) {
      soundService?.play?.('critical');
    } else if (engineResult.hit) {
      soundService?.play?.('swordHit');
    } else {
      soundService?.play?.('click');
    }

    return {
      d20: engineResult.attackRoll.natural,
      toHitBonus: engineResult.attackRoll.totalMod,
      totalAttack: engineResult.attackRoll.total,
      baseAc,
      cover,
      coverAcBonus,
      targetAc: effectiveAc,
      hit: engineResult.hit,
      isCrit: engineResult.attackRoll.isCrit,
      isCritMiss: engineResult.attackRoll.isFumble,
      damage: dmg,
      smiteConsumedSlot,
      spellSlots: liveMirror.spellSlots,
      weaponName: engineResult.weaponName,
      rollBreakdown: `${rollLine} -> ${engineResult.hit ? `${dmg} dmg` : 'MISS'}`,
      summary: conciseSummary,
    };
  }

  // ================= 2. ENEMY ATTACKING AN ALLY (HERO OR COMPANION) =================
  const liveCharacter = liveMirror.character || {};
  const liveEnemies = liveMirror.enemies || [];
  const liveCompanions = liveMirror.companions || [];

  const sourceMonster =
    liveEnemies.find(
      (e) => e.instanceId === attacker.id || e.id === attacker.id
    ) || attacker;
  const chosenAction = weapon?.rawAction || weapon || {
    name: 'Strike',
    toHit: 4,
    damageDice: '1d6+2',
    damageType: 'Slashing',
  };

  const isTargetPlayer = defender.id === 'player';
  const targetCompanionIdx = !isTargetPlayer
    ? liveCompanions.findIndex((c, idx) => {
        const norm = normalizeCompanion(c, idx);
        return (
          norm?.id === defender.id ||
          c?.id === defender.id ||
          idx === defender.companionIndex
        );
      })
    : -1;
  const targetCompanion =
    targetCompanionIdx >= 0
      ? normalizeCompanion(liveCompanions[targetCompanionIdx], targetCompanionIdx)
      : null;

  const playerConditions = liveCharacter.conditions || [];
  const shieldAcBonus =
    isTargetPlayer && playerConditions.includes('shielded') && !(derivedStats?.ac >= 19)
      ? 0
      : 0;
  const baseAc = isTargetPlayer
    ? (derivedStats?.ac ?? defender.ac ?? 14) + shieldAcBonus
    : targetCompanion?.ac ?? defender.ac ?? 14;
  const targetAc = baseAc + coverAcBonus;
  const currentTargetHp = isTargetPlayer
    ? liveMirror.playerHp ?? liveCharacter.hp ?? 10
    : targetCompanion?.hp ?? defender.hp ?? 14;

  const monsterConditions = sourceMonster.conditions || [];
  const hasDisadvantage =
    monsterConditions.includes('poisoned') ||
    monsterConditions.includes('frightened') ||
    monsterConditions.includes('restrained') ||
    (isTargetPlayer && playerConditions.includes('dodging'));

  const damageFormula = formatDamageFormula(
    chosenAction.damageDice || weapon?.damage || '1d6',
    chosenAction.damageBonus || 0
  );
  const damageType = chosenAction.damageType || weapon?.damageType || 'Slashing';

  let hit = false;
  let isCrit = false;
  let isCritMiss = false;
  let d20 = 10;
  const toHitBonus = chosenAction.toHit ?? weapon?.toHit ?? 4;
  let totalAttack = d20 + toHitBonus;
  let dmg = 0;
  let conditionInflicted = null;
  let rollLine = '';
  let narrativeResult = null;

  if (chosenAction.saveDc) {
    const saveKey = String(chosenAction.saveAbility || 'dex')
      .slice(0, 3)
      .toLowerCase();
    const abilityMap = {
      str: 'strength',
      dex: 'dexterity',
      con: 'constitution',
      int: 'intelligence',
      wis: 'wisdom',
      cha: 'charisma',
    };
    const fullAbility = abilityMap[saveKey] || 'dexterity';
    const baseSaveMod = isTargetPlayer
      ? getAbilityMod(liveCharacter.stats?.[fullAbility] || 10)
      : 2;
    const dexDodgeAdv =
      isTargetPlayer && saveKey === 'dex' && playerConditions.includes('dodging');
    const dexCoverBonus = saveKey === 'dex' ? coverAcBonus : 0;
    const saveTest = rollD20Test({
      modifier: baseSaveMod + dexCoverBonus,
      mode: dexDodgeAdv ? 'advantage' : 'normal',
    });
    d20 = saveTest.natural;
    const saveTotal = saveTest.total;
    const saved = saveTotal >= chosenAction.saveDc;

    const rawRoll = rollDiceFormula(damageFormula);
    dmg = saved ? Math.floor(rawRoll.total / 2) : rawRoll.total;
    if (
      isTargetPlayer &&
      playerConditions.includes('raging') &&
      ['bludgeoning', 'piercing', 'slashing'].includes(damageType.toLowerCase())
    ) {
      dmg = Math.floor(dmg / 2);
    }
    hit = !saved || dmg > 0;
    totalAttack = saveTotal;
    if (!saved && chosenAction.condition) {
      conditionInflicted = String(chosenAction.condition).toLowerCase();
    }
    rollLine = `${saveKey.toUpperCase()} Save ${saveTotal} vs DC ${chosenAction.saveDc}${
      dexCoverBonus ? ' (+2 Cover)' : ''
    }`;
    narrativeResult = describeMonsterSpellTarget({
      monsterName: attacker.name,
      actionName: chosenAction.name || weapon?.name || 'Power',
      spellName: chosenAction.name || weapon?.name || 'Power',
      targetName: defender.name,
      isPlayer: isTargetPlayer,
      damage: dmg,
      damageType,
      conditionInflicted,
      saved,
      saveAbility: saveKey.toUpperCase(),
      saveDc: chosenAction.saveDc,
      saveRoll: saveTotal,
      remainingHp: Math.max(0, currentTargetHp - dmg),
    });
  } else {
    const attackRoll = rollD20Test({
      modifier: toHitBonus,
      mode: hasDisadvantage ? 'disadvantage' : 'normal',
    });
    d20 = attackRoll.natural;
    totalAttack = attackRoll.total;
    isCrit = attackRoll.isCrit;
    isCritMiss = attackRoll.isFumble;
    hit = isCrit || (!isCritMiss && totalAttack >= targetAc);

    if (hit) {
      const dmgRoll = rollDiceFormula(damageFormula, isCrit);
      dmg = dmgRoll.total;
      if (
        isTargetPlayer &&
        playerConditions.includes('raging') &&
        ['bludgeoning', 'piercing', 'slashing'].includes(damageType.toLowerCase())
      ) {
        dmg = Math.max(1, Math.floor(dmg / 2));
      }
      if (chosenAction.condition && rollDie(20) < (chosenAction.conditionDc || 12)) {
        conditionInflicted = String(chosenAction.condition).toLowerCase();
      }
    }

    rollLine = `d20(${d20}) + ${toHitBonus} = ${totalAttack} vs AC ${targetAc}${coverTag}${
      hasDisadvantage ? ' (Disadv)' : ''
    }`;
    narrativeResult = describeMonsterAttackTarget({
      monsterName: attacker.name,
      actionName: chosenAction.name || weapon?.name || 'Attack',
      targetName: defender.name,
      isPlayer: isTargetPlayer,
      hit,
      isCrit,
      damage: dmg,
      damageType,
      conditionInflicted,
      remainingHp: Math.max(0, currentTargetHp - dmg),
    });
  }

  // Apply real HP delta & Death Save rules to Player or Companion in GameContext
  let appliedDamage = dmg;
  let updatedDeathSaves = liveMirror.deathSaves || liveCharacter.deathSaves || null;
  if (isTargetPlayer) {
    if (dmg > 0) {
      const wasAlreadyUnconscious = currentTargetHp <= 0;
      if (
        currentTargetHp - dmg <= 0 &&
        liveCharacter.race === 'half-orc' &&
        currentTargetHp > 1
      ) {
        appliedDamage = currentTargetHp - 1;
      }
      liveMirror.playerHp = Math.max(0, currentTargetHp - appliedDamage);
      updateHp?.(-appliedDamage);

      if (wasAlreadyUnconscious) {
        const failAdded = isCrit ? 2 : 1;
        const prevSaves = liveMirror.deathSaves ||
          liveCharacter.deathSaves || { successes: 0, failures: 0 };
        updatedDeathSaves = {
          successes: prevSaves.successes || 0,
          failures: Math.min(3, (prevSaves.failures || 0) + failAdded),
        };
        liveMirror.deathSaves = updatedDeathSaves;
        setDeathSaves?.(updatedDeathSaves);
      } else if (liveMirror.playerHp <= 0) {
        addCondition?.('unconscious');
      }
    }
    if (conditionInflicted) {
      addCondition?.(conditionInflicted);
    }
  } else if (targetCompanionIdx >= 0 && dmg > 0) {
    const updatedComps = liveCompanions.map((c, idx) => {
      if (idx !== targetCompanionIdx) return c;
      const norm = normalizeCompanion(c, idx);
      const nextHp = Math.max(0, norm.hp - appliedDamage);
      return {
        ...norm,
        hp: nextHp,
        isDead: nextHp <= 0,
      };
    });
    liveMirror.companions = updatedComps;
    setCompanions?.(updatedComps);
  }

  const nextTargetHp = Math.max(0, currentTargetHp - appliedDamage);
  const conciseSummary = hit
    ? `👹 ${attacker.name} hits ${defender.name} with ${chosenAction.name || 'Attack'}${
        isCrit ? ' (CRIT!)' : ''
      } [${rollLine}] → ${appliedDamage} dmg (${nextTargetHp} HP left)`
    : `👹 ${attacker.name} misses ${defender.name} with ${chosenAction.name || 'Attack'} [${rollLine}]`;

  const feedEntry = {
    id: `tac-mon-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type: chosenAction.saveDc ? 'monster_spell' : appliedDamage > 0 ? 'monster_hit' : 'miss',
    title: narrativeResult.title,
    text: narrativeResult.prose,
    spellName: chosenAction.saveDc ? chosenAction.name : null,
    effect: conditionInflicted ? SPELL_CONDITION_EFFECTS[conditionInflicted] : null,
    attackerName: attacker.name,
    targetName: defender.name,
    damage: appliedDamage,
    rollText: `${rollLine}${appliedDamage > 0 ? ` · -${appliedDamage} HP` : ''}`,
    timestamp: Date.now(),
  };

  liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
  liveMirror.combatLog = [...(liveMirror.combatLog || []), conciseSummary].slice(-40);

  updateCombat?.({
    rollingFeed: liveMirror.rollingFeed,
    combatLog: liveMirror.combatLog,
  });

  addChatMessage?.({
    type: 'combat',
    subtype: feedEntry.type,
    title: narrativeResult.title,
    text: narrativeResult.prose,
    spellName: feedEntry.spellName,
    effect: feedEntry.effect,
    attackerName: attacker.name,
    targetName: defender.name,
    damage: appliedDamage,
    rollText: feedEntry.rollText,
    isNew: true,
    timestamp: new Date().toISOString(),
  });

  if (appliedDamage > 0) {
    soundService?.play?.('swordHit');
  }

  return {
    d20,
    toHitBonus,
    totalAttack,
    baseAc,
    cover,
    coverAcBonus,
    targetAc,
    hit,
    isCrit,
    isCritMiss,
    damage: appliedDamage,
    deathSaves: updatedDeathSaves,
    weaponName: chosenAction.name || weapon?.name || 'Attack',
    rollBreakdown: `${rollLine} -> ${hit ? `${appliedDamage} dmg` : 'MISS'}`,
    summary: conciseSummary,
  };
}

/**
 * Resolves a D&D 5e Spell Cast on the 12x12 Tactical Grid using `resolveSpellCast` (`dndEngine.js`)
 * as the single-source-of-truth:
 * - Deducts used spell slot (`level1`..`level3`) via `consumeSpellSlot`
 * - Supports single-target attack/save, self/ally heals & buffs, and multi-tile AoE blasts
 */
export function resolveTacticalSpellWithEngine({
  caster,
  spell,
  targetTile,
  aoeTiles = [],
  affectedUnits = [],
  coverByUnitId = {},
  liveMirror,
  classData = null,
  callbacks = {},
}) {
  const {
    updateHp,
    setCompanions,
    updateCombat,
    consumeSpellSlot,
    addCondition,
    removeCondition,
    setDeathSaves,
    addChatMessage,
    soundService,
  } = callbacks;

  const liveCharacter = liveMirror.character || {};
  const liveEnemies = liveMirror.enemies || [];
  const liveCompanions = liveMirror.companions || [];
  const cls = classData || getClassById(liveCharacter.class || 'wizard');
  const profile = spell?.tactical || parseSpellTacticalProfile(spell);
  const spellLvl = Number(spell?.level) || 0;

  // 1. Validate & consume spell slot if leveled spell
  if (spellLvl > 0) {
    const slotKey = `level${spellLvl}`;
    const curSlots = liveMirror.spellSlots || liveCharacter.spellSlots || {};
    const rawSlot = curSlots[slotKey] ?? curSlots[spellLvl];
    const availableCount =
      typeof rawSlot === 'number' ? rawSlot : (rawSlot?.current ?? 0);
    if (rawSlot === undefined || availableCount <= 0) {
      return null;
    }
    consumeSpellSlot?.(spellLvl);
    const keyToUpdate = curSlots[slotKey] !== undefined ? slotKey : String(spellLvl);
    liveMirror.spellSlots = {
      ...curSlots,
      [keyToUpdate]:
        typeof rawSlot === 'number'
          ? Math.max(0, rawSlot - 1)
          : {
              ...rawSlot,
              current: Math.max(0, availableCount - 1),
            },
    };
  }

  const isBonus = profile.castingTime === 'bonus';
  if (isBonus) {
    liveMirror.bonusActionUsed = true;
  } else {
    liveMirror.actionUsed = true;
  }

  // 2. HEALING SPELLS (Cure Wounds, Healing Word, Mass Healing Word, Revivify)
  if (spell.type === 'heal') {
    soundService?.play?.('heal');
    const healTargets =
      affectedUnits.length > 0
        ? affectedUnits.filter((u) => !u.isEnemy)
        : [caster];

    const impacts = [];
    let totalHeal = 0;
    let nextCompanions = [...liveCompanions];
    let companionsChanged = false;

    for (const ally of healTargets) {
      const engineRes = resolveSpellCast({
        character: liveCharacter,
        spell,
        targetEnemy: null,
        classData: cls,
      });
      const amount = engineRes.totalHeal || 4;
      totalHeal += amount;

      if (ally.id === 'player') {
        const prevHp = liveMirror.playerHp ?? liveCharacter.hp ?? 0;
        const maxHp = liveCharacter.maxHp ?? ally.maxHp ?? 10;
        liveMirror.playerHp = Math.min(maxHp, Math.max(0, prevHp) + amount);
        updateHp?.(amount);
        if (prevHp <= 0) {
          removeCondition?.('unconscious');
          setDeathSaves?.({ successes: 0, failures: 0 });
          liveMirror.deathSaves = { successes: 0, failures: 0 };
        }
      } else {
        nextCompanions = nextCompanions.map((c, idx) => {
          const norm = normalizeCompanion(c, idx);
          if (norm?.id !== ally.id && c?.id !== ally.id && idx !== ally.companionIndex) {
            return c;
          }
          companionsChanged = true;
          const nextHp = Math.min(norm.maxHp, Math.max(0, norm.hp) + amount);
          return {
            ...norm,
            hp: nextHp,
            isDead: false,
          };
        });
      }

      impacts.push({
        unitId: ally.id,
        unitName: ally.name,
        isHeal: true,
        hit: true,
        amount,
        label: `+${amount} HP`,
        subLabel: spell.name.toUpperCase(),
      });
    }

    if (companionsChanged) {
      liveMirror.companions = nextCompanions;
      setCompanions?.(nextCompanions);
    }

    const targetLabel = impacts.map((i) => i.unitName).join(', ');
    const narrative = describePlayerSpellCast({
      heroName: liveCharacter.name || 'You',
      spell,
      targetName: targetLabel,
      hit: true,
      damage: impacts[0]?.amount || totalHeal,
      isAoE: profile.isAoE,
    });

    const summary = `✨ ${caster.name} casts ${spell.name} on ${targetLabel} → +${
      impacts[0]?.amount || totalHeal
    } HP`;
    const feedEntry = {
      id: `tac-spl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: 'spell',
      title: narrative.title,
      text: narrative.prose,
      rollText: `+${impacts[0]?.amount || totalHeal} HP`,
      spellName: spell.name,
      attackerName: caster.name,
      targetName: targetLabel,
      damage: 0,
      timestamp: Date.now(),
    };

    liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
    liveMirror.combatLog = [...(liveMirror.combatLog || []), summary].slice(-40);
    updateCombat?.({
      actionUsed: Boolean(liveMirror.actionUsed),
      bonusActionUsed: Boolean(liveMirror.bonusActionUsed),
      rollingFeed: liveMirror.rollingFeed,
      combatLog: liveMirror.combatLog,
    });

    addChatMessage?.({
      type: 'combat',
      subtype: 'spell',
      title: narrative.title,
      text: narrative.prose,
      rollText: feedEntry.rollText,
      spellName: spell.name,
      attackerName: caster.name,
      targetName: targetLabel,
      isNew: true,
      timestamp: new Date().toISOString(),
    });

    return {
      kind: 'heal',
      spellId: spell.id,
      spellName: spell.name,
      castingTime: profile.castingTime,
      damageType: 'heal',
      hit: true,
      totalHeal,
      totalDamage: 0,
      impacts,
      aoeTiles,
      targetTile,
      spellSlots: liveMirror.spellSlots,
      summary,
    };
  }

  // 3. BUFF & UTILITY SPELLS (Shield, Bless, Shield of Faith, Hunter's Mark, Hex, Misty Step, Aid, Lesser Restoration)
  if (spell.type === 'buff' || spell.type === 'utility') {
    soundService?.play?.('spellCast');
    const engineRes = resolveSpellCast({
      character: liveCharacter,
      spell,
      targetEnemy: null,
      classData: cls,
    });

    let conditionAdded = engineRes.conditionAdded;
    let bonusMovePoints = 0;
    let extraHeal = 0;

    if (spell.id === 'aid') {
      extraHeal = 5;
      updateHp?.(5);
      liveMirror.playerHp = Math.min(
        liveCharacter.maxHp || 10,
        (liveMirror.playerHp ?? liveCharacter.hp ?? 10) + 5
      );
      conditionAdded = 'blessed';
    } else if (spell.id === 'lesser-restoration') {
      ['poisoned', 'paralyzed', 'blinded'].forEach((c) => removeCondition?.(c));
    } else if (spell.id === 'misty-step') {
      bonusMovePoints = 6; // +30 ft teleportation stride
      ['grappled', 'restrained'].forEach((c) => removeCondition?.(c));
    } else if (spell.id === 'divine-favor' && !conditionAdded) {
      conditionAdded = 'blessed';
    } else if (spell.id === 'mirror-image' || spell.id === 'armor-of-agathys') {
      conditionAdded = conditionAdded || 'shielded';
    }

    if (conditionAdded) {
      addCondition?.(conditionAdded);
      const curConds = liveMirror.character?.conditions || [];
      if (!curConds.includes(conditionAdded)) {
        liveMirror.character = {
          ...liveCharacter,
          conditions: [...curConds, conditionAdded],
        };
      }
    }

    const condLabel = conditionAdded
      ? CONDITIONS_INFO[conditionAdded]?.name || conditionAdded.toUpperCase()
      : bonusMovePoints > 0
        ? '+30 FT MISTY STEP'
        : spell.name.toUpperCase();

    const targetUnit = affectedUnits[0] || caster;
    const impacts = [
      {
        unitId: targetUnit.id,
        unitName: targetUnit.name,
        isHeal: extraHeal > 0,
        isBuff: true,
        hit: true,
        amount: extraHeal,
        conditionAdded,
        label: extraHeal > 0 ? `+${extraHeal} HP` : condLabel.toUpperCase(),
        subLabel: spell.name.toUpperCase(),
      },
    ];

    const narrative = describePlayerSpellCast({
      heroName: liveCharacter.name || 'You',
      spell,
      targetName: targetUnit.name,
      hit: true,
      conditionApplied: conditionAdded,
    });

    const summary = `🔮 ${caster.name} casts ${spell.name} (${condLabel})`;
    const feedEntry = {
      id: `tac-spl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: 'spell',
      title: narrative.title,
      text: narrative.prose,
      rollText: condLabel,
      spellName: spell.name,
      attackerName: caster.name,
      targetName: targetUnit.name,
      damage: 0,
      timestamp: Date.now(),
    };

    liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
    liveMirror.combatLog = [...(liveMirror.combatLog || []), summary].slice(-40);
    updateCombat?.({
      actionUsed: Boolean(liveMirror.actionUsed),
      bonusActionUsed: Boolean(liveMirror.bonusActionUsed),
      rollingFeed: liveMirror.rollingFeed,
      combatLog: liveMirror.combatLog,
    });

    addChatMessage?.({
      type: 'combat',
      subtype: 'spell',
      title: narrative.title,
      text: narrative.prose,
      rollText: condLabel,
      spellName: spell.name,
      attackerName: caster.name,
      targetName: targetUnit.name,
      isNew: true,
      timestamp: new Date().toISOString(),
    });

    return {
      kind: 'buff',
      spellId: spell.id,
      spellName: spell.name,
      castingTime: profile.castingTime,
      damageType: spell.damageType || 'Force',
      hit: true,
      conditionAdded,
      bonusMovePoints,
      totalHeal: extraHeal,
      totalDamage: 0,
      impacts,
      aoeTiles,
      targetTile,
      spellSlots: liveMirror.spellSlots,
      summary,
    };
  }

  // 4. OFFENSIVE SINGLE-TARGET & AOE SPELLS (Attack / Save / AutoHit)
  soundService?.play?.('spellCast');
  const enemyTargets = affectedUnits.filter((u) => u.isEnemy && u.hp > 0);
  let nextEnemies = [...liveEnemies];
  const impacts = [];
  let totalDamage = 0;
  let anyHit = false;
  let anyFatal = false;

  for (const foeUnit of enemyTargets) {
    const liveEnemy =
      nextEnemies.find(
        (e) => e.instanceId === foeUnit.id || e.id === foeUnit.id
      ) || {
        instanceId: foeUnit.id,
        name: foeUnit.name,
        ac: foeUnit.ac ?? 13,
        hp: foeUnit.hp ?? 7,
        maxHp: foeUnit.maxHp ?? 7,
        saves: { str: 1, dex: 1, con: 1, int: 0, wis: 0, cha: -1 },
        conditions: foeUnit.conditions || [],
      };

    const cover = profile.ignoresCover ? 'none' : coverByUnitId[foeUnit.id] || 'none';
    const coverBonus = cover === 'half' ? 2 : 0;
    const adjustedEnemy = {
      ...liveEnemy,
      ac: (liveEnemy.ac ?? 13) + coverBonus,
      saves: {
        ...(liveEnemy.saves || {}),
        dex: ((liveEnemy.saves?.dex ?? 1) + coverBonus),
      },
    };

    const res = resolveSpellCast({
      character: liveCharacter,
      spell,
      targetEnemy: adjustedEnemy,
      classData: cls,
    });

    const dmg = res.totalDamage || 0;
    const condApplied = res.conditionApplied || null;
    const nextHp = Math.max(0, (liveEnemy.hp ?? foeUnit.hp ?? 0) - dmg);
    const isFatal = (res.hit || dmg > 0) && nextHp <= 0;
    if (res.hit || dmg > 0 || condApplied) anyHit = true;
    if (isFatal) anyFatal = true;
    totalDamage += dmg;

    nextEnemies = nextEnemies.map((e) => {
      if (e.instanceId !== liveEnemy.instanceId && e.id !== foeUnit.id) return e;
      const mergedConds =
        condApplied && !(e.conditions || []).includes(condApplied)
          ? [...(e.conditions || []), condApplied]
          : e.conditions || [];
      return {
        ...e,
        hp: nextHp,
        conditions: mergedConds,
      };
    });

    let label = 'MISS!';
    let subLabel = spell.name.toUpperCase();
    if (res.kind === 'save') {
      if (dmg > 0) {
        label = `-${dmg} ${(spell.damageType || 'DMG').toUpperCase()}`;
        subLabel = res.failedSave ? `SAVE FAIL (${res.enemyRoll})` : `SAVED ½ (${res.enemyRoll})`;
      } else if (condApplied) {
        label = condApplied.toUpperCase();
        subLabel = `SAVE FAIL (${res.enemyRoll} VS DC ${res.saveDc})`;
      } else {
        label = 'SAVED!';
        subLabel = `${res.enemyRoll} VS DC ${res.saveDc}`;
      }
    } else if (res.hit) {
      label = res.attackRoll?.isCrit ? `CRIT! -${dmg}` : `-${dmg} DMG`;
      subLabel =
        res.attackRoll != null
          ? `${res.attackRoll.total} VS AC ${adjustedEnemy.ac}`
          : spell.name.toUpperCase();
    }

    impacts.push({
      unitId: foeUnit.id,
      unitName: liveEnemy.name,
      hit: Boolean(res.hit || dmg > 0 || condApplied),
      isCrit: Boolean(res.attackRoll?.isCrit),
      amount: dmg,
      conditionApplied: condApplied,
      failedSave: res.failedSave,
      enemyRoll: res.enemyRoll,
      saveDc: res.saveDc,
      remainingHp: nextHp,
      isFatal,
      label,
      subLabel,
    });
  }

  liveMirror.enemies = nextEnemies;
  if (anyFatal) {
    soundService?.play?.('critical');
  }

  const primaryImpact = impacts[0];
  const targetNames =
    impacts.length > 1
      ? `${impacts.length} foes (${impacts.map((i) => i.unitName).join(', ')})`
      : primaryImpact?.unitName || 'target area';

  const narrative = describePlayerSpellCast({
    heroName: liveCharacter.name || 'You',
    spell,
    targetName: targetNames,
    hit: anyHit,
    isCrit: Boolean(primaryImpact?.isCrit),
    damage: primaryImpact?.amount ?? totalDamage,
    conditionApplied: primaryImpact?.conditionApplied || null,
    isFatal: anyFatal,
    remainingHp: primaryImpact?.remainingHp ?? 0,
    failedSave: Boolean(primaryImpact?.failedSave),
    saveAbility: spell.saveAbility || 'DEX',
    saveDc: primaryImpact?.saveDc || 13,
    enemyRoll: primaryImpact?.enemyRoll || 10,
    isAoE: profile.isAoE,
  });

  const summary =
    impacts.length > 0
      ? `🔮 ${caster.name} casts ${spell.name} on ${targetNames} → ${totalDamage} total ${
          spell.damageType || 'magical'
        } dmg`
      : `🔮 ${caster.name} casts ${spell.name} at (${targetTile?.x ?? 0}, ${targetTile?.z ?? 0})`;

  const feedEntry = {
    id: `tac-spl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type: anyFatal ? 'fatal_blow' : 'spell',
    title: narrative.title,
    text: narrative.prose,
    rollText: narrative.rollText,
    spellName: spell.name,
    attackerName: caster.name,
    targetName: targetNames,
    damage: totalDamage,
    timestamp: Date.now(),
  };

  liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
  liveMirror.combatLog = [...(liveMirror.combatLog || []), summary].slice(-40);
  updateCombat?.({
    enemies: nextEnemies,
    actionUsed: Boolean(liveMirror.actionUsed),
    bonusActionUsed: Boolean(liveMirror.bonusActionUsed),
    rollingFeed: liveMirror.rollingFeed,
    combatLog: liveMirror.combatLog,
  });

  addChatMessage?.({
    type: 'combat',
    subtype: feedEntry.type,
    title: narrative.title,
    text: narrative.prose,
    rollText: narrative.rollText,
    spellName: spell.name,
    effect: primaryImpact?.conditionApplied
      ? SPELL_CONDITION_EFFECTS[primaryImpact.conditionApplied]
      : null,
    attackerName: caster.name,
    targetName: targetNames,
    damage: totalDamage,
    isNew: true,
    timestamp: new Date().toISOString(),
  });

  return {
    kind: 'damage',
    spellId: spell.id,
    spellName: spell.name,
    castingTime: profile.castingTime,
    damageType: spell.damageType || 'Force',
    hit: anyHit,
    totalDamage,
    totalHeal: 0,
    impacts,
    aoeTiles,
    targetTile,
    spellSlots: liveMirror.spellSlots,
    summary,
  };
}

/**
 * Resolves drinking a Bonus Action Potion on self or administering it to an adjacent (`5 ft`) ally:
 * - Rolls `item.healDice` (`2d4+2`, `4d4+4`, etc.) via `rollDiceFormula`
 * - Decrements `inventory` quantity in `GameContext`
 * - Revives a `0 HP` Hero or Companion immediately!
 */
export function resolveTacticalConsumableWithEngine({
  actor,
  targetUnit,
  item,
  liveMirror,
  callbacks = {},
}) {
  const {
    updateHp,
    setCompanions,
    removeInventoryItem,
    addInventoryItem,
    removeCondition,
    setDeathSaves,
    updateCombat,
    addChatMessage,
    soundService,
  } = callbacks;

  const liveInventory = liveMirror.inventory || [];
  const liveItem =
    liveInventory.find((i) => i.id === item?.id || i.name === item?.name) || item;
  if (!liveItem || (liveItem.quantity ?? 1) <= 0) return null;

  soundService?.play?.('potion');

  const healFormula =
    liveItem.healDice ||
    (String(liveItem.name || '').toLowerCase().includes('greater') ? '4d4+4' : '2d4+2');
  const healRoll = rollDiceFormula(healFormula);
  const healAmount = healRoll.total;

  // Decrement inventory item quantity in GameContext & liveMirror
  if ((liveItem.quantity ?? 1) > 1) {
    removeInventoryItem?.(liveItem.id);
    addInventoryItem?.({ ...liveItem, quantity: liveItem.quantity - 1 });
    liveMirror.inventory = liveInventory.map((i) =>
      i.id === liveItem.id ? { ...i, quantity: i.quantity - 1 } : i
    );
  } else {
    removeInventoryItem?.(liveItem.id);
    liveMirror.inventory = liveInventory.filter((i) => i.id !== liveItem.id);
  }

  const recipient = targetUnit || actor;
  const liveCharacter = liveMirror.character || {};
  const liveCompanions = liveMirror.companions || [];
  let revivedFromZero = false;

  if (recipient.id === 'player') {
    const prevHp = liveMirror.playerHp ?? liveCharacter.hp ?? 0;
    revivedFromZero = prevHp <= 0;
    const maxHp = liveCharacter.maxHp ?? recipient.maxHp ?? 10;
    liveMirror.playerHp = Math.min(maxHp, Math.max(0, prevHp) + healAmount);
    updateHp?.(healAmount);
    if (revivedFromZero) {
      removeCondition?.('unconscious');
      setDeathSaves?.({ successes: 0, failures: 0 });
      liveMirror.deathSaves = { successes: 0, failures: 0 };
    }
  } else {
    const updatedComps = liveCompanions.map((c, idx) => {
      const norm = normalizeCompanion(c, idx);
      if (
        norm?.id !== recipient.id &&
        c?.id !== recipient.id &&
        idx !== recipient.companionIndex
      ) {
        return c;
      }
      revivedFromZero = norm.hp <= 0 || Boolean(norm.isDead);
      return {
        ...norm,
        hp: Math.min(norm.maxHp, Math.max(0, norm.hp) + healAmount),
        isDead: false,
      };
    });
    liveMirror.companions = updatedComps;
    setCompanions?.(updatedComps);
  }

  const isSelf = actor.id === recipient.id;
  const title = isSelf
    ? `${actor.name} drinks ${liveItem.name}`
    : `${actor.name} administers ${liveItem.name} to ${recipient.name}`;
  const prose = isSelf
    ? `${actor.name} uncorks ${liveItem.name} as a Bonus Action, restoring +${healAmount} HP (${healFormula})!`
    : `${actor.name} administers ${liveItem.name} to ${recipient.name}, restoring +${healAmount} HP${
        revivedFromZero ? ' and reviving them to the fight!' : '!'
      }`;

  const summary = `🧪 ${title} → +${healAmount} HP (${healFormula})`;
  const feedEntry = {
    id: `tac-itm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type: 'companion_heal',
    title,
    text: prose,
    rollText: `+${healAmount} HP`,
    timestamp: Date.now(),
  };

  if (actor.id === 'player') {
    liveMirror.bonusActionUsed = true;
  }
  liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
  liveMirror.combatLog = [...(liveMirror.combatLog || []), summary].slice(-40);
  updateCombat?.({
    bonusActionUsed: Boolean(liveMirror.bonusActionUsed),
    rollingFeed: liveMirror.rollingFeed,
    combatLog: liveMirror.combatLog,
  });

  addChatMessage?.({
    type: 'combat',
    subtype: 'companion_heal',
    title,
    text: prose,
    rollText: `+${healAmount} HP`,
    isNew: true,
    timestamp: new Date().toISOString(),
  });

  return {
    kind: 'heal',
    itemName: liveItem.name,
    targetId: recipient.id,
    totalHeal: healAmount,
    revivedFromZero,
    consumables: buildHeroConsumables(liveMirror.inventory),
    impacts: [
      {
        unitId: recipient.id,
        unitName: recipient.name,
        isHeal: true,
        hit: true,
        amount: healAmount,
        label: revivedFromZero ? `REVIVED! +${healAmount} HP` : `+${healAmount} HP`,
        subLabel: liveItem.name.toUpperCase(),
      },
    ],
    summary,
  };
}

/**
 * Resolves `Dodge` + active D&D 5e Class & Racial Features (`Second Wind`, `Action Surge`,
 * `Cunning Action`, `Rage`, `Reckless Attack`, `Lay on Hands`, `Turn Undead`, `Flurry of Blows`,
 * `Bardic Inspiration`, `Wild Shape`, `Breath Weapon`), respecting 4-round `featureCooldowns`.
 */
export function resolveTacticalFeatureWithEngine({
  actor,
  feature,
  targetUnit = null,
  affectedUnits = [],
  roundNumber = 1,
  liveMirror,
  callbacks = {},
}) {
  const {
    updateHp,
    setCompanions,
    addCondition,
    updateCombat,
    addChatMessage,
    soundService,
  } = callbacks;

  if (!feature) return null;
  const liveCharacter = liveMirror.character || {};
  const liveEnemies = liveMirror.enemies || [];
  const liveCompanions = liveMirror.companions || [];

  // 1. Standard 5e Dodge Action (available every turn to any unit)
  if (feature.id === 'dodge') {
    soundService?.play?.('click');
    if (actor.id === 'player') {
      addCondition?.('dodging');
      const prevConds = liveCharacter.conditions || [];
      if (!prevConds.includes('dodging')) {
        liveMirror.character = {
          ...liveCharacter,
          conditions: [...prevConds, 'dodging'],
        };
      }
    }
    const summary = `🛡️ ${actor.name} takes the Dodge Action (Disadvantage on incoming attacks).`;
    const feedEntry = {
      id: `tac-dod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: 'hero_action',
      title: `${actor.name} takes the Dodge Action`,
      text: `${actor.name} shifts into a guarded stance—attack rolls against them suffer Disadvantage until next round.`,
      rollText: 'Disadvantage to Hit',
      timestamp: Date.now(),
    };
    if (actor.id === 'player') {
      liveMirror.actionUsed = true;
    }
    liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
    liveMirror.combatLog = [...(liveMirror.combatLog || []), summary].slice(-40);
    updateCombat?.({
      actionUsed: Boolean(liveMirror.actionUsed),
      rollingFeed: liveMirror.rollingFeed,
      combatLog: liveMirror.combatLog,
    });
    addChatMessage?.({
      type: 'combat',
      subtype: 'hero_action',
      title: feedEntry.title,
      text: feedEntry.text,
      rollText: feedEntry.rollText,
      isNew: true,
      timestamp: new Date().toISOString(),
    });
    return {
      kind: 'buff',
      featureId: 'dodge',
      actionType: 'action',
      conditionAdded: 'dodging',
      featureCooldowns: liveMirror.featureCooldowns || {},
      impacts: [
        {
          unitId: actor.id,
          unitName: actor.name,
          isBuff: true,
          hit: true,
          amount: 0,
          label: 'DODGING',
          subLabel: 'DISADV TO HIT',
        },
      ],
      summary,
    };
  }

  // 2. Check 4-round featureCooldowns
  const featKey =
    feature.featKey ||
    String(feature.id || feature.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '_');
  const prevCooldowns = liveMirror.featureCooldowns || {};
  const lastUsed = prevCooldowns[featKey];
  if (lastUsed !== undefined && roundNumber - lastUsed < COOLDOWN_ROUNDS) {
    return null;
  }

  const nextCooldowns = {
    ...prevCooldowns,
    [featKey]: roundNumber,
  };
  liveMirror.featureCooldowns = nextCooldowns;

  const fname = String(feature.name || '').toLowerCase();
  const actionType = feature.actionType || 'action';
  const charLevel = Math.max(1, Number(liveCharacter.level) || 1);

  let kind = 'buff';
  let refreshAction = false;
  let bonusMovePoints = 0;
  let totalHeal = 0;
  let totalDamage = 0;
  let conditionAdded = null;
  let nextEnemies = [...liveEnemies];
  const impacts = [];
  let logText = `${actor.name} activates ${feature.name}!`;

  if (fname.includes('second wind')) {
    kind = 'heal';
    soundService?.play?.('heal');
    totalHeal = rollDiceFormula(`1d10+${charLevel}`).total;
    const prevHp = liveMirror.playerHp ?? liveCharacter.hp ?? 10;
    liveMirror.playerHp = Math.min(liveCharacter.maxHp || 10, prevHp + totalHeal);
    updateHp?.(totalHeal);
    logText = `${actor.name} uses Second Wind, recovering +${totalHeal} HP!`;
    impacts.push({
      unitId: 'player',
      unitName: actor.name,
      isHeal: true,
      hit: true,
      amount: totalHeal,
      label: `+${totalHeal} HP`,
      subLabel: 'SECOND WIND',
    });
  } else if (fname.includes('lay on hands')) {
    kind = 'heal';
    soundService?.play?.('heal');
    totalHeal = Math.max(5, charLevel * 5);
    const recipient = targetUnit && !targetUnit.isEnemy ? targetUnit : actor;
    if (recipient.id === 'player') {
      const prevHp = liveMirror.playerHp ?? liveCharacter.hp ?? 0;
      liveMirror.playerHp = Math.min(liveCharacter.maxHp || 10, prevHp + totalHeal);
      updateHp?.(totalHeal);
    } else {
      const updatedComps = liveCompanions.map((c, idx) => {
        const norm = normalizeCompanion(c, idx);
        if (norm?.id !== recipient.id && c?.id !== recipient.id && idx !== recipient.companionIndex) {
          return c;
        }
        return {
          ...norm,
          hp: Math.min(norm.maxHp, Math.max(0, norm.hp) + totalHeal),
          isDead: false,
        };
      });
      liveMirror.companions = updatedComps;
      setCompanions?.(updatedComps);
    }
    logText = `${actor.name} channels Lay on Hands onto ${recipient.name}, restoring +${totalHeal} HP!`;
    impacts.push({
      unitId: recipient.id,
      unitName: recipient.name,
      isHeal: true,
      hit: true,
      amount: totalHeal,
      label: `+${totalHeal} HP`,
      subLabel: 'LAY ON HANDS',
    });
  } else if (fname.includes('wild shape')) {
    kind = 'heal';
    soundService?.play?.('heal');
    totalHeal = 18;
    const prevHp = liveMirror.playerHp ?? liveCharacter.hp ?? 10;
    liveMirror.playerHp = Math.min(liveCharacter.maxHp || 18, prevHp + totalHeal);
    updateHp?.(totalHeal);
    logText = `${actor.name} invokes Wild Shape, bolstering vitality (+${totalHeal} HP)!`;
    impacts.push({
      unitId: 'player',
      unitName: actor.name,
      isHeal: true,
      hit: true,
      amount: totalHeal,
      label: `+${totalHeal} HP`,
      subLabel: 'WILD SHAPE',
    });
  } else if (fname.includes('action surge')) {
    soundService?.play?.('critical');
    refreshAction = true;
    logText = `ACTION SURGE! ${actor.name}'s Action is refreshed for an extra strike or spell this turn!`;
    impacts.push({
      unitId: 'player',
      unitName: actor.name,
      isBuff: true,
      hit: true,
      amount: 0,
      label: 'ACTION SURGE!',
      subLabel: '+1 ACTION',
    });
  } else if (fname.includes('rage')) {
    soundService?.play?.('spellCast');
    conditionAdded = 'raging';
    addCondition?.('raging');
    logText = `PRIMAL RAGE! ${actor.name} gains +2 melee damage and physical damage resistance!`;
    impacts.push({
      unitId: 'player',
      unitName: actor.name,
      isBuff: true,
      hit: true,
      amount: 0,
      label: 'RAGE!',
      subLabel: '+2 DMG · RESIST',
    });
  } else if (
    fname.includes('cunning action') ||
    fname.includes('step of the wind')
  ) {
    soundService?.play?.('spellCast');
    conditionAdded = 'hidden';
    bonusMovePoints = 3; // +15 ft tactical dash/reposition
    addCondition?.('hidden');
    logText = `${feature.name}! ${actor.name} gains Advantage on their next attack and +15 ft bonus movement!`;
    impacts.push({
      unitId: 'player',
      unitName: actor.name,
      isBuff: true,
      hit: true,
      amount: 0,
      label: 'HIDDEN +15FT',
      subLabel: feature.name.toUpperCase(),
    });
  } else if (fname.includes('reckless attack')) {
    soundService?.play?.('spellCast');
    conditionAdded = 'hidden';
    addCondition?.('hidden');
    logText = `Reckless Attack! ${actor.name} attacks with fierce Advantage this turn!`;
    impacts.push({
      unitId: 'player',
      unitName: actor.name,
      isBuff: true,
      hit: true,
      amount: 0,
      label: 'ADVANTAGE!',
      subLabel: 'RECKLESS ATTACK',
    });
  } else if (fname.includes('bardic inspiration')) {
    soundService?.play?.('spellCast');
    conditionAdded = 'inspired';
    addCondition?.('inspired');
    logText = `Bardic Inspiration! ${actor.name} gains a +1d6 Inspiration Die!`;
    impacts.push({
      unitId: 'player',
      unitName: actor.name,
      isBuff: true,
      hit: true,
      amount: 0,
      label: '+1D6 INSPIRED',
      subLabel: 'BARDIC INSPIRATION',
    });
  } else if (fname.includes('turn undead')) {
    soundService?.play?.('spellCast');
    const undeadFoes = affectedUnits.filter(
      (u) => u.isEnemy && u.hp > 0 && String(u.type || '').toLowerCase() === 'undead'
    );
    if (undeadFoes.length > 0) {
      kind = 'damage';
      for (const foe of undeadFoes) {
        const dmg = 12;
        totalDamage += dmg;
        nextEnemies = nextEnemies.map((e) =>
          e.instanceId === foe.id || e.id === foe.id
            ? {
                ...e,
                hp: Math.max(0, e.hp - dmg),
                conditions: Array.from(new Set([...(e.conditions || []), 'frightened'])),
              }
            : e
        );
        impacts.push({
          unitId: foe.id,
          unitName: foe.name,
          hit: true,
          amount: dmg,
          conditionApplied: 'frightened',
          label: `-${dmg} RADIANT`,
          subLabel: 'TURNED!',
        });
      }
      liveMirror.enemies = nextEnemies;
      logText = `Channel Divinity: Turn Undead sears ${undeadFoes.length} Undead foe(s) for 12 Radiant damage!`;
    } else {
      // Preserve Life fallback when no Undead are present
      kind = 'heal';
      totalHeal = rollDiceFormula(`1d8+${charLevel}`).total;
      updateHp?.(totalHeal);
      liveMirror.playerHp = Math.min(
        liveCharacter.maxHp || 10,
        (liveMirror.playerHp ?? liveCharacter.hp ?? 10) + totalHeal
      );
      logText = `Channel Divinity: Radiance restores +${totalHeal} HP!`;
      impacts.push({
        unitId: 'player',
        unitName: actor.name,
        isHeal: true,
        hit: true,
        amount: totalHeal,
        label: `+${totalHeal} HP`,
        subLabel: 'CHANNEL DIVINITY',
      });
    }
  } else if (fname.includes('flurry of blows') || fname.includes('stunning strike')) {
    soundService?.play?.('swordHit');
    kind = 'damage';
    const foe = targetUnit || affectedUnits.find((u) => u.isEnemy && u.hp > 0);
    if (!foe) return null;
    const dexMod = getAbilityMod(liveCharacter.stats?.dexterity || 14);
    const monkDmg = rollDiceFormula(`2d6+${Math.max(2, dexMod)}`).total;
    const isStun = fname.includes('stunning');
    totalDamage = monkDmg;
    nextEnemies = nextEnemies.map((e) =>
      e.instanceId === foe.id || e.id === foe.id
        ? {
            ...e,
            hp: Math.max(0, e.hp - monkDmg),
            conditions: isStun
              ? Array.from(new Set([...(e.conditions || []), 'stunned']))
              : e.conditions,
          }
        : e
    );
    liveMirror.enemies = nextEnemies;
    logText = `${actor.name} strikes ${foe.name} with ${feature.name} for ${monkDmg} Bludgeoning damage${
      isStun ? ' (STUNNED!)' : '!'
    }`;
    impacts.push({
      unitId: foe.id,
      unitName: foe.name,
      hit: true,
      amount: monkDmg,
      conditionApplied: isStun ? 'stunned' : null,
      label: `-${monkDmg} DMG`,
      subLabel: isStun ? 'STUNNED!' : 'FLURRY!',
    });
  } else if (fname.includes('breath weapon')) {
    soundService?.play?.('spellCast');
    kind = 'damage';
    const breathDice = charLevel >= 5 ? '3d6' : '2d6';
    const foes = affectedUnits.filter((u) => u.isEnemy && u.hp > 0);
    for (const foe of foes) {
      const raw = rollDiceFormula(breathDice).total;
      const saved = rollDie(20) + 1 >= 12;
      const dmg = saved ? Math.max(1, Math.floor(raw / 2)) : raw;
      totalDamage += dmg;
      nextEnemies = nextEnemies.map((e) =>
        e.instanceId === foe.id || e.id === foe.id
          ? { ...e, hp: Math.max(0, e.hp - dmg) }
          : e
      );
      impacts.push({
        unitId: foe.id,
        unitName: foe.name,
        hit: true,
        amount: dmg,
        label: `-${dmg} FIRE`,
        subLabel: saved ? 'SAVED ½' : 'BREATH!',
      });
    }
    liveMirror.enemies = nextEnemies;
    logText = `${actor.name} unleashes Breath Weapon (${breathDice} Fire) across ${foes.length} target(s)!`;
  } else {
    soundService?.play?.('spellCast');
    conditionAdded = 'blessed';
    addCondition?.('blessed');
    impacts.push({
      unitId: 'player',
      unitName: actor.name,
      isBuff: true,
      hit: true,
      amount: 0,
      label: feature.name.toUpperCase(),
      subLabel: 'EMPOWERED',
    });
  }

  if (conditionAdded && liveMirror.character) {
    const curConds = liveMirror.character.conditions || [];
    if (!curConds.includes(conditionAdded)) {
      liveMirror.character = {
        ...liveMirror.character,
        conditions: [...curConds, conditionAdded],
      };
    }
  }

  const summary = `⚡ ${cleanProse(logText)}`;
  const feedEntry = {
    id: `tac-feat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type: 'hero_action',
    title: `${actor.name} activates ${feature.name}`,
    text: cleanProse(logText),
    rollText: actionType.toUpperCase(),
    timestamp: Date.now(),
  };

  if (actionType === 'action') {
    liveMirror.actionUsed = true;
  } else if (refreshAction) {
    liveMirror.actionUsed = false;
  }
  if (actionType === 'bonus') {
    liveMirror.bonusActionUsed = true;
  }
  liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
  liveMirror.combatLog = [...(liveMirror.combatLog || []), summary].slice(-40);
  updateCombat?.({
    enemies: nextEnemies,
    actionUsed: Boolean(liveMirror.actionUsed),
    bonusActionUsed: Boolean(liveMirror.bonusActionUsed),
    featureCooldowns: nextCooldowns,
    rollingFeed: liveMirror.rollingFeed,
    combatLog: liveMirror.combatLog,
  });

  addChatMessage?.({
    type: 'combat',
    subtype: 'hero_action',
    title: feedEntry.title,
    text: feedEntry.text,
    rollText: feedEntry.rollText,
    isNew: true,
    timestamp: new Date().toISOString(),
  });

  return {
    kind,
    featureId: feature.id,
    featKey,
    featureName: feature.name,
    actionType,
    refreshAction,
    bonusMovePoints,
    totalHeal,
    totalDamage,
    conditionAdded,
    damageType: fname.includes('breath')
      ? 'Fire'
      : fname.includes('turn undead')
        ? 'Radiant'
        : 'Force',
    featureCooldowns: nextCooldowns,
    impacts,
    summary,
  };
}

/**
 * Resolves a DC 10 Death Saving Throw when `player.hp === 0` at the start of their turn,
 * calling `resolveDeathSave` from `src/services/dndEngine.js`.
 */
export function resolveTacticalDeathSaveWithEngine({
  liveMirror,
  rollOverride = null,
  callbacks = {},
}) {
  const {
    updateHp,
    setDeathSaves,
    removeCondition,
    updateCombat,
    addChatMessage,
    soundService,
  } = callbacks;

  soundService?.play?.('diceRoll');
  const prevSaves = liveMirror.deathSaves ||
    liveMirror.character?.deathSaves || { successes: 0, failures: 0 };

  const result = resolveDeathSave(prevSaves, rollOverride);
  const livingCompanions = (liveMirror.companions || []).filter(
    (c) => !c.isDead && (c.hp !== undefined ? c.hp : c.maxHp || 18) > 0
  );

  // If Natural 20 (revived) OR 3/3 stabilized while solo (no companions left to administer aid), regain 1 HP
  const rallyFromStabilize = result.stabilized && livingCompanions.length === 0;
  const revivedNow = result.revived || rallyFromStabilize;

  if (revivedNow) {
    soundService?.play?.('critical');
    liveMirror.playerHp = 1;
    liveMirror.deathSaves = { successes: 0, failures: 0 };
    updateHp?.(1);
    setDeathSaves?.({ successes: 0, failures: 0 });
    removeCondition?.('unconscious');
  } else {
    liveMirror.deathSaves = result.deathSaves;
    setDeathSaves?.(result.deathSaves);
    if (result.dead) {
      soundService?.play?.('fumble');
      soundService?.playVoice?.('game-over', null, true);
    }
  }

  const title = result.revived
    ? '✨ HEROIC REVIVAL: Natural 20 on Death Save!'
    : rallyFromStabilize
      ? '✨ STABILIZED & RALLIED (3/3 Death Saves)!'
      : result.dead
        ? '💀 MORTAL DEFEAT: 3rd Death Save Failed!'
        : `🎲 Death Saving Throw: Rolled ${result.roll}`;

  const text = rallyFromStabilize
    ? `${result.text} With sheer grit, you pull yourself back up to 1 HP!`
    : result.text;

  const feedEntry = {
    id: `tac-ds-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type: revivedNow ? 'critical' : result.dead ? 'fatal_blow' : 'check',
    title,
    text,
    rollText: `d20: ${result.roll} (${result.success ? 'Success' : 'Failure'})`,
    timestamp: Date.now(),
  };

  liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
  liveMirror.combatLog = [...(liveMirror.combatLog || []), `${title} — ${text}`].slice(-40);
  updateCombat?.({
    rollingFeed: liveMirror.rollingFeed,
    combatLog: liveMirror.combatLog,
  });

  addChatMessage?.({
    type: 'combat',
    subtype: result.dead ? 'fatal_blow' : 'hero_action',
    title,
    text,
    rollText: feedEntry.rollText,
    isNew: true,
    timestamp: new Date().toISOString(),
  });

  return {
    ...result,
    revived: revivedNow,
    regainedHp: revivedNow ? 1 : 0,
    deathSaves: revivedNow ? { successes: 0, failures: 0 } : result.deathSaves,
    summary: `${title} (${feedEntry.rollText})`,
  };
}

/**
 * Syncs the start of a new Party Round back to `GameContext` (`round` counter + clearing
 * 1-round defensive conditions `dodging`, `shielded`, `hidden`).
 */
export function handleTacticalRoundStart({ nextRound, liveMirror, callbacks = {} }) {
  const { removeCondition, updateCombat } = callbacks;
  ['dodging', 'shielded', 'hidden'].forEach((cond) => removeCondition?.(cond));
  if (liveMirror) {
    liveMirror.actionUsed = false;
    liveMirror.bonusActionUsed = false;
    if (liveMirror.character?.conditions) {
      liveMirror.character = {
        ...liveMirror.character,
        conditions: liveMirror.character.conditions.filter(
          (c) => !['dodging', 'shielded', 'hidden'].includes(c)
        ),
      };
    }
  }
  updateCombat?.({
    round: nextRound,
    actionUsed: false,
    bonusActionUsed: false,
    reactionUsed: false,
  });
}

/**
 * Dispatches the exact main-app Victory or Defeat campaign flows when `<TacticalEncounter />` completes:
 * - Victory: Stabilizes a 0 HP hero to 1 HP if companions won, awards `combat.xpReward` (`gainXp`),
 *   gold (`updateGold`), `markNodeDefeated(currentNode.id)`, `endCombat()`, and triggers
 *   `completeAdventure` + `VictoryModal` on Boss nodes.
 * - Defeat: Opens `DefeatModal` cleanly without corrupting save state.
 */
export function dispatchTacticalBattleComplete({
  outcome,
  state,
  activeAdventure,
  currentNode,
  callbacks = {},
}) {
  const {
    gainXp,
    updateGold,
    updateHp,
    removeCondition,
    setDeathSaves,
    addInventoryItem,
    markNodeDefeated,
    completeAdventure,
    endCombat,
    addChatMessage,
    setIsVictoryModalOpen,
    setIsDefeatModalOpen,
    setDefeatCause,
    soundService,
  } = callbacks;

  const currentCombat = state?.combat || {};
  const character = state?.character || {};

  if (outcome === 'defeat') {
    soundService?.playVoice?.('game-over', null, true);
    setDefeatCause?.(
      `Overwhelmed during ${currentCombat.title || currentNode?.title || 'tactical battle'}.`
    );
    setIsDefeatModalOpen?.(true);
    return { outcome: 'defeat' };
  }

  // Victory: if Hero was downed at 0 HP while surviving companions won the fight, stabilize to 1 HP
  if ((character.hp ?? 0) <= 0) {
    updateHp?.(1);
    setDeathSaves?.({ successes: 0, failures: 0 });
    removeCondition?.('unconscious');
  }

  soundService?.play?.('victory');
  const xpWon = currentCombat.xpReward || currentNode?.encounter?.xpReward || 150;
  const goldWon = Math.max(15, Math.floor(xpWon / 5));

  gainXp?.(xpWon);
  updateGold?.(goldWon);
  if (currentNode?.id) {
    markNodeDefeated?.(currentNode.id);
  }
  endCombat?.();

  let victoryTrack = null;
  if (activeAdventure?.id) {
    const advVic = `${activeAdventure.id}-victory`;
    if (getVoiceTrack(advVic)) {
      victoryTrack = advVic;
    }
  }

  const isBossFight =
    currentCombat.difficulty === 'Boss' ||
    currentNode?.type === 'boss' ||
    currentNode?.id === 'black_spider_sanctum' ||
    currentNode?.id === 'voranthos_caldera' ||
    currentNode?.id === 'ritual_ossuary' ||
    currentNode?.id === 'shadow_sanctum' ||
    currentNode?.id === 'throne_sleeping_god';

  const epilogue = getAdventureEpilogue(activeAdventure?.id, activeAdventure);
  if (!victoryTrack && epilogue?.voiceTrack) {
    victoryTrack = epilogue.voiceTrack;
  }

  if (isBossFight) {
    completeAdventure?.(activeAdventure?.id);
    if (epilogue?.bonusXp) gainXp?.(epilogue.bonusXp);
    if (epilogue?.bonusGold) updateGold?.(epilogue.bonusGold);
    if (epilogue?.specialReward) addInventoryItem?.(epilogue.specialReward);

    if (victoryTrack) {
      soundService?.playVoice?.(victoryTrack, null, true);
    } else {
      soundService?.play?.('victory');
    }

    setIsVictoryModalOpen?.(true);

    addChatMessage?.({
      type: 'combat',
      subtype: 'campaign_victory',
      title: `🏆 CAMPAIGN COMPLETE: ${epilogue?.title || 'Victory Achieved!'}`,
      text: `**CAMPAIGN CONQUERED!**\n\n${epilogue?.epilogueProse || ''}\n\n**Patron's Commendation:** ${
        epilogue?.patronReaction || ''
      }\n\n**Spoils Awarded:** +${(epilogue?.bonusXp || 500) + xpWon} Total XP, +${
        (epilogue?.bonusGold || 300) + goldWon
      } GP, and **${epilogue?.specialReward?.name || 'Campaign Trophy'}**!`,
      rollText: '🏆 CAMPAIGN CONQUERED',
      voiceTrack: victoryTrack,
      isNew: true,
      timestamp: new Date().toISOString(),
    });

    return { outcome: 'victory', isBossFight: true, xpWon, goldWon };
  }

  if (
    state?.settings?.narrationEnabled !== false &&
    state?.settings?.soundEnabled !== false &&
    victoryTrack
  ) {
    soundService?.playVoice?.(victoryTrack, null, true);
  }

  addChatMessage?.({
    type: 'combat',
    subtype: 'skirmish_victory',
    title: `Victory in ${currentCombat.title || currentNode?.title || 'Battle'}`,
    text: `All enemies have fallen. The chamber settles into quiet save for the ragged breathing of your company. Your companions lower their weapons, having secured the field. You earn ${xpWon} XP and recover ${goldWon} gold pieces from the fallen.`,
    rollText: `+${xpWon} XP · +${goldWon} gp`,
    voiceTrack: victoryTrack,
    isNew: true,
    timestamp: new Date().toISOString(),
  });

  return { outcome: 'victory', isBossFight: false, xpWon, goldWon };
}
