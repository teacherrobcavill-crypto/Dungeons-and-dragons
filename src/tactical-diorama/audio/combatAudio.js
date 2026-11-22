import { useState, useEffect, useCallback } from 'react';

/**
 * Procedural Web Audio Combat SFX Synthesizer (zero external audio assets).
 * - Routed through a master `GainNode` -> `DynamicsCompressorNode` ceiling so overlapping hits never clip.
 * - Safari / iPadOS safe: lazy `AudioContext || webkitAudioContext` + auto `resume()` on first user gesture.
 * - Headless / Vitest / jsdom safe: clean no-op when `AudioContext` is undefined (zero errors or console noise).
 * - Persists mute preference in `localStorage` under `dnd_tactical_sfx_muted` (default `false`).
 */

export const TACTICAL_SFX_MUTE_KEY = 'dnd_tactical_sfx_muted';

const MASTER_GAIN_LEVEL = 0.55;
const muteListeners = new Set();

function canUseStorage() {
  try {
    return (
      typeof globalThis !== 'undefined' &&
      typeof globalThis.localStorage?.getItem === 'function' &&
      typeof globalThis.localStorage?.setItem === 'function'
    );
  } catch {
    return false;
  }
}

function readPersistedMute() {
  if (!canUseStorage()) return false;
  try {
    return globalThis.localStorage.getItem(TACTICAL_SFX_MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

function writePersistedMute(muted) {
  if (!canUseStorage()) return;
  try {
    globalThis.localStorage.setItem(TACTICAL_SFX_MUTE_KEY, muted ? 'true' : 'false');
  } catch {
    // Ignore storage quota / private-mode errors
  }
}

let cachedMuted = null;
let audioGraph = null;
let gestureListenersInstalled = false;

function getMutedInternal() {
  if (cachedMuted === null) {
    cachedMuted = readPersistedMute();
  }
  return cachedMuted;
}

export function isMuted() {
  if (canUseStorage()) {
    try {
      const raw = globalThis.localStorage.getItem(TACTICAL_SFX_MUTE_KEY);
      if (raw === 'true' || raw === 'false') {
        cachedMuted = raw === 'true';
      } else if (cachedMuted === null) {
        cachedMuted = false;
      }
    } catch {
      if (cachedMuted === null) cachedMuted = false;
    }
  } else if (cachedMuted === null) {
    cachedMuted = false;
  }
  return Boolean(cachedMuted);
}

export function setMuted(nextValue) {
  const resolved = Boolean(nextValue);
  cachedMuted = resolved;
  writePersistedMute(resolved);

  if (audioGraph?.masterGain && audioGraph?.ctx) {
    try {
      const now = audioGraph.ctx.currentTime || 0;
      audioGraph.masterGain.gain.setValueAtTime(
        resolved ? 0.0001 : MASTER_GAIN_LEVEL,
        now
      );
    } catch {
      audioGraph.masterGain.gain.value = resolved ? 0 : MASTER_GAIN_LEVEL;
    }
  }

  muteListeners.forEach((fn) => {
    try {
      fn(resolved);
    } catch {
      // Ignore listener errors
    }
  });
  return resolved;
}

export function toggleMute() {
  return setMuted(!isMuted());
}

export function subscribeMute(listener) {
  if (typeof listener !== 'function') return () => {};
  muteListeners.add(listener);
  return () => {
    muteListeners.delete(listener);
  };
}

/**
 * React hook exposing `{ isMuted, toggleMute, setMuted }` synced across HUD & canvas controls.
 */
export function useCombatAudioMute() {
  const [muted, setMutedState] = useState(() => isMuted());

  useEffect(() => {
    setMutedState(isMuted());
    return subscribeMute(setMutedState);
  }, []);

  const handleToggle = useCallback(() => toggleMute(), []);
  const handleSet = useCallback((val) => setMuted(val), []);

  return {
    isMuted: muted,
    toggleMute: handleToggle,
    setMuted: handleSet,
  };
}

function resolveAudioContextCtor() {
  if (typeof window !== 'undefined') {
    if (typeof window.AudioContext === 'function') return window.AudioContext;
    if (typeof window.webkitAudioContext === 'function') return window.webkitAudioContext;
  }
  if (typeof globalThis !== 'undefined') {
    if (typeof globalThis.AudioContext === 'function') return globalThis.AudioContext;
    if (typeof globalThis.webkitAudioContext === 'function') {
      return globalThis.webkitAudioContext;
    }
  }
  return null;
}

function buildNoiseBuffer(ctx) {
  const sampleRate = ctx.sampleRate || 44100;
  const length = Math.floor(sampleRate * 1.0);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function removeGestureUnlockListeners(handler) {
  if (typeof window === 'undefined') return;
  window.removeEventListener('pointerdown', handler, true);
  window.removeEventListener('touchstart', handler, true);
  window.removeEventListener('keydown', handler, true);
  gestureListenersInstalled = false;
}

function installGestureUnlock() {
  if (gestureListenersInstalled || typeof window === 'undefined') return;
  if (typeof window.addEventListener !== 'function') return;

  const handleGesture = () => {
    const graph = ensureAudioGraph({ allowWhenMuted: true });
    if (!graph?.ctx) return;
    if (graph.ctx.state === 'suspended' || graph.ctx.state === 'interrupted') {
      try {
        const maybePromise = graph.ctx.resume?.();
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise
            .then(() => {
              if (graph.ctx.state === 'running') {
                removeGestureUnlockListeners(handleGesture);
              }
            })
            .catch(() => {});
        }
      } catch {
        // Ignore Safari autoplay gesture errors
      }
    } else if (graph.ctx.state === 'running') {
      removeGestureUnlockListeners(handleGesture);
    }
  };

  gestureListenersInstalled = true;
  window.addEventListener('pointerdown', handleGesture, { capture: true, passive: true });
  window.addEventListener('touchstart', handleGesture, { capture: true, passive: true });
  window.addEventListener('keydown', handleGesture, { capture: true, passive: true });
}

function ensureAudioGraph({ allowWhenMuted = false } = {}) {
  installGestureUnlock();
  if (!allowWhenMuted && isMuted()) return null;

  if (audioGraph?.ctx && audioGraph.ctx.state !== 'closed') {
    if (audioGraph.ctx.state === 'suspended' || audioGraph.ctx.state === 'interrupted') {
      try {
        const res = audioGraph.ctx.resume?.();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {
        // Ignore resume errors outside user gesture
      }
    }
    return audioGraph;
  }

  const Ctor = resolveAudioContextCtor();
  if (!Ctor) return null;

  try {
    const ctx = new Ctor();
    const masterGain = ctx.createGain();
    masterGain.gain.value = getMutedInternal() ? 0.0001 : MASTER_GAIN_LEVEL;

    let outputNode = masterGain;
    if (typeof ctx.createDynamicsCompressor === 'function') {
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold?.setValueAtTime?.(-10, ctx.currentTime || 0);
      compressor.knee?.setValueAtTime?.(14, ctx.currentTime || 0);
      compressor.ratio?.setValueAtTime?.(6, ctx.currentTime || 0);
      compressor.attack?.setValueAtTime?.(0.003, ctx.currentTime || 0);
      compressor.release?.setValueAtTime?.(0.16, ctx.currentTime || 0);
      masterGain.connect(compressor);
      compressor.connect(ctx.destination);
      outputNode = compressor;
    } else {
      masterGain.connect(ctx.destination);
    }

    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      try {
        const res = ctx.resume?.();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {
        // Ignore
      }
    }

    audioGraph = {
      ctx,
      masterGain,
      outputNode,
      noiseBuffer: buildNoiseBuffer(ctx),
    };
    return audioGraph;
  } catch {
    return null;
  }
}

export function unlockAudioContext() {
  const graph = ensureAudioGraph({ allowWhenMuted: true });
  if (!graph?.ctx) return false;
  try {
    if (graph.ctx.state === 'suspended' || graph.ctx.state === 'interrupted') {
      const res = graph.ctx.resume?.();
      if (res && typeof res.catch === 'function') res.catch(() => {});
    }
    return true;
  } catch {
    return false;
  }
}

/** Subtle ±5% randomization helper to prevent ear fatigue on repeated rolls/steps. */
function jitter(value, pct = 0.05) {
  return value * (1 + (Math.random() * 2 - 1) * pct);
}

function scheduleNoiseBurst(graph, { startTime, duration, freqStart, freqEnd, q = 3.0, gain = 0.2, filterType = 'bandpass' }) {
  const { ctx, masterGain, noiseBuffer } = graph;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(Math.max(40, freqStart), startTime);
  if (freqEnd && freqEnd !== freqStart) {
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(40, freqEnd),
      startTime + duration
    );
  }

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(gain, startTime + Math.min(0.008, duration * 0.25));
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  src.connect(filter);
  filter.connect(env);
  env.connect(masterGain);

  const offset = Math.random() * Math.max(0.01, 0.75 - duration);
  src.start(startTime, offset, duration + 0.02);
  src.stop(startTime + duration + 0.025);
}

function scheduleTone(graph, { type = 'sine', startTime, duration, freqStart, freqEnd, gain = 0.22, attack = 0.004 }) {
  const { ctx, masterGain } = graph;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(24, freqStart), startTime);
  if (freqEnd && freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(24, freqEnd),
      startTime + duration
    );
  }

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(gain, startTime + Math.min(attack, duration * 0.4));
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(env);
  env.connect(masterGain);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.015);
}

