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
import { normalizeCompanion } from '../../context/gameState.js';
import {
  resolveWeaponAttack,
  rollD20Test,
  rollDiceFormula,
  rollDie,
  getAbilityMod,
  getProficiencyBonus,
} from '../../services/dndEngine.js';
import {
  describePlayerWeaponAttack,
  describeCompanionCombatAction,
  describeMonsterAttackTarget,
  describeMonsterSpellTarget,
  SPELL_CONDITION_EFFECTS,
} from '../../services/combatNarrative.js';
import { resolveBiomeId } from './biomeRegistry.js';

/**
 * Node ID -> handcrafted diorama map preset registry.
 * Nodes not listed here automatically generate a deterministic seeded map via
 * `generateEncounterMap({ seed: nodeId, environment, terrainFeature })`.
 */
export const NODE_SCENE_PRESETS = {
  ambush_trail: 'triboar_ambush',
};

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
  const rangeMatch = /range\s+(\d+)(?:\/\d+)?\s*ft/i.exec(desc) || /\((\d+)\/\d+\s*ft\)/i.exec(desc);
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
  const rawActions = Array.isArray(enemy?.actions) && enemy.actions.length > 0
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

    const damageFormula = formatDamageFormula(
      act.damageDice || '1d6',
      act.damageBonus || 0
    );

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
 * - Attaches `NODE_SCENE_PRESETS[nodeId]` (`'ambush_trail': 'triboar_ambush'`) with automatic
 *   fallback to `generateEncounterMap({ seed: nodeId, environment, terrainFeature })`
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
  const environment = resolveBiomeId(rawEnvironment);
  const preset = NODE_SCENE_PRESETS[nodeId] || null;
  const terrainFeature =
    combat?.terrainFeature || currentNode?.encounter?.terrainFeature || '';

  const rawSceneArt =
    SCENE_IMAGES[nodeId] ||
    currentNode?.image ||
    getSceneImage(nodeId, rawEnvironment);
  const sceneArtUrl = rawSceneArt ? resolveTacticalAssetUrl(rawSceneArt) : null;

  // Stable key per active combat session so HP/gear updates sync without resetting positions
  const sessionAnchor =
    combat?.rollingFeed?.[0]?.id ||
    combat?.enemies?.[0]?.instanceId ||
    combat?.title ||
    'session';
  const encounterKey = `${nodeId}::${sessionAnchor}`;

  const heroPortrait = getCharacterAvatar(character);
  const heroWeapons = buildHeroTacticalWeapons(
    character,
    equippedItems,
    inventory,
    derivedStats
  );

  const units = [
    {
      id: 'player',
      name: character.name || 'Hero',
      team: 'ally',
      isEnemy: false,
      hp: Math.max(0, character.hp ?? 10),
      maxHp: Math.max(1, character.maxHp ?? 10),
      ac: derivedStats?.ac ?? 14,
      speed: 30,
      portrait: heroPortrait ? resolveTacticalAssetUrl(heroPortrait) : null,
      weapons: heroWeapons,
      position: ALLY_SPAWN_COORDS[0],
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
      position: ALLY_SPAWN_COORDS[(idx + 1) % ALLY_SPAWN_COORDS.length],
    });
  });

  const enemies = Array.isArray(combat?.enemies) ? combat.enemies : [];
  enemies.forEach((enemy, idx) => {
    const bossPortrait = resolveBossMedallionPortrait(enemy);
    const mappedActions = buildMonsterTacticalActions(enemy);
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
      isBossMedallion: Boolean(bossPortrait),
      portrait: bossPortrait,
      visualProfile: getMonsterVisualProfile(enemy),
      prefersRanged,
      weapons: mappedActions,
      actions: mappedActions,
      position: ENEMY_SPAWN_COORDS[idx % ENEMY_SPAWN_COORDS.length],
    });
  });

  return {
    id: nodeId,
    encounterKey,
    nodeId,
    title:
      combat?.title ||
      currentNode?.encounter?.title ||
      currentNode?.title ||
      'Tactical Encounter',
    environment,
    rawEnvironment,
    terrainFeature,
    preset,
    sceneArtUrl,
    difficulty:
      combat?.difficulty || currentNode?.encounter?.difficulty || 'Moderate',
    xpReward: combat?.xpReward || currentNode?.encounter?.xpReward || 150,
    units,
  };
}

/**
 * Single-Source-of-Truth Attack Resolver wired to `src/services/dndEngine.js`:
 * - Uses `resolveWeaponAttack` for Hero & Companions (with equipped weapons + `derivedStats`)
 * - Uses monster `actions` + `rollD20Test` / `rollDiceFormula` for Enemies
 * - Applies the tactical grid's `+2 AC` Half Cover bonus (`+5 AC` Full Cover)
 * - Syncs real `hp` changes back to `character`, `companions`, and `combat.enemies`,
 *   and appends concise roll lines to `combatLog` / `rollingFeed` / `chatHistory`.
 */
