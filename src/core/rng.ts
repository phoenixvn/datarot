/**
 * Seeded randomness. Readings must be reproducible from their seed (journal, share links, daily card),
 * so feature code should take an `Rng` instead of calling `Math.random()`.
 */

export interface Rng {
  /** Uniform float in [0, 1) */
  next(): number;
  /** Uniform integer in [0, n) */
  int(n: number): number;
  /** Uniform float in [min, max) */
  range(min: number, max: number): number;
  chance(p: number): boolean;
  pick<T>(items: readonly T[]): T;
  /** Fisher–Yates; returns a new array */
  shuffle<T>(items: readonly T[]): T[];
  /** Approximately normal(0, 1) */
  gauss(): number;
  /** Derive an independent stream */
  fork(label: string): Rng;
}

/** xmur3 string hash → 32-bit seed generator */
function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

/** sfc32 — small, fast, good statistical quality */
function sfc32(a: number, b: number, c: number, d: number): () => number {
  return () => {
    a |= 0; b |= 0; c |= 0; d |= 0;
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
}

export function createRng(seed: string | number): Rng {
  const key = String(seed);
  const h = xmur3(key);
  const next = sfc32(h(), h(), h(), h());
  for (let i = 0; i < 12; i++) next(); // warm up

  const rng: Rng = {
    next,
    int: (n) => Math.floor(next() * n),
    range: (min, max) => min + next() * (max - min),
    chance: (p) => next() < p,
    pick: (items) => items[Math.floor(next() * items.length)],
    shuffle: (items) => {
      const out = items.slice();
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
      }
      return out;
    },
    gauss: () => {
      let u = 0;
      while (u === 0) u = next();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * next());
    },
    fork: (label) => createRng(`${key}/${label}`),
  };
  return rng;
}

/** A fresh, unpredictable seed (uses the platform CSPRNG when available). */
export function randomSeed(): string {
  const buf = new Uint32Array(2);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(buf);
  else {
    buf[0] = (Math.random() * 2 ** 32) >>> 0;
    buf[1] = (Math.random() * 2 ** 32) >>> 0;
  }
  return buf[0].toString(36) + buf[1].toString(36);
}

/** Local calendar day key, `YYYY-MM-DD` */
export function dayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Stable seed for "of the day" features: same person + same day → same result. */
export function dailySeed(scope: string, who = '', date: Date = new Date()): string {
  return `${scope}:${dayKey(date)}:${who}`;
}