/**
 * 1. Dice Clatter: 3-5 rapid staggered micro-bursts of bandpass noise (2kHz-3.8kHz)
 *    paired with resonant wooden-table taps (160Hz-220Hz).
 */
export function playDiceRoll({ count } = {}) {
  const graph = ensureAudioGraph();
  if (!graph) return false;
  try {
    const now = (graph.ctx.currentTime || 0) + 0.005;
    const bounces = count ?? 3 + Math.floor(Math.random() * 3); // 3..5
    let offset = 0;
    for (let i = 0; i < bounces; i += 1) {
      const t = now + offset;
      const decayFactor = 1 - i * 0.15;
      const clickFreq = jitter(2200 + i * 360, 0.05);
      const woodFreq = jitter(165 + (i % 3) * 24, 0.05);

      scheduleNoiseBurst(graph, {
        startTime: t,
        duration: jitter(0.026, 0.05),
        freqStart: Math.min(3800, Math.max(2000, clickFreq)),
        freqEnd: Math.min(3800, Math.max(2000, clickFreq * 0.86)),
        q: 4.6,
        gain: 0.16 * decayFactor,
      });

      scheduleTone(graph, {
        type: 'triangle',
        startTime: t,
        duration: jitter(0.038, 0.05),
        freqStart: woodFreq,
        freqEnd: woodFreq * 0.58,
        gain: 0.15 * decayFactor,
        attack: 0.002,
      });

      offset += jitter(0.036 + i * 0.011, 0.05);
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * 2. Miniature Footstep: Crisp wooden-pedestal tap per grid hop
 *    (deeper/damped on difficult terrain or shallow water).
 */
export function playStep({ terrain = 'normal', difficult = false, wet = false } = {}) {
  const graph = ensureAudioGraph();
  if (!graph) return false;
  try {
    const now = (graph.ctx.currentTime || 0) + 0.003;
    const terrainLower = String(terrain || '').toLowerCase();
    const isWet =
      wet || terrainLower.includes('water') || terrainLower.includes('canal');
    const isHeavy =
      difficult ||
      isWet ||
      ['briar', 'scree', 'rubble', 'ash_drift', 'web'].includes(terrainLower);

    if (isHeavy) {
      scheduleTone(graph, {
        type: 'sine',
        startTime: now,
        duration: jitter(0.055, 0.05),
        freqStart: jitter(138, 0.05),
        freqEnd: jitter(58, 0.05),
        gain: 0.18,
        attack: 0.003,
      });
      scheduleNoiseBurst(graph, {
        startTime: now,
        duration: jitter(isWet ? 0.065 : 0.045, 0.05),
        freqStart: jitter(isWet ? 950 : 680, 0.05),
        freqEnd: jitter(340, 0.05),
        q: 2.2,
        gain: 0.1,
      });
    } else {
      scheduleTone(graph, {
        type: 'triangle',
        startTime: now,
        duration: jitter(0.034, 0.05),
        freqStart: jitter(215, 0.05),
        freqEnd: jitter(92, 0.05),
        gain: 0.17,
        attack: 0.002,
      });
      scheduleNoiseBurst(graph, {
        startTime: now,
        duration: jitter(0.018, 0.05),
        freqStart: jitter(1650, 0.05),
        freqEnd: jitter(1100, 0.05),
        q: 3.5,
        gain: 0.09,
      });
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * 3a. Melee Clash: Inharmonic metallic FM transient + low impact thud
 *     (plus bright harmonic ring + heavier sub punch on Natural 20 critical hit).
 */
export function playMeleeHit({ isCrit = false } = {}) {
  const graph = ensureAudioGraph();
  if (!graph) return false;
  try {
    const { ctx, masterGain } = graph;
    const now = (ctx.currentTime || 0) + 0.004;

    // Metallic FM transient (carrier : modulator ~ 1 : 1.43)
    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const env = ctx.createGain();

    const baseCarrier = jitter(isCrit ? 590 : 510, 0.05);
    carrier.type = 'triangle';
    carrier.frequency.setValueAtTime(baseCarrier, now);
    carrier.frequency.exponentialRampToValueAtTime(baseCarrier * 0.48, now + 0.14);

    mod.type = 'sine';
    mod.frequency.setValueAtTime(baseCarrier * 1.43, now);
    modGain.gain.setValueAtTime(baseCarrier * 2.1, now);
    modGain.gain.exponentialRampToValueAtTime(8, now + 0.11);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(isCrit ? 0.28 : 0.22, now + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(env);
    env.connect(masterGain);

    mod.start(now);
    carrier.start(now);
    mod.stop(now + 0.16);
    carrier.stop(now + 0.16);

    // Steel clash noise transient
    scheduleNoiseBurst(graph, {
      startTime: now,
      duration: jitter(0.075, 0.05),
      freqStart: jitter(2800, 0.05),
      freqEnd: jitter(950, 0.05),
      q: 3.2,
      gain: isCrit ? 0.22 : 0.16,
    });

    // Low body impact thud
    scheduleTone(graph, {
      type: 'sine',
      startTime: now,
      duration: jitter(isCrit ? 0.22 : 0.14, 0.05),
      freqStart: jitter(isCrit ? 128 : 112, 0.05),
      freqEnd: jitter(isCrit ? 32 : 42, 0.05),
      gain: isCrit ? 0.34 : 0.24,
      attack: 0.003,
    });

    if (isCrit) {
      // Radiant critical steel ring
      scheduleTone(graph, {
        type: 'sine',
        startTime: now + 0.015,
        duration: 0.36,
        freqStart: jitter(1046.5, 0.03),
        freqEnd: jitter(1038, 0.03),
        gain: 0.15,
        attack: 0.005,
      });
      scheduleTone(graph, {
        type: 'sine',
        startTime: now + 0.03,
        duration: 0.34,
        freqStart: jitter(1568, 0.03),
        freqEnd: jitter(1555, 0.03),
        gain: 0.12,
        attack: 0.006,
      });
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * 3b. Miss / Dodge: Fast filtered noise-sweep whoosh.
 */
export function playMiss() {
  const graph = ensureAudioGraph();
  if (!graph) return false;
  try {
    const now = (graph.ctx.currentTime || 0) + 0.004;
    scheduleNoiseBurst(graph, {
      startTime: now,
      duration: jitter(0.14, 0.05),
      freqStart: jitter(420, 0.05),
      freqEnd: jitter(1550, 0.05),
      q: 2.1,
      gain: 0.16,
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * 4. Ranged Twang: Plucked bowstring transient + short high-frequency arrow zip.
 */
export function playRangedShot() {
  const graph = ensureAudioGraph();
  if (!graph) return false;
  try {
    const now = (graph.ctx.currentTime || 0) + 0.004;
    const base = jitter(192, 0.05);
    scheduleTone(graph, {
      type: 'triangle',
      startTime: now,
      duration: jitter(0.11, 0.05),
      freqStart: base,
      freqEnd: base * 0.68,
      gain: 0.2,
      attack: 0.002,
    });
    scheduleTone(graph, {
      type: 'sine',
      startTime: now,
      duration: jitter(0.065, 0.05),
      freqStart: base * 2.02,
      freqEnd: base * 1.45,
      gain: 0.1,
      attack: 0.002,
    });
    scheduleNoiseBurst(graph, {
      startTime: now + 0.018,
      duration: jitter(0.09, 0.05),
      freqStart: jitter(2300, 0.05),
      freqEnd: jitter(4400, 0.05),
      q: 4.0,
      gain: 0.13,
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * 5a. Warm ascending fifth / major-triad bell chime for Radiant, Healing spells, and Potions.
 */
export function playHealSfx() {
  const graph = ensureAudioGraph();
  if (!graph) return false;
  try {
    const now = (graph.ctx.currentTime || 0) + 0.005;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6
    notes.forEach((freq, idx) => {
      const t = now + idx * jitter(0.046, 0.04);
      const f = jitter(freq, 0.02);
      scheduleTone(graph, {
        type: 'sine',
        startTime: t,
        duration: 0.28,
        freqStart: f,
        freqEnd: f * 1.004,
        gain: 0.14,
        attack: 0.008,
      });
      scheduleTone(graph, {
        type: 'triangle',
        startTime: t,
        duration: 0.18,
        freqStart: f * 2,
        freqEnd: f * 2,
        gain: 0.05,
        attack: 0.006,
      });
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * 5b. Elemental & Arcane Spell Bursts keyed by `damageType`.
 */
export function playSpellSfx(damageType = 'force') {
  const kind = String(damageType || 'force').trim().toLowerCase();
  if (kind === 'heal' || kind === 'radiant' || kind === 'potion' || kind === 'buff') {
    return playHealSfx();
  }

  const graph = ensureAudioGraph();
  if (!graph) return false;

  try {
    const { ctx, masterGain } = graph;
    const now = (ctx.currentTime || 0) + 0.005;

    if (kind.includes('fire')) {
      // Roaring bandpass crackle + low warm swell
      scheduleNoiseBurst(graph, {
        startTime: now,
        duration: jitter(0.28, 0.05),
        freqStart: jitter(420, 0.05),
        freqEnd: jitter(1280, 0.05),
        q: 1.8,
        gain: 0.24,
      });
      for (let i = 0; i < 3; i += 1) {
        scheduleNoiseBurst(graph, {
          startTime: now + 0.04 + i * 0.055,
          duration: 0.035,
          freqStart: jitter(2400, 0.08),
          freqEnd: jitter(1500, 0.08),
          q: 4.5,
          gain: 0.11,
        });
      }
      scheduleTone(graph, {
        type: 'sawtooth',
        startTime: now,
        duration: jitter(0.26, 0.05),
        freqStart: jitter(98, 0.05),
        freqEnd: jitter(62, 0.05),
        gain: 0.16,
        attack: 0.02,
      });
      return true;
    }

    if (kind.includes('lightning') || kind.includes('force') || kind.includes('thunder')) {
      // Crisp pitch-drop zap + sub boom
      const isThunder = kind.includes('thunder');
      scheduleTone(graph, {
        type: 'sawtooth',
        startTime: now,
        duration: jitter(0.16, 0.05),
        freqStart: jitter(isThunder ? 620 : 1380, 0.05),
        freqEnd: jitter(130, 0.05),
        gain: 0.2,
        attack: 0.002,
      });
      scheduleTone(graph, {
        type: 'sine',
        startTime: now + 0.01,
        duration: jitter(isThunder ? 0.28 : 0.19, 0.05),
        freqStart: jitter(isThunder ? 96 : 86, 0.05),
        freqEnd: jitter(34, 0.05),
        gain: isThunder ? 0.3 : 0.22,
        attack: 0.004,
      });
      scheduleNoiseBurst(graph, {
        startTime: now,
        duration: jitter(0.11, 0.05),
        freqStart: jitter(3200, 0.05),
        freqEnd: jitter(820, 0.05),
        q: 2.8,
        gain: 0.15,
      });
      return true;
    }

    if (kind.includes('cold') || kind.includes('ice') || kind.includes('frost')) {
      // Crystalline high shimmer
      [1318.5, 1760, 2093].forEach((freq, idx) => {
        scheduleTone(graph, {
          type: 'triangle',
          startTime: now + idx * 0.028,
          duration: 0.24,
          freqStart: jitter(freq, 0.03),
          freqEnd: jitter(freq * 0.985, 0.03),
          gain: 0.11,
          attack: 0.004,
        });
      });
      scheduleNoiseBurst(graph, {
        startTime: now,
        duration: 0.18,
        freqStart: jitter(3600, 0.05),
        freqEnd: jitter(2200, 0.05),
        q: 5.0,
        gain: 0.1,
      });
      return true;
    }

    // Necrotic / Poison / Acid / Psychic / Dark detuned minor filter sweep
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    oscA.type = 'sawtooth';
    oscB.type = 'sawtooth';
    const root = jitter(146.83, 0.04); // D3
    oscA.frequency.setValueAtTime(root, now);
    oscB.frequency.setValueAtTime(root * 1.189, now); // Minor third F3, slightly detuned
    oscA.frequency.exponentialRampToValueAtTime(root * 0.88, now + 0.28);
    oscB.frequency.exponentialRampToValueAtTime(root * 1.05, now + 0.28);

    filter.type = 'lowpass';
    filter.Q.value = 5.2;
    filter.frequency.setValueAtTime(1180, now);
    filter.frequency.exponentialRampToValueAtTime(175, now + 0.28);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.18, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    oscA.start(now);
    oscB.start(now);
    oscA.stop(now + 0.31);
    oscB.stop(now + 0.31);
    return true;
  } catch {
    return false;
  }
}

/**
 * 6a. Turn Cue: Warm tabletop chime on Party Turn, muted war-drum pulse on Enemy Turn.
 */
export function playTurnCue(phase = 'party') {
  const graph = ensureAudioGraph();
  if (!graph) return false;
  try {
    const now = (graph.ctx.currentTime || 0) + 0.005;
    if (phase === 'enemy') {
      scheduleTone(graph, {
        type: 'triangle',
        startTime: now,
        duration: jitter(0.2, 0.04),
        freqStart: jitter(94, 0.04),
        freqEnd: jitter(46, 0.04),
        gain: 0.24,
        attack: 0.005,
      });
      scheduleTone(graph, {
        type: 'sine',
        startTime: now + 0.11,
        duration: jitter(0.18, 0.04),
        freqStart: jitter(78, 0.04),
        freqEnd: jitter(42, 0.04),
        gain: 0.18,
        attack: 0.005,
      });
    } else {
      scheduleTone(graph, {
        type: 'sine',
        startTime: now,
        duration: 0.22,
        freqStart: jitter(392, 0.02), // G4
        freqEnd: jitter(392, 0.02),
        gain: 0.13,
        attack: 0.006,
      });
      scheduleTone(graph, {
        type: 'sine',
        startTime: now + 0.065,
        duration: 0.26,
        freqStart: jitter(587.33, 0.02), // D5
        freqEnd: jitter(587.33, 0.02),
        gain: 0.14,
        attack: 0.006,
      });
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * 6b. Downed Cue: Low damped wooden/body thud when any unit drops to 0 HP.
 */
export function playDownedCue() {
  const graph = ensureAudioGraph();
  if (!graph) return false;
  try {
    const now = (graph.ctx.currentTime || 0) + 0.005;
    scheduleTone(graph, {
      type: 'sine',
      startTime: now,
      duration: jitter(0.24, 0.05),
      freqStart: jitter(106, 0.05),
      freqEnd: jitter(35, 0.05),
      gain: 0.28,
      attack: 0.004,
    });
    scheduleNoiseBurst(graph, {
      startTime: now,
      duration: jitter(0.08, 0.05),
      freqStart: jitter(360, 0.05),
      freqEnd: jitter(140, 0.05),
      q: 1.6,
      gain: 0.12,
      filterType: 'lowpass',
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Test helper to reset cached AudioContext & mute cache between isolated test cases.
 */
export function resetCombatAudioForTests() {
  if (audioGraph?.ctx && typeof audioGraph.ctx.close === 'function') {
    try {
      audioGraph.ctx.close();
    } catch {
      // Ignore
    }
  }
  audioGraph = null;
  cachedMuted = null;
}

const combatAudio = {
  TACTICAL_SFX_MUTE_KEY,
  isMuted,
  setMuted,
  toggleMute,
  subscribeMute,
  useCombatAudioMute,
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
};

export default combatAudio;
