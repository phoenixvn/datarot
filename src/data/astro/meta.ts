/**
 * Locale-independent astrology metadata + bilingual names for signs, planets, points, houses and aspects.
 * Interpretive copy lives in sibling files.
 */
import type {
  AspectType, Element, L10n, Modality, MoonPhaseId, PlanetId, PointId, SignId,
} from '@/core/types';

export interface SignMeta {
  id: SignId;
  /** 0 = Aries … 11 = Pisces */
  index: number;
  name: L10n;
  element: Element;
  modality: Modality;
  /** Modern ruler */
  ruler: PlanetId;
  /** Traditional ruler where it differs */
  coRuler?: PlanetId;
  /** IAU abbreviation of the constellation the sign is named after */
  constellation: string;
  /** Approximate tropical date range [month, day] (inclusive start, inclusive end) */
  from: [number, number];
  to: [number, number];
}

export const SIGNS: readonly SignMeta[] = [
  { id: 'aries', index: 0, name: { vi: 'Bạch Dương', en: 'Aries' }, element: 'fire', modality: 'cardinal', ruler: 'mars', constellation: 'Ari', from: [3, 21], to: [4, 19] },
  { id: 'taurus', index: 1, name: { vi: 'Kim Ngưu', en: 'Taurus' }, element: 'earth', modality: 'fixed', ruler: 'venus', constellation: 'Tau', from: [4, 20], to: [5, 20] },
  { id: 'gemini', index: 2, name: { vi: 'Song Tử', en: 'Gemini' }, element: 'air', modality: 'mutable', ruler: 'mercury', constellation: 'Gem', from: [5, 21], to: [6, 20] },
  { id: 'cancer', index: 3, name: { vi: 'Cự Giải', en: 'Cancer' }, element: 'water', modality: 'cardinal', ruler: 'moon', constellation: 'Cnc', from: [6, 21], to: [7, 22] },
  { id: 'leo', index: 4, name: { vi: 'Sư Tử', en: 'Leo' }, element: 'fire', modality: 'fixed', ruler: 'sun', constellation: 'Leo', from: [7, 23], to: [8, 22] },
  { id: 'virgo', index: 5, name: { vi: 'Xử Nữ', en: 'Virgo' }, element: 'earth', modality: 'mutable', ruler: 'mercury', constellation: 'Vir', from: [8, 23], to: [9, 22] },
  { id: 'libra', index: 6, name: { vi: 'Thiên Bình', en: 'Libra' }, element: 'air', modality: 'cardinal', ruler: 'venus', constellation: 'Lib', from: [9, 23], to: [10, 22] },
  { id: 'scorpio', index: 7, name: { vi: 'Bọ Cạp', en: 'Scorpio' }, element: 'water', modality: 'fixed', ruler: 'pluto', coRuler: 'mars', constellation: 'Sco', from: [10, 23], to: [11, 21] },
  { id: 'sagittarius', index: 8, name: { vi: 'Nhân Mã', en: 'Sagittarius' }, element: 'fire', modality: 'mutable', ruler: 'jupiter', constellation: 'Sgr', from: [11, 22], to: [12, 21] },
  { id: 'capricorn', index: 9, name: { vi: 'Ma Kết', en: 'Capricorn' }, element: 'earth', modality: 'cardinal', ruler: 'saturn', constellation: 'Cap', from: [12, 22], to: [1, 19] },
  { id: 'aquarius', index: 10, name: { vi: 'Bảo Bình', en: 'Aquarius' }, element: 'air', modality: 'fixed', ruler: 'uranus', coRuler: 'saturn', constellation: 'Aqr', from: [1, 20], to: [2, 18] },
  { id: 'pisces', index: 11, name: { vi: 'Song Ngư', en: 'Pisces' }, element: 'water', modality: 'mutable', ruler: 'neptune', coRuler: 'jupiter', constellation: 'Psc', from: [2, 19], to: [3, 20] },
];

export const SIGN_IDS: readonly SignId[] = SIGNS.map((s) => s.id);
const SIGN_BY_ID = new Map(SIGNS.map((s) => [s.id, s]));
export const getSign = (id: SignId): SignMeta => SIGN_BY_ID.get(id)!;

/** Sign containing an ecliptic longitude (degrees). */
export const signOfLongitude = (lon: number): SignId => SIGNS[Math.floor((((lon % 360) + 360) % 360) / 30)].id;

/** Sun sign from a calendar date using the conventional date table (use the ephemeris for cusp-day accuracy). */
export function signOfDate(month: number, day: number): SignId {
  for (const s of SIGNS) {
    const [fm, fd] = s.from;
    const [tm, td] = s.to;
    if ((month === fm && day >= fd) || (month === tm && day <= td)) return s.id;
  }
  return 'capricorn';
}

export const PLANET_IDS: readonly PlanetId[] = [
  'sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto',
];

export const POINT_IDS: readonly PointId[] = [...PLANET_IDS, 'northNode', 'asc', 'mc'];

