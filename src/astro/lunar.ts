/**
 * Vietnamese lunisolar calendar (UTC+7), after Hồ Ngọc Đức's well-known algorithm:
 * months begin on the local day of the new moon; the leap month is the first without a principal solar term.
 */
import type { L10n } from '@/core/types';

const TZ = 7;
const jdn = (d: number, m: number, y: number): number => {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
};

function newMoonDay(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = Math.PI / 180;
  let jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  const deltat = T < -11
    ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
    : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return Math.floor(jd1 + C1 - deltat + 0.5 + TZ / 24);
}

function sunLongitudeSector(dayNumber: number): number {
  const T = (dayNumber - 2451545.5 - TZ / 24) / 36525;
  const T2 = T * T;
  const dr = Math.PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L -= Math.PI * 2 * Math.floor(L / (Math.PI * 2));
  return Math.floor((L / Math.PI) * 6);
}

function lunarMonth11(yy: number): number {
  const off = jdn(31, 12, yy) - 2415021;
  const k = Math.floor(off / 29.530588853);
  let nm = newMoonDay(k);
  if (sunLongitudeSector(nm) >= 9) nm = newMoonDay(k - 1);
  return nm;
}

function leapMonthOffset(a11: number): number {
  const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = sunLongitudeSector(newMoonDay(k + i));
  do {
    last = arc;
    i++;
    arc = sunLongitudeSector(newMoonDay(k + i));
  } while (arc !== last && i < 14);
  return i - 1;
}

export interface LunarDate { day: number; month: number; year: number; leap: boolean }

export function solarToLunar(year: number, month: number, day: number): LunarDate {
  const dayNumber = jdn(day, month, year);
  const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = newMoonDay(k + 1);
  if (monthStart > dayNumber) monthStart = newMoonDay(k);
  let a11 = lunarMonth11(year);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = year;
    a11 = lunarMonth11(year - 1);
  } else {
    lunarYear = year + 1;
    b11 = lunarMonth11(year + 1);
  }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = Math.floor((monthStart - a11) / 29);
  let leap = false;
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapDiff = leapMonthOffset(a11);
    if (diff >= leapDiff) {
      lunarMonth = diff + 10;
      if (diff === leapDiff) leap = true;
    }
  }
  if (lunarMonth > 12) lunarMonth -= 12;
  if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
  return { day: lunarDay, month: lunarMonth, year: lunarYear, leap };
}

export const CAN: L10n[] = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'].map((vi, i) => ({
  vi, en: ['Giap', 'At', 'Binh', 'Dinh', 'Mau', 'Ky', 'Canh', 'Tan', 'Nham', 'Quy'][i],
}));

export const CHI: Array<{ name: L10n; animal: L10n }> = [
  ['Tý', 'Ty', 'Chuột', 'Rat'], ['Sửu', 'Suu', 'Trâu', 'Buffalo'], ['Dần', 'Dan', 'Hổ', 'Tiger'], ['Mão', 'Mao', 'Mèo', 'Cat'],
  ['Thìn', 'Thin', 'Rồng', 'Dragon'], ['Tỵ', 'Ty', 'Rắn', 'Snake'], ['Ngọ', 'Ngo', 'Ngựa', 'Horse'], ['Mùi', 'Mui', 'Dê', 'Goat'],
  ['Thân', 'Than', 'Khỉ', 'Monkey'], ['Dậu', 'Dau', 'Gà', 'Rooster'], ['Tuất', 'Tuat', 'Chó', 'Dog'], ['Hợi', 'Hoi', 'Lợn', 'Pig'],
].map(([vi, en, avi, aen]) => ({ name: { vi, en }, animal: { vi: avi, en: aen } }));

const NAP_AM: Array<[string, string, 'metal' | 'wood' | 'water' | 'fire' | 'earth']> = [
  ['Hải Trung Kim', 'Gold in the Sea', 'metal'], ['Lư Trung Hỏa', 'Fire in the Furnace', 'fire'], ['Đại Lâm Mộc', 'Wood of the Great Forest', 'wood'],
  ['Lộ Bàng Thổ', 'Roadside Earth', 'earth'], ['Kiếm Phong Kim', 'Sword-point Metal', 'metal'], ['Sơn Đầu Hỏa', 'Fire on the Mountain', 'fire'],
  ['Giản Hạ Thủy', 'Water under the Stream', 'water'], ['Thành Đầu Thổ', 'City-wall Earth', 'earth'], ['Bạch Lạp Kim', 'White-wax Metal', 'metal'],
  ['Dương Liễu Mộc', 'Willow Wood', 'wood'], ['Tuyền Trung Thủy', 'Spring Water', 'water'], ['Ốc Thượng Thổ', 'Rooftop Earth', 'earth'],
  ['Tích Lịch Hỏa', 'Thunderbolt Fire', 'fire'], ['Tùng Bách Mộc', 'Pine and Cypress Wood', 'wood'], ['Trường Lưu Thủy', 'Long-flowing Water', 'water'],
  ['Sa Trung Kim', 'Gold in the Sand', 'metal'], ['Sơn Hạ Hỏa', 'Fire below the Mountain', 'fire'], ['Bình Địa Mộc', 'Wood of the Plain', 'wood'],
  ['Bích Thượng Thổ', 'Earth on the Wall', 'earth'], ['Kim Bạch Kim', 'Gold-leaf Metal', 'metal'], ['Phú Đăng Hỏa', 'Lamp Fire', 'fire'],
  ['Thiên Hà Thủy', 'Water of the Heavenly River', 'water'], ['Đại Trạch Thổ', 'Earth of the Great Marsh', 'earth'], ['Thoa Xuyến Kim', 'Hairpin Gold', 'metal'],
  ['Tang Đố Mộc', 'Mulberry Wood', 'wood'], ['Đại Khê Thủy', 'Water of the Great Stream', 'water'], ['Sa Trung Thổ', 'Earth in the Sand', 'earth'],
  ['Thiên Thượng Hỏa', 'Fire in the Heavens', 'fire'], ['Thạch Lựu Mộc', 'Pomegranate Wood', 'wood'], ['Đại Hải Thủy', 'Water of the Great Sea', 'water'],
];
const ELEMENT_VI = { metal: 'Kim', wood: 'Mộc', water: 'Thủy', fire: 'Hỏa', earth: 'Thổ' } as const;

export interface LunarInfo extends LunarDate {
  yearName: L10n;
  animal: L10n;
  napAm: L10n;
  element: L10n;
}

/** Lunar date, can-chi year, zodiac animal and nạp âm for the UTC+7 calendar day containing `date`. */
export function lunarInfo(date: Date): LunarInfo {
  const local = new Date(date.getTime() + TZ * 3600000);
  const l = solarToLunar(local.getUTCFullYear(), local.getUTCMonth() + 1, local.getUTCDate());
  const can = (l.year + 6) % 10;
  const chi = (l.year + 8) % 12;
  const cycle = (((l.year - 1984) % 60) + 60) % 60;
  const [vi, en, el] = NAP_AM[Math.floor(cycle / 2)];
  return {
    ...l,
    yearName: { vi: `${CAN[can].vi} ${CHI[chi].name.vi}`, en: `${CAN[can].en} ${CHI[chi].name.en}` },
    animal: CHI[chi].animal,
    napAm: { vi, en },
    element: { vi: ELEMENT_VI[el], en: el[0].toUpperCase() + el.slice(1) },
  };
}
