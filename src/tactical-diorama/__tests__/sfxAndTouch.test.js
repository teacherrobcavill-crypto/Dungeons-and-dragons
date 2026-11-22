import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  TACTICAL_SFX_MUTE_KEY,
  isMuted,
  setMuted,
  toggleMute,
  subscribeMute,
  unlockAudioContext,
  playDiceRoll,
  playStep,
  playMeleeHit,
  playMiss,
  playRangedShot,
  playSpellSfx,
  playHealSfx,
  playTurnCue,
  playDownedCue,
  resetCombatAudioForTests,
} from '../audio/combatAudio.js';
import {
  TAP_DRAG_THRESHOLD_PX,
  createPointerGestureTracker,
  resolveBoardPointerInteraction,
  describePendingTouchAction,
  isSamePendingTouchAction,
} from '../engine/touchInteraction.js';
import {
  createInitialBattleState,
  tacticalBattleReducer,
} from '../engine/tacticalController.js';
import { GRID_SIZE, createCell } from '../engine/gridEngine.js';

// Ensure in-memory localStorage exists when executed directly under `node --test` (without Vitest setup.js)
if (typeof globalThis.localStorage?.getItem !== 'function') {
  const mem = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    writable: true,
    value: {
      getItem: (k) => (mem.has(String(k)) ? mem.get(String(k)) : null),
      setItem: (k, v) => mem.set(String(k), String(v)),
      removeItem: (k) => mem.delete(String(k)),
      clear: () => mem.clear(),
    },
  });
}

function createMockAudioContextClass(log) {
  return class MockAudioContext {
    constructor() {
      this.state = 'suspended';
      this.currentTime = 0;
      this.sampleRate = 44100;
      this.destination = { kind: 'destination' };
      log.contexts += 1;
    }
    resume() {
      this.state = 'running';
      log.resumes += 1;
      return Promise.resolve();
    }
    close() {
      this.state = 'closed';
      return Promise.resolve();
    }
    createBuffer(channels, length, sampleRate) {
      return {
        channels,
        length,
        sampleRate,
        getChannelData: () => new Float32Array(length),
      };
    }
    createGain() {
      log.gains += 1;
      return {
        gain: {
          value: 1,
          setValueAtTime() {},
          linearRampToValueAtTime() {},
          exponentialRampToValueAtTime() {},
        },
        connect(target) {
          log.connections.push(target);
        },
      };
    }
    createDynamicsCompressor() {
      log.compressors += 1;
      const param = { setValueAtTime() {} };
      return {
        kind: 'compressor',
        threshold: param,
        knee: param,
        ratio: param,
        attack: param,
        release: param,
        connect(target) {
          log.connections.push(target);
        },
      };
    }
    createBiquadFilter() {
      log.filters += 1;
      return {
        type: 'bandpass',
        Q: { value: 1 },
        frequency: {
          value: 440,
          setValueAtTime() {},
          exponentialRampToValueAtTime() {},
        },
        connect() {},
      };
    }
    createBufferSource() {
      log.bufferSources += 1;
      return {
        buffer: null,
        connect() {},
        start() {
          log.starts += 1;
        },
        stop() {},
      };
    }
    createOscillator() {
      log.oscillators += 1;
      return {
        type: 'sine',
        frequency: {
          value: 440,
          setValueAtTime() {},
          exponentialRampToValueAtTime() {},
        },
        connect() {},
        start() {
          log.starts += 1;
        },
        stop() {},
      };
    }
  };
}