export const POINT_NAME: Record<PointId, L10n> = {
  sun: { vi: 'Mặt Trời', en: 'Sun' },
  moon: { vi: 'Mặt Trăng', en: 'Moon' },
  mercury: { vi: 'Sao Thủy', en: 'Mercury' },
  venus: { vi: 'Sao Kim', en: 'Venus' },
  mars: { vi: 'Sao Hỏa', en: 'Mars' },
  jupiter: { vi: 'Sao Mộc', en: 'Jupiter' },
  saturn: { vi: 'Sao Thổ', en: 'Saturn' },
  uranus: { vi: 'Sao Thiên Vương', en: 'Uranus' },
  neptune: { vi: 'Sao Hải Vương', en: 'Neptune' },
  pluto: { vi: 'Sao Diêm Vương', en: 'Pluto' },
  northNode: { vi: 'La Hầu (Nút Bắc)', en: 'North Node' },
  asc: { vi: 'Cung Mọc', en: 'Ascendant' },
  mc: { vi: 'Thiên Đỉnh', en: 'Midheaven' },
};

/** Display colour per planet (used by the chart wheel, sky map and UI chips). */
export const POINT_COLOR: Record<PointId, string> = {
  sun: '#ffcf5c',
  moon: '#dfe6ff',
  mercury: '#9fe0d0',
  venus: '#ffa8c8',
  mars: '#ff6a4d',
  jupiter: '#f2b880',
  saturn: '#d8c58a',
  uranus: '#7fe3f0',
  neptune: '#7d9bff',
  pluto: '#c08cff',
  northNode: '#b8c0d8',
  asc: '#f6e2a6',
  mc: '#f6e2a6',
};

export const ELEMENT_NAME: Record<Element, L10n> = {
  fire: { vi: 'Lửa', en: 'Fire' },
  water: { vi: 'Nước', en: 'Water' },
  air: { vi: 'Khí', en: 'Air' },
  earth: { vi: 'Đất', en: 'Earth' },
};

export const ELEMENT_COLOR: Record<Element, string> = {
  fire: '#ff7a45',
  water: '#4fc3d9',
  air: '#b9c7ff',
  earth: '#7fbf7a',
};

export const MODALITY_NAME: Record<Modality, L10n> = {
  cardinal: { vi: 'Tiên phong', en: 'Cardinal' },
  fixed: { vi: 'Kiên định', en: 'Fixed' },
  mutable: { vi: 'Linh hoạt', en: 'Mutable' },
};

export interface AspectMeta {
  type: AspectType;
  angle: number;
  /** Max orb in degrees for planet–planet aspects (luminaries get +2) */
  orb: number;
  name: L10n;
  nature: 'fusion' | 'harmony' | 'tension';
  color: string;
}

export const ASPECTS: readonly AspectMeta[] = [
  { type: 'conjunction', angle: 0, orb: 8, name: { vi: 'Trùng tụ', en: 'Conjunction' }, nature: 'fusion', color: '#f6e2a6' },
  { type: 'sextile', angle: 60, orb: 4, name: { vi: 'Lục hợp', en: 'Sextile' }, nature: 'harmony', color: '#6fd3ff' },
  { type: 'square', angle: 90, orb: 6, name: { vi: 'Vuông góc', en: 'Square' }, nature: 'tension', color: '#ff6a6a' },
  { type: 'trine', angle: 120, orb: 6, name: { vi: 'Tam hợp', en: 'Trine' }, nature: 'harmony', color: '#7dffb0' },
  { type: 'opposition', angle: 180, orb: 8, name: { vi: 'Đối đỉnh', en: 'Opposition' }, nature: 'tension', color: '#ff9a5c' },
];

export const getAspect = (type: AspectType): AspectMeta => ASPECTS.find((a) => a.type === type)!;

export const MOON_PHASE_NAME: Record<MoonPhaseId, L10n> = {
  new: { vi: 'Trăng non', en: 'New Moon' },
  waxingCrescent: { vi: 'Trăng lưỡi liềm đầu tháng', en: 'Waxing Crescent' },
  firstQuarter: { vi: 'Trăng thượng huyền', en: 'First Quarter' },
  waxingGibbous: { vi: 'Trăng khuyết đầu tháng', en: 'Waxing Gibbous' },
  full: { vi: 'Trăng tròn', en: 'Full Moon' },
  waningGibbous: { vi: 'Trăng khuyết cuối tháng', en: 'Waning Gibbous' },
  lastQuarter: { vi: 'Trăng hạ huyền', en: 'Last Quarter' },
  waningCrescent: { vi: 'Trăng lưỡi liềm cuối tháng', en: 'Waning Crescent' },
};

/** One-line theme of each house, index 1..12 */
export const HOUSE_THEME: L10n[] = [
  { vi: '', en: '' },
  { vi: 'Bản thân, diện mạo', en: 'Self, appearance' },
  { vi: 'Tiền bạc, giá trị', en: 'Money, values' },
  { vi: 'Giao tiếp, học hỏi', en: 'Communication, learning' },
  { vi: 'Gia đình, cội nguồn', en: 'Home, roots' },
  { vi: 'Sáng tạo, tình yêu', en: 'Creativity, romance' },
  { vi: 'Công việc, sức khỏe', en: 'Work, health' },
  { vi: 'Hôn nhân, đối tác', en: 'Partnership, marriage' },
  { vi: 'Chuyển hóa, thân mật', en: 'Transformation, intimacy' },
  { vi: 'Triết lý, viễn du', en: 'Philosophy, travel' },
  { vi: 'Sự nghiệp, danh tiếng', en: 'Career, reputation' },
  { vi: 'Bạn bè, lý tưởng', en: 'Friends, ideals' },
  { vi: 'Tiềm thức, ẩn dật', en: 'Subconscious, retreat' },
];
