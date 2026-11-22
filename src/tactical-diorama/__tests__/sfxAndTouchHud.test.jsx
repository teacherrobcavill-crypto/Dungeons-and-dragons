import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { TacticalEncounter } from '../TacticalEncounter.jsx';
import { GRID_SIZE, createCell } from '../engine/gridEngine.js';
import { TACTICAL_SFX_MUTE_KEY, resetCombatAudioForTests } from '../audio/combatAudio.js';
import { useTacticalBattle } from '../engine/tacticalController.js';
import { TacticalHud } from '../ui/TacticalHud.jsx';

function buildOpenGrid() {
  return Array.from({ length: GRID_SIZE }, (_, z) =>
    Array.from({ length: GRID_SIZE }, (_, x) =>
      createCell(x, z, { terrain: x === 4 && z === 5 ? 'briar' : 'cobble' })
    )
  );
}

describe('SFX Mute Button & HUD Touch Confirm Pill Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    resetCombatAudioForTests();
  });

  it('toggles and persists mute state from the board & HUD speaker buttons', () => {
    render(<TacticalEncounter />);

    const boardMuteBtn = screen.getByTestId('tactical-sfx-mute-toggle');
    const hudMuteBtn = screen.getByTestId('tactical-hud-mute-toggle');
    expect(boardMuteBtn).toHaveAttribute('aria-pressed', 'false');
    expect(hudMuteBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(boardMuteBtn);
    expect(boardMuteBtn).toHaveAttribute('aria-pressed', 'true');
    expect(hudMuteBtn).toHaveAttribute('aria-pressed', 'true');
    expect(localStorage.getItem(TACTICAL_SFX_MUTE_KEY)).toBe('true');

    fireEvent.click(hudMuteBtn);
    expect(boardMuteBtn).toHaveAttribute('aria-pressed', 'false');
    expect(localStorage.getItem(TACTICAL_SFX_MUTE_KEY)).toBe('false');
  });

  it('renders the Confirm / Cancel pill on 1st touch tap and executes move on Confirm (or clears on Cancel / tab switch)', () => {
    let battleApi = null;

    function TouchHudHarness() {
      const battle = useTacticalBattle(
        {
          id: 'touch_hud_harness',
          grid: buildOpenGrid(),
          units: [
            {
              id: 'player',
              name: 'Kaelen',
              team: 'ally',
              isEnemy: false,
              hp: 20,
              maxHp: 20,
              ac: 16,
              speed: 30,
              position: { x: 2, z: 5 },
            },
            {
              id: 'goblin_2',
              name: 'Goblin #2',
              team: 'enemy',
              isEnemy: true,
              hp: 10,
              maxHp: 10,
              ac: 13,
              position: { x: 4, z: 5 },
            },
          ],
        },
        { autoRunEnemyTurns: false }
      );
      battleApi = battle;
      return <TacticalHud battle={battle} />;
    }

    render(<TouchHudHarness />);
    expect(screen.queryByTestId('tactical-touch-confirm-bar')).toBeNull();

    // 1st touch tap on tile (3, 5) stages preview without moving Kaelen yet
    fireEvent.click(screen.getByTestId('tactical-tab-move'));
    act(() => {
      battleApi.handleBoardPointerAction({
        pointerType: 'touch',
        dragDeltaPx: 2,
        candidate: { kind: 'move', mode: 'move', targetUnitId: null, tile: { x: 3, z: 5 } },
      });
    });
    // Re-render triggered by reducer dispatch; confirm bar appears with 5 ft cost
    expect(screen.getByTestId('tactical-touch-confirm-bar')).toBeInTheDocument();
    expect(screen.getByText(/Move \(3, 5\)/i)).toBeInTheDocument();
    expect(battleApi.unitPositions.player).toEqual({ x: 2, z: 5 });

    // Tapping Confirm executes the move and hides the pill
    fireEvent.click(screen.getByTestId('tactical-touch-confirm'));
    expect(battleApi.unitPositions.player).toEqual({ x: 3, z: 5 });
    expect(screen.queryByTestId('tactical-touch-confirm-bar')).toBeNull();

    // Switch to Attack tab, 1st touch tap on Goblin #2 in briar cover -> shows `Goblin #2 · AC 15 · +2 Cov`
    fireEvent.click(screen.getByTestId('tactical-tab-attack'));
    act(() => {
      battleApi.handleBoardPointerAction({
        pointerType: 'touch',
        dragDeltaPx: 1,
        candidate: {
          kind: 'attack',
          mode: 'melee',
          targetUnitId: 'goblin_2',
          tile: { x: 4, z: 5 },
        },
      });
    });
    expect(screen.getByTestId('tactical-touch-confirm-bar')).toHaveTextContent(
      /Goblin #2 · AC 15 · \+2 Cov/i
    );

    // Tapping Cancel clears pendingTouchAction without spending the Hero's action
    fireEvent.click(screen.getByTestId('tactical-touch-cancel'));
    expect(screen.queryByTestId('tactical-touch-confirm-bar')).toBeNull();
    expect(battleApi.hasActed).toBe(false);
  });
});