describe('Procedural Web Audio Combat SFX (`combatAudio`)', () => {
  const origAudioCtx = globalThis.AudioContext;
  const origWebkitCtx = globalThis.webkitAudioContext;

  beforeEach(() => {
    globalThis.localStorage.clear();
    delete globalThis.AudioContext;
    delete globalThis.webkitAudioContext;
    if (typeof window !== 'undefined') {
      delete window.AudioContext;
      delete window.webkitAudioContext;
    }
    resetCombatAudioForTests();
  });

  afterEach(() => {
    resetCombatAudioForTests();
    if (origAudioCtx !== undefined) globalThis.AudioContext = origAudioCtx;
    else delete globalThis.AudioContext;
    if (origWebkitCtx !== undefined) globalThis.webkitAudioContext = origWebkitCtx;
    else delete globalThis.webkitAudioContext;
  });

  it('no-ops cleanly without throwing when AudioContext is missing', () => {
    expect(() => {
      expect(unlockAudioContext()).toBe(false);
      expect(playDiceRoll()).toBe(false);
      expect(playStep({ terrain: 'cobble' })).toBe(false);
      expect(playStep({ terrain: 'briar', difficult: true, wet: true })).toBe(false);
      expect(playMeleeHit({ isCrit: false })).toBe(false);
      expect(playMeleeHit({ isCrit: true })).toBe(false);
      expect(playMiss()).toBe(false);
      expect(playRangedShot()).toBe(false);
      expect(playSpellSfx('fire')).toBe(false);
      expect(playSpellSfx('lightning')).toBe(false);
      expect(playSpellSfx('thunder')).toBe(false);
      expect(playSpellSfx('necrotic')).toBe(false);
      expect(playSpellSfx('cold')).toBe(false);
      expect(playSpellSfx('radiant')).toBe(false);
      expect(playHealSfx()).toBe(false);
      expect(playTurnCue('party')).toBe(false);
      expect(playTurnCue('enemy')).toBe(false);
      expect(playDownedCue()).toBe(false);
    }).not.toThrow();
  });

  it('persists mute state in localStorage (`dnd_tactical_sfx_muted`) and notifies subscribers', () => {
    expect(isMuted()).toBe(false);
    expect(globalThis.localStorage.getItem(TACTICAL_SFX_MUTE_KEY)).toBeNull();

    const observed = [];
    const unsub = subscribeMute((val) => observed.push(val));

    expect(toggleMute()).toBe(true);
    expect(isMuted()).toBe(true);
    expect(globalThis.localStorage.getItem(TACTICAL_SFX_MUTE_KEY)).toBe('true');

    // Simulate reload by clearing in-memory cache and re-reading from localStorage
    resetCombatAudioForTests();
    expect(isMuted()).toBe(true);

    expect(toggleMute()).toBe(false);
    expect(isMuted()).toBe(false);
    expect(globalThis.localStorage.getItem(TACTICAL_SFX_MUTE_KEY)).toBe('false');

    setMuted(true);
    expect(isMuted()).toBe(true);
    unsub();
    expect(observed).toEqual([true, false, true]);
  });

  it('synthesizes through GainNode + DynamicsCompressorNode, resumes suspended context, and respects mute', () => {
    const log = {
      contexts: 0,
      resumes: 0,
      gains: 0,
      compressors: 0,
      filters: 0,
      bufferSources: 0,
      oscillators: 0,
      starts: 0,
      connections: [],
    };
    const MockCtx = createMockAudioContextClass(log);
    globalThis.AudioContext = MockCtx;
    if (typeof window !== 'undefined') window.AudioContext = MockCtx;

    expect(playDiceRoll({ count: 4 })).toBe(true);
    expect(log.contexts).toBe(1);
    expect(log.compressors).toBe(1);
    expect(log.resumes).toBeGreaterThanOrEqual(1);
    expect(log.starts).toBe(8); // 4 noise bursts + 4 wooden taps

    expect(playMeleeHit({ isCrit: true })).toBe(true);
    expect(playRangedShot()).toBe(true);
    expect(playSpellSfx('fire')).toBe(true);
    expect(playSpellSfx('lightning')).toBe(true);
    expect(playSpellSfx('necrotic')).toBe(true);
    expect(playSpellSfx('cold')).toBe(true);
    expect(playHealSfx()).toBe(true);
    expect(playTurnCue('enemy')).toBe(true);
    expect(playTurnCue('party')).toBe(true);
    expect(playDownedCue()).toBe(true);

    const startsBeforeMute = log.starts;
    setMuted(true);
    expect(playMeleeHit()).toBe(false);
    expect(playSpellSfx('fire')).toBe(false);
    expect(log.starts).toBe(startsBeforeMute);
  });
});

