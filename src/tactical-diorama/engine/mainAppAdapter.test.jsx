import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  NODE_SCENE_PRESETS,
  buildTacticalEncounterFromGameState,
  resolveTacticalAttackWithEngine,
  dispatchTacticalBattleComplete,
} from './mainAppAdapter.js';
import { calculateCharacterDerivedStats } from '../../services/dndEngine.js';

describe('mainAppAdapter Bridge Contracts', () => {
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
        companions: [{ id: 'comp_1', name: 'Elara Starweaver', race: 'elf', class: 'wizard', hp: 16, maxHp: 16, ac: 13 }],
        equippedItems,
        inventory: [],
        combat: {
          active: true,
          title: 'Cragmaw Road Ambushers',
          xpReward: 200,
          enemies: [
            { instanceId: 'gob_1', monsterId: 'goblin', name: 'Cragmaw Goblin #1', hp: 7, maxHp: 7, ac: 15 },
            { instanceId: 'boss_1', monsterId: 'black-spider', name: 'Nezznar the Black Spider', hp: 33, maxHp: 33, ac: 14 },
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

    const playerUnit = encounter.units.find((u) => u.id === 'player');
    const compUnit = encounter.units.find((u) => u.id === 'comp_1');
    const goblinUnit = encounter.units.find((u) => u.id === 'gob_1');
    const bossUnit = encounter.units.find((u) => u.id === 'boss_1');

    expect(playerUnit.portrait).toContain('images/kaelen_dawnshield.png');
    // +1 Longsword: PB(+2) + STR(+3) + Item(+1) = +6 to hit
    expect(playerUnit.weapons[0].toHit).toBe(6);

    expect(compUnit.portrait).toContain('images/elara_starweaver.png');
    expect(goblinUnit.isBossMedallion).toBe(false);
    expect(goblinUnit.portrait).toBeNull();
    expect(bossUnit.isBossMedallion).toBe(true);
    expect(bossUnit.portrait).toContain('images/nezznar_black_spider.png');
  });

  it('applies +2 AC half-cover via dndEngine.resolveWeaponAttack and syncs HP & logs to GameContext', () => {
    // Force rollDie(20) = 10 -> totalAttack = 10 + 5 = 15
    // Against Goblin base AC 14: 15 hits with no cover, but MISSES with +2 Half Cover (AC 16)!
    vi.spyOn(Math, 'random').mockReturnValue(0.47); // floor(0.47 * 20) + 1 = 10

    const hero = {
      name: 'Kaelen',
      race: 'human',
      class: 'fighter',
      level: 1,
      hp: 14,
      maxHp: 14,
      stats: { strength: 16, dexterity: 12, constitution: 14, intelligence: 10, wisdom: 10, charisma: 10 },
    };
    const derived = calculateCharacterDerivedStats(hero, null, null, []);
    const updateCombat = vi.fn();
    const addChatMessage = vi.fn();

    const liveMirror = {
      character: hero,
      playerHp: 14,
      companions: [],
      enemies: [{ instanceId: 'gob_1', monsterId: 'goblin', name: 'Goblin #1', hp: 7, maxHp: 7, ac: 14 }],
      rollingFeed: [],
      combatLog: [],
    };

    const attacker = { id: 'player', name: 'Kaelen', isEnemy: false };
    const defender = { id: 'gob_1', name: 'Goblin #1', isEnemy: true, ac: 14, hp: 7, maxHp: 7 };
    const weapon = {
      id: 'longsword',
      name: 'Longsword',
      type: 'melee',
      rawWeapon: { name: 'Longsword', damageDice: '1d8', damageType: 'Slashing', properties: [] },
    };

    // 1. Half Cover (+2 AC -> target AC 16): roll 15 misses!
    const missRes = resolveTacticalAttackWithEngine({
      attacker,
      defender,
      weapon,
      cover: 'half',
      liveMirror,
      derivedStats: derived,
      callbacks: { updateCombat, addChatMessage },
    });
    expect(missRes.targetAc).toBe(16);
    expect(missRes.hit).toBe(false);
    expect(liveMirror.enemies[0].hp).toBe(7);

    // 2. Clear LOS (no cover -> target AC 14): same roll 15 hits and syncs enemy HP!
    const hitRes = resolveTacticalAttackWithEngine({
      attacker,
      defender,
      weapon,
      cover: 'none',
      liveMirror,
      derivedStats: derived,
      callbacks: { updateCombat, addChatMessage },
    });
    expect(hitRes.targetAc).toBe(14);
    expect(hitRes.hit).toBe(true);
    expect(hitRes.damage).toBeGreaterThan(0);
    expect(liveMirror.enemies[0].hp).toBe(7 - hitRes.damage);
    expect(updateCombat).toHaveBeenCalled();
    expect(addChatMessage).toHaveBeenCalled();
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

    // Defeat opens DefeatModal without calling endCombat or corrupting save state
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
