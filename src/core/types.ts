/**
 * Shared domain types. Pure data — no DOM, no three.js.
 * Everything user-facing is bilingual: Vietnamese (`vi`, primary) and English (`en`).
 */

export type Locale = 'vi' | 'en';
export const LOCALES: readonly Locale[] = ['vi', 'en'];
export type L10n<T = string> = Record<Locale, T>;

// ───────────────────────────── astrology ─────────────────────────────

export type Element = 'fire' | 'water' | 'air' | 'earth';
export type Modality = 'cardinal' | 'fixed' | 'mutable';

export type SignId =
  | 'aries' | 'taurus' | 'gemini' | 'cancer' | 'leo' | 'virgo'
  | 'libra' | 'scorpio' | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export type PlanetId =
  | 'sun' | 'moon' | 'mercury' | 'venus' | 'mars'
  | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'pluto';

/** Chart points: the ten planets, the lunar north node and the two angles. */
export type PointId = PlanetId | 'northNode' | 'asc' | 'mc';

/** Anything `Glyph` can draw. */
export type GlyphId = SignId | PointId | Element | Suit | AspectType | 'retrograde' | 'star';

export type AspectType = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';
export type HouseSystem = 'placidus' | 'whole';

export interface Place {
  /** Display name, e.g. "Hà Nội" */
  name: string;
  /** ISO 3166-1 alpha-2, e.g. "VN" */
  country?: string;
  /** Degrees, north positive */
  lat: number;
  /** Degrees, east positive */
  lon: number;
  /** IANA zone, e.g. "Asia/Ho_Chi_Minh" */
  tz: string;
}

export interface BirthData {
  /** Local civil date, `YYYY-MM-DD` */
  date: string;
  /** Local civil time `HH:mm`, or null when unknown (noon is assumed; houses/angles are then omitted) */
  time: string | null;
  place: Place;
}

export interface ChartPoint {
  id: PointId;
  /** Geocentric apparent tropical ecliptic longitude, degrees [0, 360) */
  lon: number;
  /** Ecliptic latitude, degrees */
  lat: number;
  /** Longitude speed in degrees/day (negative = retrograde). 0 for angles. */
  speed: number;
  retrograde: boolean;
  sign: SignId;
  /** Degrees inside the sign [0, 30) */
  signDeg: number;
  /** House 1..12 (0 when birth time is unknown) */
  house: number;
}

export interface Aspect {
  a: PointId;
  b: PointId;
  type: AspectType;
  /** Actual separation in degrees [0, 180] */
  angle: number;
  /** |angle - exact| in degrees */
  orb: number;
  /** True when the faster body is moving toward exactness */
  applying: boolean;
}

export interface NatalChart {
  /** Birth instant, ISO-8601 UTC */
  utc: string;
  place: Place;
  timeKnown: boolean;
  houseSystem: HouseSystem;
  /** Planets + node (+ asc, mc when time is known), in canonical PointId order */
  points: ChartPoint[];
  /** Ecliptic longitudes of the 12 house cusps (index 0 = 1st house). Empty when time unknown. */
  cusps: number[];
  /** Ascendant / Midheaven longitudes; NaN when time unknown */
  asc: number;
  mc: number;
  aspects: Aspect[];
  /** Weighted counts over the ten planets (+asc when known) */
  elements: Record<Element, number>;
  modalities: Record<Modality, number>;
}

export type MoonPhaseId =
  | 'new' | 'waxingCrescent' | 'firstQuarter' | 'waxingGibbous'
  | 'full' | 'waningGibbous' | 'lastQuarter' | 'waningCrescent';

// ─────────────────────────────── tarot ───────────────────────────────

export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';
export type Arcana = 'major' | 'minor';

/** `major-00` … `major-21`, `wands-01` … `wands-14` (11 page, 12 knight, 13 queen, 14 king) */
export type CardId = string;

export interface TarotCard {
  id: CardId;
  /** Canonical deck order 0..77 (majors, wands, cups, swords, pentacles) */
  index: number;
  arcana: Arcana;
  /** 0..21 for majors, 1..14 for minors */
  number: number;
  suit?: Suit;
  name: L10n;
  /** Roman numeral for majors ("0", "I" … "XXI"); "A", "2"…"10", "P", "Kn", "Q", "K" for minors */
  numeral: string;
  element: Element;
  /** Golden Dawn astrological attribution (ruling planet and/or sign; decans for pips 2–10) */
  astro: { planet?: PlanetId; sign?: SignId };
}

export interface Oriented<T> {
  /** upright */
  up: T;
  /** reversed */
  rev: T;
}

/** Localised interpretive copy for one card (one locale). */
export interface CardText {
  /** One evocative line under the title, ≤ 70 characters */
  essence: string;
  /** 4–5 keywords each */
  keywords: Oriented<string[]>;
  /** 2–3 sentences */
  general: Oriented<string>;
  /** 1–2 sentences on love & relationships */
  love: Oriented<string>;
  /** 1–2 sentences on work & money */
  career: Oriented<string>;
  /** One sentence of advice, second person */
  advice: Oriented<string>;
}

/** Locale-independent interpretive metadata for one card. */
export interface CardMeta {
  yesNo: Oriented<'yes' | 'no' | 'maybe'>;
  /** Emotional valence of the card, -1 (heavy) … +1 (bright) */
  tone: Oriented<number>;
}

export interface DrawnCard {
  cardId: CardId;
  reversed: boolean;
}

export interface SpreadPosition {
  key: string;
  /** Short label, e.g. "Quá khứ" */
  label: L10n;
  /** What this position asks, one sentence */
  prompt: L10n;
  /** Table layout in card units: x in card-widths (+ right), y in card-heights (+ away from the reader) */
  x: number;
  y: number;
  /** In-plane rotation in degrees (90 = the crossing card of the Celtic Cross) */
  rot?: number;
  /** Which facet of the card's copy this position reads by default */
  facet?: 'general' | 'love' | 'career' | 'advice';
}

export interface SpreadDef {
  id: string;
  name: L10n;
  description: L10n;
  /** Suggested use, e.g. "Câu hỏi nhanh" */
  tagline: L10n;
  positions: SpreadPosition[];
}

export interface ReadingRecord {
  id: string;
  /** ISO timestamp */
  at: string;
  spreadId: string;
  question?: string;
  cards: DrawnCard[];
  locale: Locale;
}

// ────────────────────────────── settings ─────────────────────────────

export type QualityTier = 'low' | 'medium' | 'high';

export interface Settings {
  sound: boolean;
  haptics: boolean;
  quality: 'auto' | QualityTier;
  /** null = follow the OS `prefers-reduced-motion` */
  reducedMotion: boolean | null;
  houseSystem: HouseSystem;
}

export interface Profile {
  name: string;
  birth: BirthData | null;
}