describe('Touch & Tablet Ergonomics (`touchInteraction` + `tacticalBattleReducer`)', () => {
  it('executes mouse clicks immediately on 1st click, while touch requires 1st-tap preview then 2nd-tap confirm', () => {
    const executed = [];
    let pending = null;
    let hovered = null;

    const moveA = { kind: 'move', mode: 'move', targetUnitId: null, tile: { x: 3, z: 5 } };
    const moveB = { kind: 'move', mode: 'move', targetUnitId: null, tile: { x: 4, z: 6 } };

    const runStep = (pointerType, candidate, dragDeltaPx = 0, multiTouch = false) =>
      resolveBoardPointerInteraction({
        pointerType,
        dragDeltaPx,
        multiTouch,
        currentPending: pending,
        candidate,
        executeAction: (c) => executed.push(c),
        setPendingAction: (next) => {
          pending = next;
        },
        setHoveredTile: (t) => {
          hovered = t;
        },
      });

    // 1. Desktop mouse executes immediately on single click
    const mouseRes = runStep('mouse', moveA);
    expect(mouseRes.outcome).toBe('executed');
    expect(executed).toEqual([moveA]);
    expect(pending).toBeNull();

    // 2. Touch 1st tap stages preview without executing
    const tap1 = runStep('touch', moveA);
    expect(tap1.outcome).toBe('previewed');
    expect(pending).toEqual(moveA);
    expect(hovered).toEqual({ x: 3, z: 5 });
    expect(executed).toHaveLength(1);

    // 3. Tapping a DIFFERENT valid tile smoothly updates preview without executing
    const tapSwitch = runStep('touch', moveB);
    expect(tapSwitch.outcome).toBe('previewed');
    expect(pending).toEqual(moveB);
    expect(hovered).toEqual({ x: 4, z: 6 });
    expect(executed).toHaveLength(1);

    // 4. Touch 2nd tap on that SAME tile confirms and executes
    expect(isSamePendingTouchAction(pending, { ...moveB })).toBe(true);
    const tap2 = runStep('touch', { ...moveB });
    expect(tap2.outcome).toBe('confirmed');
    expect(pending).toBeNull();
    expect(executed).toEqual([moveA, moveB]);
  });

  it('suppresses tile/unit selection when pointer drag delta >= 6px or during 2-finger pinch', () => {
    expect(TAP_DRAG_THRESHOLD_PX).toBe(6);
    const tracker = createPointerGestureTracker();

    // Clean touch tap (< 6px jitter: 3.6px) -> NOT suppressed
    tracker.onPointerDown({ pointerId: 1, pointerType: 'touch', clientX: 100, clientY: 200 });
    tracker.onPointerMove({ pointerId: 1, pointerType: 'touch', clientX: 103, clientY: 202 });
    tracker.onPointerUp({ pointerId: 1, pointerType: 'touch', clientX: 103, clientY: 202 });
    const cleanTap = tracker.inspectClick({ pointerType: 'touch' });
    expect(cleanTap.pointerType).toBe('touch');
    expect(cleanTap.dragDeltaPx).toBeLessThan(6);
    expect(cleanTap.suppressed).toBe(false);

    // 1-finger camera orbit drag (6px exact boundary & 18px orbit) -> SUPPRESSED
    tracker.onPointerDown({ pointerId: 2, pointerType: 'touch', clientX: 100, clientY: 200 });
    tracker.onPointerMove({ pointerId: 2, pointerType: 'touch', clientX: 106, clientY: 200 });
    tracker.onPointerUp({ pointerId: 2, pointerType: 'touch', clientX: 106, clientY: 200 });
    const boundaryDrag = tracker.inspectClick({ pointerType: 'touch' });
    expect(boundaryDrag.dragDeltaPx).toBe(6);
    expect(boundaryDrag.suppressed).toBe(true);

    const executed = [];
    const dragOutcome = resolveBoardPointerInteraction({
      pointerType: boundaryDrag.pointerType,
      dragDeltaPx: boundaryDrag.dragDeltaPx,
      multiTouch: boundaryDrag.multiTouch,
      currentPending: null,
      candidate: { kind: 'attack', mode: 'melee', targetUnitId: 'goblin_1', tile: { x: 4, z: 5 } },
      executeAction: (c) => executed.push(c),
    });
    expect(dragOutcome.outcome).toBe('suppressed_drag');
    expect(executed).toHaveLength(0);

    // 2-finger pinch-zoom with zero net finger delta -> SUPPRESSED
    tracker.onPointerDown({
      pointerId: 10,
      pointerType: 'touch',
      clientX: 120,
      clientY: 120,
      touches: [{ clientX: 120, clientY: 120 }, { clientX: 220, clientY: 220 }],
    });
    tracker.onPointerUp({ pointerId: 10, pointerType: 'touch', clientX: 120, clientY: 120 });
    const pinchGesture = tracker.inspectClick({ pointerType: 'touch' });
    expect(pinchGesture.multiTouch).toBe(true);
    expect(pinchGesture.suppressed).toBe(true);
  });

  it('formats target AC/cover readout (`Goblin #2 · AC 15 · +2 Cov`) and clears pendingTouchAction on tab/turn change', () => {
    const grid = Array.from({ length: GRID_SIZE }, (_, z) =>
      Array.from({ length: GRID_SIZE }, (_, x) =>
        createCell(x, z, { terrain: x === 3 && z === 5 ? 'briar' : 'cobble' })
      )
    );

    let state = createInitialBattleState({
      id: 'touch_test_enc',
      grid,
      units: [
        {
          id: 'player',
          name: 'Hero',
          team: 'ally',
          isEnemy: false,
          hp: 20,
          maxHp: 20,
          ac: 15,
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
          position: { x: 3, z: 5 },
        },
      ],
    });

    const attackCandidate = {
      kind: 'attack',
      mode: 'melee',
      targetUnitId: 'goblin_2',
      tile: { x: 3, z: 5 },
    };

    state = tacticalBattleReducer(state, {
      type: 'SET_PENDING_TOUCH_ACTION',
      pending: attackCandidate,
    });
    expect(state.pendingTouchAction).toEqual(attackCandidate);
    expect(state.hoveredTile).toEqual({ x: 3, z: 5 });

    const enriched = describePendingTouchAction(state.pendingTouchAction, state);
    expect(enriched.detail).toContain('Goblin #2 · AC 15 · +2 Cov');

    // Switching action mode clears pendingTouchAction
    const afterModeSwitch = tacticalBattleReducer(state, {
      type: 'SET_SELECTED_MODE',
      mode: 'ranged',
    });
    expect(afterModeSwitch.pendingTouchAction).toBeNull();

    // Ending party turn also clears pendingTouchAction
    const restaged = tacticalBattleReducer(afterModeSwitch, {
      type: 'SET_PENDING_TOUCH_ACTION',
      pending: attackCandidate,
    });
    const afterEndTurn = tacticalBattleReducer(restaged, { type: 'START_ENEMY_PHASE' });
    expect(afterEndTurn.pendingTouchAction).toBeNull();
  });
});
