/** Shapes of the authored astrology copy (one locale per file). */
import type { PointId, SignId } from '@/core/types';

export interface SignProfile {
  /** ≤ 60 chars, evocative, no trailing period */
  tagline: string;
  /** 2–3 sentences: the sign's core nature */
  summary: string;
  /** exactly 4 short phrases */
  strengths: string[];
  /** exactly 4 short phrases (growth edges, phrased kindly) */
  challenges: string[];
  /** 1–2 sentences */
  love: string;
  /** 1–2 sentences */
  work: string;
  /** A short first-person affirmation */
  mantra: string;
}

/** "Planet/point in sign" readings */
export type PlacementTexts = Partial<Record<PointId, Record<SignId, string>>>;

/** "Planet in house" readings: index 0 unused, 1..12 */
export type HouseTexts = Partial<Record<PointId, string[]>>;

/** What each house governs: index 0 unused, 1..12 (2 sentences each) */
export type HouseProfiles = string[];

export type AspectNature = 'fusion' | 'harmony' | 'tension';

/**
 * Aspect readings keyed by `"<a>-<b>"` where a comes before b in canonical order
 * (sun, moon, mercury, venus, mars, jupiter, saturn, uranus, neptune, pluto) — e.g. `"sun-moon"`, `"venus-mars"`.
 */
export type AspectTexts = Record<string, Record<AspectNature, string>>;