export function resolveTacticalAttackWithEngine({
  attacker,
  defender,
  weapon,
  cover = 'none',
  liveMirror,
  derivedStats,
  callbacks = {},
}) {
  const {
    updateHp,
    setCompanions,
    updateCombat,
    addCondition,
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
        conditions: [],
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

    const engineResult = resolveWeaponAttack({
      character: attackerCharSheet,
      weapon: engineWeapon,
      targetEnemy: { ...targetEnemy, ac: effectiveAc },
      rollMode: 'normal',
      useDivineSmite: false,
      companionCount: livingCompanionsCount,
    });

    const dmg = engineResult.hit ? engineResult.totalDamage : 0;
    const nextEnemyHp = Math.max(0, (targetEnemy.hp ?? defender.hp ?? 0) - dmg);
    const isFatal = engineResult.hit && nextEnemyHp <= 0;

    // Sync enemy HP & combat log back to GameContext
    const nextEnemies = liveEnemies.map((e) =>
      e.instanceId === targetEnemy.instanceId || e.id === defender.id
        ? { ...e, hp: nextEnemyHp }
        : e
    );
    liveMirror.enemies = nextEnemies;

    const rollLine = `d20(${engineResult.attackRoll.natural}) + ${engineResult.attackRoll.totalMod} = ${engineResult.attackRoll.total} vs AC ${effectiveAc}${coverTag}`;
    const conciseSummary = engineResult.hit
      ? `⚔️ ${attacker.name} hits ${targetEnemy.name} with ${engineResult.weaponName}${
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
          damageType: engineWeapon.damageType || 'slashing',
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
      type: isFatal ? 'fatal_blow' : engineResult.hit ? (isHero ? 'hero_attack' : 'companion_attack') : 'miss',
      title: narrative.title,
      text: narrative.prose,
      rollText: `${engineResult.attackRoll.total} vs AC ${effectiveAc}${coverTag}${dmg > 0 ? ` · -${dmg} HP` : ''}`,
      attackerName: attacker.name,
      targetName: targetEnemy.name,
      damage: dmg,
      timestamp: Date.now(),
    };

    liveMirror.rollingFeed = [...(liveMirror.rollingFeed || []), feedEntry].slice(-30);
    liveMirror.combatLog = [...(liveMirror.combatLog || []), conciseSummary].slice(-40);

    updateCombat?.({
      enemies: nextEnemies,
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

    if (isFatal) {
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
        return norm?.id === defender.id || c?.id === defender.id || idx === defender.companionIndex;
      })
    : -1;
  const targetCompanion =
    targetCompanionIdx >= 0
      ? normalizeCompanion(liveCompanions[targetCompanionIdx], targetCompanionIdx)
      : null;

  const baseAc = isTargetPlayer
    ? derivedStats?.ac ?? defender.ac ?? 14
    : targetCompanion?.ac ?? defender.ac ?? 14;
  const targetAc = baseAc + coverAcBonus;
  const currentTargetHp = isTargetPlayer
    ? liveMirror.playerHp ?? liveCharacter.hp ?? 10
    : targetCompanion?.hp ?? defender.hp ?? 14;

  const playerConditions = liveCharacter.conditions || [];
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
  let toHitBonus = chosenAction.toHit ?? weapon?.toHit ?? 4;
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
    const dexCoverBonus = saveKey === 'dex' ? coverAcBonus : 0;
    d20 = rollDie(20);
    const saveTotal = d20 + baseSaveMod + dexCoverBonus;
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

    rollLine = `d20(${d20}) + ${toHitBonus} = ${totalAttack} vs AC ${targetAc}${coverTag}`;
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

  // Apply real HP delta to Player or Companion in GameContext
  let appliedDamage = dmg;
  if (isTargetPlayer) {
    if (dmg > 0) {
      if (
        currentTargetHp - dmg <= 0 &&
        liveCharacter.race === 'half-orc' &&
        currentTargetHp > 1
      ) {
        appliedDamage = currentTargetHp - 1;
      }
      liveMirror.playerHp = Math.max(0, currentTargetHp - appliedDamage);
      updateHp?.(-appliedDamage);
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
    weaponName: chosenAction.name || weapon?.name || 'Attack',
    rollBreakdown: `${rollLine} -> ${hit ? `${appliedDamage} dmg` : 'MISS'}`,
    summary: conciseSummary,
  };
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
