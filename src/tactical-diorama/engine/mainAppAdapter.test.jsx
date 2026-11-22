import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  NODE_SCENE_PRESETS,
  buildTacticalEncounterFromGameState,
  resolveTacticalAttackWithEngine,
  resolveTacticalSpellWithEngine,
  resolveTacticalConsumableWithEngine,
  resolveTacticalFeatureWithEngine,
  resolveTacticalDeathSaveWithEngine,
  dispatchTacticalBattleComplete,
  parseSpellTacticalProfile,
  getAffectedSpellTiles,
} from './mainAppAdapter.js';
import { GRID_SIZE, createCell } from './gridEngine.js';
import { calculateCharacterDerivedStats } from '../../services/dndEngine.js';
import { spells as ALL_SPELLS } from '../../data/spells.js';
import { TacticalEncounter } from '../TacticalEncounter.jsx';

describe('mainAppAdapter Bridge & Full 5e Action Economy Contracts', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('resolves GitHub Pages asset URLs, NODE_SCENE_PRESETS, sceneArtUrl, and Boss portrait medallions', () => {
    const hero = {
      name: 'Kaelen Dawnshield',
      race: 'human',
      class: 'fighter',
      level: 2,
      hp: 20,
      maxHp: 20,
      stats: {
        strength: 16,
        dexterity: 14,
        constitution: 14,
        intelligence: 10,
        wisdom: 12,
        charisma: 10,
      },
    };
    const equippedItems = [
      {
        id: 'longsword-plus-1',
        name: '+1 Longsword (Talon)',
        category: 'weapon',
        damageDice: '1d8',
        attackBonus: 1,
        damageBonus: 1,
        damageType: 'slashing',
        properties: ['versatile', 'magical'],
      },
    ];
    const derived = calculateCharacterDerivedStats(hero, null, null, equippedItems);

    const ambushNode = {
      id: 'ambush_trail',
      title: '1. Triboar Trail — Goblin Ambush',
      environment: 'forest',
      encounter: {
        title: 'Cragmaw Road Ambushers',
        terrainFeature: 'Dense Briar Embankment',
      },
    };

    const encounter = buildTacticalEncounterFromGameState({
      state: {
        character: hero,
        companions: [
          {
            id: 'comp_1',
            name: 'Elara Starweaver',
            race: 'elf',
            class: 'wizard',
            hp: 16,
            maxHp: 16,
            ac: 13,
          },
        ],
        equippedItems,
        inventory: [
          {
            id: 'potion-healing',
            name: 'Potion of Healing',
            type: 'consumable',
            healDice: '2d4+2',
            quantity: 2,
          },
        ],
        combat: {
          active: true,
          title: 'Cragmaw Road Ambushers',
          xpReward: 200,
          enemies: [
            {
              instanceId: 'gob_1',
              monsterId: 'goblin',
              name: 'Cragmaw Goblin #1',
              hp: 7,
              maxHp: 7,
              ac: 15,
            },
            {
              instanceId: 'boss_1',
              monsterId: 'black-spider',
              name: 'Nezznar the Black Spider',
              hp: 33,
              maxHp: 33,
              ac: 14,
            },
          ],
        },
      },
      currentNode: ambushNode,
      currentNodeId: 'ambush_trail',
      derivedStats: derived,
    });

    expect(NODE_SCENE_PRESETS.ambush_trail).toBe('triboar_ambush');
    expect(encounter.preset).toBe('triboar_ambush');
    expect(encounter.sceneArtUrl).toContain('images/scenes/lost-mine/ambush_trail.png');
    expect(encounter.enableDeathSaves).toBe(true);
    expect(encounter.consumables).toHaveLength(1);
    expect(encounter.classFeatures.some((f) => f.id === 'second-wind')).toBe(true);
    expect(encounter.classFeatures.some((f) => f.id === 'action-surge')).toBe(true);

    const playerUnit = encounter.units.find((u) => u.id === 'player');
    const compUnit = encounter.units.find((u) => u.id === 'comp_1');
    const goblinUnit = encounter.units.find((u) => u.id === 'gob_1');
    const bossUnit = encounter.units.find((u) => u.id === 'boss_1');

    expect(playerUnit.portrait).toContain('images/kaelen_dawnshield.png');
    expect(playerUnit.weapons[0].toHit).toBe(6);

    expect(compUnit.portrait).toContain('images/elara_starweaver.png');
    expect(goblinUnit.isBossMedallion).toBe(false);
    expect(goblinUnit.portrait).toBeNull();
    expect(bossUnit.isBossMedallion).toBe(true);
    expect(bossUnit.portrait).toContain('images/nezznar_black_spider.png');
  });

  it('applies +2 AC half-cover and Paladin Divine Smite spell slot deduction via resolveWeaponAttack', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.47); // d20 = 10

    const hero = {
      name: 'Kaelen',
      race: 'human',
      class: 'paladin',
      level: 2,
      hp: 18,
      maxHp: 18,
      stats: {
        strength: 16,
        dexterity: 12,
        constitution: 14,
        intelligence: 10,
        wisdom: 10,
        charisma: 14,
      },
      spellSlots: {
        level1: { current: 2, max: 2 },
        level2: { current: 0, max: 0 },
        level3: { current: 0, max: 0 },
      },
    };
    const derived = calculateCharacterDerivedStats(hero, null, null, []);
    const updateCombat = vi.fn();
    const consumeSpellSlot = vi.fn();
    const addChatMessage = vi.fn();

    const liveMirror = {
      character: hero,
      playerHp: 18,
      spellSlots: hero.spellSlots,
      companions: [],
      enemies: [
        { instanceId: 'gob_1', monsterId: 'goblin', name: 'Goblin #1', hp: 25, maxHp: 25, ac: 14 },
      ],
      rollingFeed: [],
      combatLog: [],
    };

    const attacker = { id: 'player', name: 'Kaelen', isEnemy: false };
    const defender = { id: 'gob_1', name: 'Goblin #1', isEnemy: true, ac: 14, hp: 25, maxHp: 25 };
    const weapon = {
      id: 'longsword',
      name: 'Longsword',
      type: 'melee',
      rawWeapon: { name: 'Longsword', damageDice: '1d8', damageType: 'Slashing', properties: [] },
    };

    // 1. Half Cover (+2 AC -> AC 16): roll 15 misses, so Divine Smite does NOT waste a spell slot!
    const missRes = resolveTacticalAttackWithEngine({
      attacker,
      defender,
      weapon,
      cover: 'half',
      useDivineSmite: true,
      liveMirror,
      derivedStats: derived,
      callbacks: { updateCombat, consumeSpellSlot, addChatMessage },
    });
    expect(missRes.targetAc).toBe(16);
    expect(missRes.hit).toBe(false);
    expect(consumeSpellSlot).not.toHaveBeenCalled();

    // 2. Clear LOS (AC 14) with Divine Smite: hits, deals extra 2d8 Radiant, and deducts 1 Lv1 slot!
    const hitRes = resolveTacticalAttackWithEngine({
      attacker,
      defender,
      weapon,
      cover: 'none',
      useDivineSmite: true,
      liveMirror,
      derivedStats: derived,
      callbacks: { updateCombat, consumeSpellSlot, addChatMessage },
    });
    expect(hitRes.hit).toBe(true);
    expect(hitRes.smiteConsumedSlot).toBe(1);
    expect(consumeSpellSlot).toHaveBeenCalledWith(1);
    expect(liveMirror.spellSlots.level1.current).toBe(1);
    expect(hitRes.damage).toBeGreaterThan(8);
  });

  it('resolves spatial AoE Fireball, Bonus Action Healing Word revival, and Shield condition via resolveSpellCast', () => {
    const grid = Array.from({ length: GRID_SIZE }, (_, z) =>
      Array.from({ length: GRID_SIZE }, (_, x) => createCell(x, z))
    );
    const fireball = ALL_SPELLS.find((s) => s.id === 'fireball');
    const healingWord = ALL_SPELLS.find((s) => s.id === 'healing-word');
    const shieldSpell = ALL_SPELLS.find((s) => s.id === 'shield');

    const fbProfile = parseSpellTacticalProfile(fireball);
    expect(fbProfile.isAoE).toBe(true);
    expect(fbProfile.rangeFeet).toBe(150);
    expect(fbProfile.aoeRadiusFeet).toBe(20);

    const aoeTiles = getAffectedSpellTiles(grid, { x: 1, z: 6 }, { x: 7, z: 5 }, fbProfile);
    expect(aoeTiles.length).toBeGreaterThan(20);

    const consumeSpellSlot = vi.fn();
    const updateCombat = vi.fn();
    const updateHp = vi.fn();
    const addCondition = vi.fn();
    const setCompanions = vi.fn();

    const wizard = {
      name: 'Elara',
      class: 'wizard',
      level: 5,
      hp: 26,
      maxHp: 26,
      stats: { strength: 8, dexterity: 14, constitution: 14, intelligence: 18, wisdom: 12, charisma: 10 },
      spellSlots: {
        level1: { current: 4, max: 4 },
        level2: { current: 3, max: 3 },
        level3: { current: 2, max: 2 },
      },
      conditions: [],
    };

    const liveMirror = {
      character: wizard,
      playerHp: 26,
      spellSlots: wizard.spellSlots,
      companions: [
        { id: 'comp_1', name: 'Garrick', class: 'fighter', hp: 0, maxHp: 22, isDead: true },
      ],
      enemies: [
        { instanceId: 'gob_1', name: 'Goblin #1', hp: 12, maxHp: 12, ac: 14, saves: { dex: 2 } },
        { instanceId: 'gob_2', name: 'Goblin #2', hp: 12, maxHp: 12, ac: 14, saves: { dex: 2 } },
      ],
      rollingFeed: [],
      combatLog: [],
    };

    // 1. AoE Fireball hits both goblins inside the template and deducts Lv3 slot
    const fbRes = resolveTacticalSpellWithEngine({
      caster: { id: 'player', name: 'Elara' },
      spell: fireball,
      targetTile: { x: 7, z: 5 },
      aoeTiles,
      affectedUnits: [
        { id: 'gob_1', name: 'Goblin #1', isEnemy: true, hp: 12 },
        { id: 'gob_2', name: 'Goblin #2', isEnemy: true, hp: 12 },
      ],
      liveMirror,
      callbacks: { consumeSpellSlot, updateCombat },
    });

    expect(fbRes.kind).toBe('damage');
    expect(fbRes.impacts).toHaveLength(2);
    expect(consumeSpellSlot).toHaveBeenCalledWith(3);
    expect(liveMirror.spellSlots.level3.current).toBe(1);
    expect(liveMirror.enemies[0].hp).toBeLessThan(12);
    expect(liveMirror.enemies[1].hp).toBeLessThan(12);

    // 2. Bonus Action Healing Word revives downed companion Garrick (0 -> >0 HP) and deducts Lv1 slot
    const hwRes = resolveTacticalSpellWithEngine({
      caster: { id: 'player', name: 'Elara' },
      spell: healingWord,
      targetTile: { x: 2, z: 5 },
      affectedUnits: [{ id: 'comp_1', companionIndex: 0, name: 'Garrick', isEnemy: false, hp: 0 }],
      liveMirror,
      callbacks: { consumeSpellSlot, setCompanions, updateCombat, updateHp },
    });

    expect(hwRes.kind).toBe('heal');
    expect(hwRes.castingTime).toBe('bonus');
    expect(consumeSpellSlot).toHaveBeenCalledWith(1);
    expect(setCompanions).toHaveBeenCalled();
    expect(liveMirror.companions[0].hp).toBeGreaterThan(0);
    expect(liveMirror.companions[0].isDead).toBe(false);

    // 3. Shield applies 'shielded' condition
    const shRes = resolveTacticalSpellWithEngine({
      caster: { id: 'player', name: 'Elara' },
      spell: shieldSpell,
      targetTile: { x: 1, z: 6 },
      affectedUnits: [{ id: 'player', name: 'Elara', isEnemy: false, hp: 26 }],
      liveMirror,
      callbacks: { consumeSpellSlot, addCondition, updateCombat },
    });
    expect(shRes.conditionAdded).toBe('shielded');
    expect(addCondition).toHaveBeenCalledWith('shielded');
  });

  it('handles Bonus Action Potions (self & adjacent 0 HP Hero revival), Dodge, Fighter features, and Death Saves', () => {
    const updateHp = vi.fn();
    const removeInventoryItem = vi.fn();
    const addInventoryItem = vi.fn();
    const removeCondition = vi.fn();
    const addCondition = vi.fn();
    const setDeathSaves = vi.fn();
    const updateCombat = vi.fn();

    const liveMirror = {
      character: {
        name: 'Kaelen',
        class: 'fighter',
        level: 2,
        hp: 0,
        maxHp: 20,
        conditions: ['unconscious'],
        deathSaves: { successes: 1, failures: 2 },
      },
      playerHp: 0,
      deathSaves: { successes: 1, failures: 2 },
      inventory: [
        { id: 'pot_1', name: 'Potion of Healing', healDice: '2d4+2', quantity: 2 },
      ],
      companions: [{ id: 'comp_1', name: 'Aelar', hp: 16, maxHp: 18 }],
      enemies: [],
      featureCooldowns: {},
      rollingFeed: [],
      combatLog: [],
    };

    // 1. Companion administers potion to 0 HP Hero -> revives Hero, resets deathSaves, decrements quantity 2 -> 1
    const potRes = resolveTacticalConsumableWithEngine({
      actor: { id: 'comp_1', name: 'Aelar', isEnemy: false },
      targetUnit: { id: 'player', name: 'Kaelen', isEnemy: false, hp: 0, maxHp: 20 },
      item: liveMirror.inventory[0],
      liveMirror,
      callbacks: {
        updateHp,
        removeInventoryItem,
        addInventoryItem,
        removeCondition,
        setDeathSaves,
        updateCombat,
      },
    });
    expect(potRes.revivedFromZero).toBe(true);
    expect(potRes.totalHeal).toBeGreaterThanOrEqual(4);
    expect(removeCondition).toHaveBeenCalledWith('unconscious');
    expect(setDeathSaves).toHaveBeenCalledWith({ successes: 0, failures: 0 });
    expect(addInventoryItem).toHaveBeenCalledWith(expect.objectContaining({ quantity: 1 }));

    // 2. Dodge applies 'dodging'; Action Surge enforces 4-round cooldown
    const dodgeRes = resolveTacticalFeatureWithEngine({
      actor: { id: 'player', name: 'Kaelen' },
      feature: { id: 'dodge', name: 'Dodge', actionType: 'action' },
      roundNumber: 1,
      liveMirror,
      callbacks: { addCondition, updateCombat },
    });
    expect(dodgeRes.conditionAdded).toBe('dodging');
    expect(addCondition).toHaveBeenCalledWith('dodging');

    const surgeFeature = {
      id: 'action-surge',
      featKey: 'action_surge',
      name: 'Action Surge',
      actionType: 'free',
    };
    const surgeR1 = resolveTacticalFeatureWithEngine({
      actor: { id: 'player', name: 'Kaelen' },
      feature: surgeFeature,
      roundNumber: 1,
      liveMirror,
      callbacks: { updateCombat },
    });
    expect(surgeR1.refreshAction).toBe(true);
    expect(liveMirror.featureCooldowns.action_surge).toBe(1);

    // Blocked on Round 3 (< 4 rounds), available again on Round 5
    const surgeR3 = resolveTacticalFeatureWithEngine({
      actor: { id: 'player', name: 'Kaelen' },
      feature: surgeFeature,
      roundNumber: 3,
      liveMirror,
      callbacks: { updateCombat },
    });
    expect(surgeR3).toBeNull();

    const surgeR5 = resolveTacticalFeatureWithEngine({
      actor: { id: 'player', name: 'Kaelen' },
      feature: surgeFeature,
      roundNumber: 5,
      liveMirror,
      callbacks: { updateCombat },
    });
    expect(surgeR5.refreshAction).toBe(true);

    // 3. Death Save Natural 20 revives to 1 HP; Natural 1 at 2 failures causes Mortal Defeat
    liveMirror.playerHp = 0;
    liveMirror.deathSaves = { successes: 0, failures: 1 };
    const dsNat20 = resolveTacticalDeathSaveWithEngine({
      liveMirror,
      rollOverride: 20,
      callbacks: { updateHp, setDeathSaves, removeCondition, updateCombat },
    });
    expect(dsNat20.revived).toBe(true);
    expect(liveMirror.playerHp).toBe(1);

    liveMirror.playerHp = 0;
    liveMirror.deathSaves = { successes: 0, failures: 1 };
    const dsNat1 = resolveTacticalDeathSaveWithEngine({
      liveMirror,
      rollOverride: 1,
      callbacks: { updateHp, setDeathSaves, removeCondition, updateCombat },
    });
    expect(dsNat1.dead).toBe(true);
    expect(dsNat1.deathSaves.failures).toBe(3);
  });

  it('renders 5-tab Action Box (Move, Attack, Spells, Items, Skills), Action/Bonus pips, and 0 HP Death Save UI', () => {
    const downedEncounter = {
      id: 'test_crypt',
      environment: 'crypt',
      enableDeathSaves: true,
      deathSaves: { successes: 1, failures: 1 },
      availableSpells: [ALL_SPELLS.find((s) => s.id === 'fireball')],
      spellSlots: {
        level1: { current: 2, max: 2 },
        level2: { current: 0, max: 0 },
        level3: { current: 1, max: 1 },
      },
      consumables: [
        { id: 'pot_1', name: 'Potion of Healing', healDice: '2d4+2', quantity: 2 },
      ],
      classFeatures: [
        {
          id: 'second-wind',
          featKey: 'second_wind',
          name: 'Second Wind',
          actionType: 'bonus',
          description: 'Recover 1d10 + level HP.',
        },
      ],
      units: [
        { id: 'player', name: 'Kaelen', team: 'ally', isEnemy: false, hp: 0, maxHp: 20, ac: 16 },
        { id: 'comp_1', name: 'Aelar', team: 'ally', isEnemy: false, hp: 18, maxHp: 18, ac: 15 },
        { id: 'skel_1', name: 'Skeleton #1', team: 'enemy', isEnemy: true, hp: 13, maxHp: 13, ac: 13 },
      ],
    };

    render(<TacticalEncounter encounter={downedEncounter} />);

    // 5 Action Box Tabs present
    expect(screen.getByTestId('tactical-tab-move')).toBeTruthy();
    expect(screen.getByTestId('tactical-tab-attack')).toBeTruthy();
    expect(screen.getByTestId('tactical-tab-spells')).toBeTruthy();
    expect(screen.getByTestId('tactical-tab-items')).toBeTruthy();
    expect(screen.getByTestId('tactical-tab-skills')).toBeTruthy();

    // 0 HP Death Save panel & Roll button visible
    expect(screen.getByTestId('tactical-death-save-panel')).toBeTruthy();
    expect(screen.getByTestId('tactical-roll-death-save')).toBeTruthy();

    // Switch to Skills tab -> Dodge & Second Wind rendered
    fireEvent.click(screen.getByTestId('tactical-tab-skills'));
    expect(screen.getByTestId('tactical-skill-dodge')).toBeTruthy();
    expect(screen.getByTestId('tactical-skill-second-wind')).toBeTruthy();
  });

  it('dispatches Boss Victory (XP, Gold, markNodeDefeated, completeAdventure, VictoryModal) and Defeat cleanly', () => {
    const callbacks = {
      gainXp: vi.fn(),
      updateGold: vi.fn(),
      updateHp: vi.fn(),
      removeCondition: vi.fn(),
      setDeathSaves: vi.fn(),
      addInventoryItem: vi.fn(),
      markNodeDefeated: vi.fn(),
      completeAdventure: vi.fn(),
      endCombat: vi.fn(),
      addChatMessage: vi.fn(),
      setIsVictoryModalOpen: vi.fn(),
      setIsDefeatModalOpen: vi.fn(),
      setDefeatCause: vi.fn(),
      soundService: { play: vi.fn(), playVoice: vi.fn() },
    };

    dispatchTacticalBattleComplete({
      outcome: 'victory',
      state: {
        character: { name: 'Kaelen', hp: 8, maxHp: 20 },
        combat: { title: 'Sanctum of the Black Spider', difficulty: 'Boss', xpReward: 450 },
        settings: { soundEnabled: true, narrationEnabled: true },
      },
      activeAdventure: { id: 'lost-mine', name: 'The Lost Mine of Phandelver' },
      currentNode: { id: 'black_spider_sanctum', type: 'boss', title: 'Sanctum' },
      callbacks,
    });

    expect(callbacks.gainXp).toHaveBeenCalledWith(450);
    expect(callbacks.updateGold).toHaveBeenCalledWith(90);
    expect(callbacks.markNodeDefeated).toHaveBeenCalledWith('black_spider_sanctum');
    expect(callbacks.endCombat).toHaveBeenCalled();
    expect(callbacks.completeAdventure).toHaveBeenCalledWith('lost-mine');
    expect(callbacks.setIsVictoryModalOpen).toHaveBeenCalledWith(true);

    const defeatCallbacks = {
      endCombat: vi.fn(),
      setIsDefeatModalOpen: vi.fn(),
      setDefeatCause: vi.fn(),
      soundService: { play: vi.fn(), playVoice: vi.fn() },
    };
    dispatchTacticalBattleComplete({
      outcome: 'defeat',
      state: {
        character: { name: 'Kaelen', hp: 0, maxHp: 20 },
        combat: { title: 'Goblin Ambush' },
      },
      activeAdventure: { id: 'lost-mine' },
      currentNode: { id: 'ambush_trail', title: 'Ambush Trail' },
      callbacks: defeatCallbacks,
    });

    expect(defeatCallbacks.setIsDefeatModalOpen).toHaveBeenCalledWith(true);
    expect(defeatCallbacks.endCombat).not.toHaveBeenCalled();
  });
});
