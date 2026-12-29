/** A compact list of birth/observing places. Coordinates in degrees; IANA time zones. */
import type { Place } from '@/core/types';

const c = (name: string, country: string, lat: number, lon: number, tz: string): Place => ({ name, country, lat, lon, tz });
const VN = 'Asia/Ho_Chi_Minh';

export const CITIES: readonly Place[] = [
  c('Hà Nội', 'VN', 21.0285, 105.8542, VN), c('TP. Hồ Chí Minh', 'VN', 10.7769, 106.7009, VN), c('Đà Nẵng', 'VN', 16.0544, 108.2022, VN),
  c('Hải Phòng', 'VN', 20.8449, 106.6881, VN), c('Cần Thơ', 'VN', 10.0452, 105.7469, VN), c('Huế', 'VN', 16.4637, 107.5909, VN),
  c('Nha Trang', 'VN', 12.2388, 109.1967, VN), c('Đà Lạt', 'VN', 11.9404, 108.4583, VN), c('Biên Hòa', 'VN', 10.9574, 106.8427, VN),
  c('Vũng Tàu', 'VN', 10.346, 107.0843, VN), c('Buôn Ma Thuột', 'VN', 12.6675, 108.0383, VN), c('Quy Nhơn', 'VN', 13.783, 109.2197, VN),
  c('Vinh', 'VN', 18.6796, 105.6813, VN), c('Thanh Hóa', 'VN', 19.8067, 105.7852, VN), c('Hạ Long', 'VN', 20.9712, 107.0448, VN),
  c('Thái Nguyên', 'VN', 21.5942, 105.8482, VN), c('Nam Định', 'VN', 20.4388, 106.1621, VN), c('Phan Thiết', 'VN', 10.9289, 108.1021, VN),
  c('Long Xuyên', 'VN', 10.3864, 105.4352, VN), c('Rạch Giá', 'VN', 10.0125, 105.0809, VN), c('Cà Mau', 'VN', 9.1769, 105.1524, VN),
  c('Pleiku', 'VN', 13.9833, 108.0, VN), c('Mỹ Tho', 'VN', 10.36, 106.36, VN), c('Lào Cai', 'VN', 22.4856, 103.9707, VN),
  c('Phú Quốc', 'VN', 10.2899, 103.984, VN), c('Hội An', 'VN', 15.8801, 108.338, VN),
  c('Bangkok', 'TH', 13.7563, 100.5018, 'Asia/Bangkok'), c('Singapore', 'SG', 1.3521, 103.8198, 'Asia/Singapore'),
  c('Tokyo', 'JP', 35.6762, 139.6503, 'Asia/Tokyo'), c('Seoul', 'KR', 37.5665, 126.978, 'Asia/Seoul'),
  c('Beijing', 'CN', 39.9042, 116.4074, 'Asia/Shanghai'), c('Hong Kong', 'HK', 22.3193, 114.1694, 'Asia/Hong_Kong'),
  c('Taipei', 'TW', 25.033, 121.5654, 'Asia/Taipei'), c('Kuala Lumpur', 'MY', 3.139, 101.6869, 'Asia/Kuala_Lumpur'),
  c('Jakarta', 'ID', -6.2088, 106.8456, 'Asia/Jakarta'), c('Manila', 'PH', 14.5995, 120.9842, 'Asia/Manila'),
  c('Phnom Penh', 'KH', 11.5564, 104.9282, 'Asia/Phnom_Penh'), c('Vientiane', 'LA', 17.9757, 102.6331, 'Asia/Vientiane'),
  c('Delhi', 'IN', 28.6139, 77.209, 'Asia/Kolkata'), c('Dubai', 'AE', 25.2048, 55.2708, 'Asia/Dubai'),
  c('Sydney', 'AU', -33.8688, 151.2093, 'Australia/Sydney'), c('Melbourne', 'AU', -37.8136, 144.9631, 'Australia/Melbourne'),
  c('London', 'GB', 51.5074, -0.1278, 'Europe/London'), c('Paris', 'FR', 48.8566, 2.3522, 'Europe/Paris'),
  c('Berlin', 'DE', 52.52, 13.405, 'Europe/Berlin'), c('Prague', 'CZ', 50.0755, 14.4378, 'Europe/Prague'),
  c('Warsaw', 'PL', 52.2297, 21.0122, 'Europe/Warsaw'), c('Moscow', 'RU', 55.7558, 37.6173, 'Europe/Moscow'),
  c('New York', 'US', 40.7128, -74.006, 'America/New_York'), c('Los Angeles', 'US', 34.0522, -118.2437, 'America/Los_Angeles'),
  c('San Jose', 'US', 37.3382, -121.8863, 'America/Los_Angeles'), c('Houston', 'US', 29.7604, -95.3698, 'America/Chicago'),
  c('Toronto', 'CA', 43.6532, -79.3832, 'America/Toronto'), c('Vancouver', 'CA', 49.2827, -123.1207, 'America/Vancouver'),
  c('São Paulo', 'BR', -23.5505, -46.6333, 'America/Sao_Paulo'), c('Cairo', 'EG', 30.0444, 31.2357, 'Africa/Cairo'),
];

export const DEFAULT_PLACE: Place = CITIES[0];

/** Accent- and case-insensitive key ("Đà Nẵng" → "da nang"). */
export const foldText = (s: string): string =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();

const ALIASES: Record<string, string> = { 'sai gon': 'TP. Hồ Chí Minh', saigon: 'TP. Hồ Chí Minh', hcm: 'TP. Hồ Chí Minh', 'ho chi minh': 'TP. Hồ Chí Minh', hanoi: 'Hà Nội', danang: 'Đà Nẵng' };

export function searchCities(query: string, limit = 8): Place[] {
  const q = foldText(query);
  if (!q) return CITIES.slice(0, limit);
  const alias = Object.entries(ALIASES).find(([k]) => k.startsWith(q) || q.startsWith(k))?.[1];
  const scored = CITIES.map((p) => {
    const k = foldText(p.name);
    const score = p.name === alias ? 0 : k === q ? 0 : k.startsWith(q) ? 1 : k.includes(q) ? 2 : 9;
    return { p, score };
  }).filter((x) => x.score < 9);
  return scored.sort((a, b) => a.score - b.score).slice(0, limit).map((x) => x.p);
}

export function nearestCity(lat: number, lon: number): Place {
  let best = CITIES[0];
  let bestD = Infinity;
  for (const p of CITIES) {
    const d = (p.lat - lat) ** 2 + ((p.lon - lon) * Math.cos((lat * Math.PI) / 180)) ** 2;
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}
