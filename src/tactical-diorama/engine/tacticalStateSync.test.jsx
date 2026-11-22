import { useState } from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { TacticalEncounter, useTacticalBattle } from '../TacticalEncounter.jsx';
import { GRID_SIZE, createCell } from './gridEngine.js';
import { spells as ALL_SPELLS } from '../../data/spells.js';
import { renderWithProviders } from '../../utils/test-utils.jsx';
import GameInterface from '../../pages/GameInterface.jsx';

vi.mock('../../services/soundService', () => ({
  default: {
    init: vi.fn(),
    play: vi.fn(),
    playVoice: vi.fn(),
    stopSpeaking: vi.fn(),
    setEnabled: vi.fn(),
    setNarrationEnabled: vi.fn(),
    startAmbient: vi.fn(),
    stopAmbient: vi.fn(),
    toggleAmbient: vi.fn(),
    subscribeAmbientState: vi.fn(() => () => {}),
  },
}));

function buildOpenTestGrid() {
  return Array.from({ length: GRID_SIZE }, (_, z) =>
    Array.from({ length: GRID_SIZE }, (_, x) => createCell(x, z, { terrain: 'cobble' }))
  );
}

describe('Tactical Combat State-Sync & Action Economy Regressions', () => {
  beforeEach(() => {
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('sets hasActed = true on cantrip or leveled spell cast, blocks second cast/attack in the same turn, decrements spellSlots, and preserves unitTurnState across parent re-renders', () => {
    const fireBolt = ALL_SPELLS.find((s) => s.id === 'fire-bolt');
    const magicMissile = ALL_SPELLS.find((s) => s.id === 'magic-missile');
    const healingWord = ALL_SPELLS.find((s) => s.id === 'healing-word');

    const spellCalls = [];
    const attackCalls = [];
    let latestBattle = null;

    function StatefulSpellHarness() {
      const [slots, setSlots] = useState({
        level1: { current: 2, max: 2 },
        level2: { current: 0, max: 0 },
        level3: { current: 0, max: 0 },
      });
      const [heroHp, setHeroHp] = useState(12);
      const [goblinHp, setGoblinHp] = useState(30);

      // Rebuilds encounter object on every parent state change (same id, no encounterKey)
      const encounter = {
        id: 'wizard_duel_1',
        title: 'Arcane Skirmish',
        grid: buildOpenTestGrid(),
        availableSpells: [fireBolt, magicMissile, healingWord],
        spellSlots: slots,
        units: [
          {
            id: 'player',
            name: 'Elara',
            team: 'ally',
            isEnemy: false,
            hp: heroHp,
            maxHp: 20,
            ac: 14,
            speed: 30,
            position: { x: 2, z: 5 },
          },
          {
            id: 'goblin_1',
            name: 'Hobgoblin Raider',
            team: 'enemy',
            isEnemy: true,
            hp: goblinHp,
            maxHp: 30,
            ac: 12,
            speed: 30,
            position: { x: 3, z: 5 },
          },
        ],
      };

      const battle = useTacticalBattle(encounter, {
        autoRunEnemyTurns: false,
        onResolveAttack: ({ attacker, defender }) => {
          attackCalls.push({ attacker: attacker.id, defender: defender.id });
          return {
            hit: true,
            damage: 4,
            summary: `${attacker.name} hits ${defender.name}`,
          };
        },
        onResolveSpell: ({ caster, spell, affectedUnits }) => {
          spellCalls.push(spell.id);
          if (spell.level > 0) {
            const sk = `level${spell.level}`;
            setSlots((prev) => ({
              ...prev,
              [sk]: { ...prev[sk], current: Math.max(0, prev[sk].current - 1) },
            }));
          }
          if (spell.type === 'heal') {
            setHeroHp((hp) => Math.min(20, hp + 5));
            return {
              kind: 'heal',
              spellId: spell.id,
              spellName: spell.name,
              castingTime: 'bonus',
              damageType: 'heal',
              hit: true,
              totalHeal: 5,
              totalDamage: 0,
              impacts: [
                {
                  unitId: caster.id,
                  unitName: caster.name,
                  isHeal: true,
                  hit: true,
                  amount: 5,
                  label: '+5 HP',
                },
              ],
              summary: 'Healed +5 HP',
            };
          }
          setGoblinHp((hp) => Math.max(0, hp - 6));
          return {
            kind: 'damage',
            spellId: spell.id,
            spellName: spell.name,
            castingTime: 'action',
            damageType: spell.damageType || 'Fire',
            hit: true,
            totalDamage: 6,
            totalHeal: 0,
            impacts: affectedUnits.map((u) => ({
              unitId: u.id,
              unitName: u.name,
              hit: true,
              amount: 6,
              label: '-6 DMG',
            })),
            summary: `${spell.name} deals 6 damage`,
          };
        },
      });

      latestBattle = battle;
      return null;
    }

    render(<StatefulSpellHarness />);

    // 1. Spend 2 movement points first -> 4 remainingMovePoints
    act(() => {
      const moved = latestBattle.moveUnit({ x: 2, z: 3 });
      expect(moved).toBe(true);
    });
    expect(latestBattle.unitTurnState.player.remainingMovePoints).toBe(4);
    expect(latestBattle.unitTurnState.player.hasActed).toBe(false);

    // 2. Cast cantrip (Fire Bolt, level 0) -> sets hasActed = true, slots unchanged (2)
    act(() => {
      const res = latestBattle.castSpell('goblin_1', fireBolt);
      expect(res).toBeTruthy();
    });
    expect(latestBattle.unitTurnState.player.hasActed).toBe(true);
    expect(latestBattle.unitTurnState.player.remainingMovePoints).toBe(4);
    expect(latestBattle.spellSlots.level1.current).toBe(2);
    expect(spellCalls).toEqual(['fire-bolt']);

    // 3. Second Action spell cast (cantrip OR leveled) and weapon attack in same turn are hard-blocked
    act(() => {
      expect(latestBattle.castSpell('goblin_1', fireBolt)).toBeNull();
      expect(latestBattle.castSpell('goblin_1', magicMissile)).toBeNull();
      expect(latestBattle.resolveAttack('goblin_1')).toBeNull();
    });
    expect(spellCalls).toEqual(['fire-bolt']);
    expect(attackCalls).toHaveLength(0);
    expect(latestBattle.spellSlots.level1.current).toBe(2);

    // 4. Bonus Action leveled spell (Healing Word, level 1) succeeds once, sets bonusUsed = true, decrements slot 2 -> 1, and parent re-render does NOT wipe unitTurnState!
    act(() => {
      const bonusRes = latestBattle.castSpell('player', healingWord);
      expect(bonusRes).toBeTruthy();
    });
    expect(spellCalls).toEqual(['fire-bolt', 'healing-word']);
    expect(latestBattle.spellSlots.level1.current).toBe(1);
    expect(latestBattle.bonusUsed).toBe(true);
    expect(latestBattle.unitTurnState.player.bonusUsed).toBe(true);
    expect(latestBattle.unitTurnState.player.hasActed).toBe(true);
    expect(latestBattle.unitTurnState.player.remainingMovePoints).toBe(4);

    // Second Bonus Action spell in same turn is hard-blocked
    act(() => {
      expect(latestBattle.castSpell('player', healingWord)).toBeNull();
    });
    expect(spellCalls).toEqual(['fire-bolt', 'healing-word']);
    expect(latestBattle.spellSlots.level1.current).toBe(1);
  });

  it('decrements character.spellSlots in GameInterface state and disables TacticalHud spell buttons when hasActed === true or slot reaches 0', async () => {
    vi.useFakeTimers();

    const activeWizardCombat = {
      schemaVersion: 2,
      state: {
        gameStarted: true,
        adventure: {
          id: 'lost-mine',
          name: 'The Lost Mine of Phandelver',
          setting: 'The Sword Coast',
        },
        currentNodeId: 'ambush_trail',
        visitedNodes: ['ambush_trail'],
        character: {
          name: 'Elara Starweaver',
          race: 'elf',
          class: 'wizard',
          hp: 24,
          maxHp: 24,
          level: 1,
          stats: {
            strength: 8,
            dexterity: 14,
            constitution: 14,
            intelligence: 16,
            wisdom: 12,
            charisma: 10,
          },
          spells: ['fire-bolt', 'magic-missile'],
          spellSlots: {
            level1: { current: 1, max: 2 },
            level2: { current: 0, max: 0 },
            level3: { current: 0, max: 0 },
          },
        },
        combat: {
          active: true,
          encounterId: 'ambush_session_1',
          title: 'Goblin Ambush',
          round: 1,
          actionUsed: false,
          bonusActionUsed: false,
          enemies: [
            {
              instanceId: 'goblin_1',
              monsterId: 'goblin',
              name: 'Goblin #1',
              hp: 40,
              maxHp: 40,
              ac: 10,
              actions: [
                {
                  name: 'Scimitar',
                  toHit: 2,
                  damageDice: '1d4',
                  damageType: 'Slashing',
                },
              ],
            },
          ],
          rollingFeed: [],
        },
        chatHistory: [
          { type: 'ai', text: 'Ambush!', timestamp: new Date().toISOString() },
        ],
        inventory: [],
        companions: [],
        settings: { soundEnabled: false, narrationEnabled: false, animationsEnabled: false },
      },
    };

    localStorage.setItem('mythicbot_game_state', JSON.stringify(activeWizardCombat));
    renderWithProviders(<GameInterface />);

    expect(screen.getByTestId('tactical-diorama-encounter')).toBeInTheDocument();

    // Open Spells tab in TacticalHud
    fireEvent.click(screen.getByTestId('tactical-tab-spells'));

    const castMagicMissileBtn = screen.getByTestId('cast-spell-magic-missile');
    const castFireBoltBtn = screen.getByTestId('cast-spell-fire-bolt');
    expect(castMagicMissileBtn).not.toBeDisabled();
    expect(castFireBoltBtn).not.toBeDisabled();

    // Cast Level 1 Magic Missile -> spends last Lv1 slot (1 -> 0) and sets hasActed = true
    fireEvent.click(castMagicMissileBtn);

    // Both Magic Missile and Fire Bolt buttons are immediately disabled in TacticalHud
    expect(screen.getByTestId('cast-spell-magic-missile')).toBeDisabled();
    expect(screen.getByTestId('select-spell-magic-missile')).toBeDisabled();
    expect(screen.getByTestId('cast-spell-fire-bolt')).toBeDisabled();
    expect(screen.getByTestId('select-spell-fire-bolt')).toBeDisabled();

    // Verify character.spellSlots.level1.current decremented to 0 in persisted GameContext state
    const savedAfterCast = JSON.parse(localStorage.getItem('mythicbot_game_state'));
    expect(savedAfterCast.state.character.spellSlots.level1.current).toBe(0);

    // Switch to Attack tab -> melee & ranged weapon buttons are also disabled because hasActed === true
    fireEvent.click(screen.getByTestId('tactical-tab-attack'));
    expect(screen.getByTestId('tactical-mode-melee')).toBeDisabled();
    expect(screen.getByTestId('tactical-mode-ranged')).toBeDisabled();

    // End Party Turn -> advance through 1 enemy's ~500ms turn -> Round 2 Party Turn
    fireEvent.click(screen.getByRole('button', { name: /end party turn/i }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1500);
    });

    // Back to Party Turn (Round 2): cantrip Fire Bolt is ready again (1/turn), while 0-slot Magic Missile stays disabled!
    fireEvent.click(screen.getByTestId('tactical-tab-spells'));
    expect(screen.getByTestId('cast-spell-fire-bolt')).not.toBeDisabled();
    expect(screen.getByTestId('cast-spell-magic-missile')).toBeDisabled();
    expect(screen.getByTestId('select-spell-magic-missile')).toBeDisabled();
  });

  it('executes at most 1 attack per living enemy during Enemy Phase even when HP props and callbacks update mid-sequence, then increments round by 1 and returns to Party Turn', async () => {
    vi.useFakeTimers();

    const attacksByEnemy = {};
    let totalEnemyAttacks = 0;
    const roundStarts = [];

    function MultiEnemyParentWrapper() {
      const [playerHp, setPlayerHp] = useState(45);
      const [compHp, setCompHp] = useState(35);

      const multiActions = [
        { id: 'multi', name: 'Multiattack Scimitars', type: 'melee', range: 5, toHit: 6, damage: '1d6+2' },
        { id: 'bite', name: 'Jagged Bite', type: 'melee', range: 5, toHit: 5, damage: '1d4+2' },
        { id: 'bow', name: 'Shortbow', type: 'ranged', range: 80, toHit: 5, damage: '1d6+2' },
      ];

      // New encounter object AND fresh inline callback closures created on every HP update
      const encounter = {
        id: 'ambush_chamber_n3',
        title: 'Goblin Warband',
        grid: buildOpenTestGrid(),
        units: [
          {
            id: 'player',
            name: 'Kaelen',
            team: 'ally',
            isEnemy: false,
            hp: playerHp,
            maxHp: 45,
            ac: 12,
            position: { x: 2, z: 5 },
          },
          {
            id: 'comp_1',
            name: 'Aelar',
            team: 'ally',
            isEnemy: false,
            hp: compHp,
            maxHp: 35,
            ac: 12,
            position: { x: 2, z: 6 },
          },
          {
            id: 'enemy_1',
            name: 'Goblin Raider #1',
            team: 'enemy',
            isEnemy: true,
            hp: 10,
            maxHp: 10,
            ac: 13,
            weapons: multiActions,
            actions: multiActions,
            position: { x: 4, z: 5 },
          },
          {
            id: 'enemy_2',
            name: 'Goblin Raider #2',
            team: 'enemy',
            isEnemy: true,
            hp: 10,
            maxHp: 10,
            ac: 13,
            weapons: multiActions,
            actions: multiActions,
            position: { x: 5, z: 6 },
          },
          {
            id: 'enemy_3',
            name: 'Goblin Raider #3',
            team: 'enemy',
            isEnemy: true,
            hp: 10,
            maxHp: 10,
            ac: 13,
            weapons: multiActions,
            actions: multiActions,
            position: { x: 6, z: 5 },
          },
          {
            id: 'enemy_dead',
            name: 'Slain Goblin #4',
            team: 'enemy',
            isEnemy: true,
            hp: 0,
            maxHp: 10,
            ac: 13,
            weapons: multiActions,
            actions: multiActions,
            position: { x: 4, z: 6 },
          },
        ],
      };

      return (
        <TacticalEncounter
          encounter={encounter}
          onResolveAttack={({ attacker, defender }) => {
            if (attacker.isEnemy) {
              totalEnemyAttacks += 1;
              attacksByEnemy[attacker.id] = (attacksByEnemy[attacker.id] || 0) + 1;
              if (defender.id === 'player') {
                setPlayerHp((hp) => Math.max(0, hp - 5));
              } else {
                setCompHp((hp) => Math.max(0, hp - 5));
              }
            }
            return {
              hit: true,
              damage: 5,
              summary: `${attacker.name} hits ${defender.name} for 5 dmg!`,
            };
          }}
          onRoundStart={({ nextRound }) => {
            roundStarts.push(nextRound);
          }}
        />
      );
    }

    render(<MultiEnemyParentWrapper />);

    expect(screen.getByText(/Round 1 · Party Turn/i)).toBeInTheDocument();

    // Trigger Enemy Phase with N = 3 living enemies (+ 1 dead enemy)
    fireEvent.click(screen.getByRole('button', { name: /end party turn/i }));

    // Advance plenty of virtual time (5000ms >> 3 * 500ms) to ensure no re-entrant loop can hide
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });

    // Strictly 1 attack per living enemy (3 total), 0 for dead enemy, never re-triggered
    expect(totalEnemyAttacks).toBe(3);
    expect(attacksByEnemy).toEqual({
      enemy_1: 1,
      enemy_2: 1,
      enemy_3: 1,
    });
    expect(attacksByEnemy.enemy_dead).toBeUndefined();

    // Incremented round by 1 -> Round 2 Party Turn
    expect(roundStarts).toEqual([2]);
    expect(screen.getByText(/Round 2 · Party Turn/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /end party turn/i })).not.toBeDisabled();
  });

  it('stops attacking downed (0 HP) allies via live stateRef when the last standing hero drops to 0 HP mid-phase', async () => {
    vi.useFakeTimers();

    const enemyAttacks = [];

    function DownedHeroGuardWrapper() {
      const [heroHp, setHeroHp] = useState(4);

      const encounter = {
        id: 'solo_downed_guard',
        enableDeathSaves: true,
        grid: buildOpenTestGrid(),
        units: [
          {
            id: 'player',
            name: 'Kaelen',
            team: 'ally',
            isEnemy: false,
            hp: heroHp,
            maxHp: 20,
            ac: 10,
            position: { x: 2, z: 5 },
          },
          {
            id: 'gob_1',
            name: 'Goblin #1',
            team: 'enemy',
            isEnemy: true,
            hp: 10,
            maxHp: 10,
            ac: 13,
            position: { x: 3, z: 5 },
          },
          {
            id: 'gob_2',
            name: 'Goblin #2',
            team: 'enemy',
            isEnemy: true,
            hp: 10,
            maxHp: 10,
            ac: 13,
            position: { x: 3, z: 6 },
          },
          {
            id: 'gob_3',
            name: 'Goblin #3',
            team: 'enemy',
            isEnemy: true,
            hp: 10,
            maxHp: 10,
            ac: 13,
            position: { x: 4, z: 5 },
          },
        ],
      };

      return (
        <TacticalEncounter
          encounter={encounter}
          onResolveAttack={({ attacker, defender }) => {
            enemyAttacks.push({ attacker: attacker.id, defenderHpAtCall: defender.hp });
            setHeroHp(0);
            return {
              hit: true,
              damage: 6,
              summary: `${attacker.name} drops ${defender.name} to 0 HP!`,
            };
          }}
        />
      );
    }

    render(<DownedHeroGuardWrapper />);
    fireEvent.click(screen.getByRole('button', { name: /end party turn/i }));

    await act(async () => {
      await vi.advanceTimersByTimeAsync(4000);
    });

    // Goblin #1 downs Hero to 0 HP; Goblins #2 and #3 see 0 HP via stateRef and do NOT pile onto the unconscious Hero
    expect(enemyAttacks).toHaveLength(1);
    expect(enemyAttacks[0].attacker).toBe('gob_1');
    expect(screen.getByText(/Round 2 · Party Turn/i)).toBeInTheDocument();
    expect(screen.getByTestId('tactical-death-save-panel')).toBeInTheDocument();
  });
});
