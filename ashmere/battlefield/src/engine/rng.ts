/**
 * Deterministic 32-bit Mulberry32 PRNG for headless combat simulation.
 * Zero external or DOM dependencies.
 */

export interface SeededRng {
  /** Returns a float uniformly distributed in [0, 1). */
  next(): number;
  /** Returns an integer uniformly distributed in [min, max] (inclusive). */
  int(min: number, max: number): number;
  /** Returns true with probability pct / 100 (clamped to [0, 100]). */
  chance(pct: number): boolean;
  /** Returns a uniformly chosen element from a non-empty array. */
  pick<T>(items: readonly T[]): T;
  /** Returns the current internal 32-bit unsigned state. */
  getState(): number;
}

export function createRng(seed: number): SeededRng {
  let state = seed >>> 0;

  function next(): number {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function int(min: number, max: number): number {
    if (max <= min) return min;
    const span = max - min + 1;
    return min + Math.floor(next() * span);
  }

  function chance(pct: number): boolean {
    if (pct <= 0) return false;
    if (pct >= 100) return true;
    return next() * 100 < pct;
  }

  function pick<T>(items: readonly T[]): T {
    if (items.length === 0) {
      throw new Error("Cannot pick from an empty array.");
    }
    return items[Math.floor(next() * items.length)]!;
  }

  function getState(): number {
    return state;
  }

  return { next, int, chance, pick, getState };
}
