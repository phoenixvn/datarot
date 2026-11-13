/**
 * Geocentric tropical positions, houses, aspects and the natal chart, on top of astronomy-engine.
 * Longitudes are apparent, in the true ecliptic and equinox of date.
 */
import * as Astronomy from 'astronomy-engine';
import { angleDiff, norm360 } from '@/core/tween';
import type {
  Aspect, BirthData, ChartPoint, Element, HouseSystem, Modality, MoonPhaseId, NatalChart, PlanetId, PointId, SignId,
} from '@/core/types';
import { ASPECTS, PLANET_IDS, getSign, signOfLongitude } from '@/data/astro/meta';
import { birthInstant, zonedToUtc } from './time';

const DEG = Math.PI / 180;
const BODY: Record<PlanetId, Astronomy.Body> = {
  sun: Astronomy.Body.Sun, moon: Astronomy.Body.Moon, mercury: Astronomy.Body.Mercury, venus: Astronomy.Body.Venus,
  mars: Astronomy.Body.Mars, jupiter: Astronomy.Body.Jupiter, saturn: Astronomy.Body.Saturn, uranus: Astronomy.Body.Uranus,
  neptune: Astronomy.Body.Neptune, pluto: Astronomy.Body.Pluto,
};

function lonLat(id: PlanetId, date: Date): { lon: number; lat: number } {
  const time = Astronomy.MakeTime(date);
  const eqj = Astronomy.GeoVector(BODY[id], time, true);
  const ect = Astronomy.RotateVector(Astronomy.Rotation_EQJ_ECT(time), eqj);
  const s = Astronomy.SphereFromVector(ect);
  return { lon: norm360(s.lon), lat: s.lat };
}

/** Mean lunar ascending node (Meeus), degrees. */
function meanNode(date: Date): number {
  const T = (date.getTime() / 86400000 + 2440587.5 - 2451545) / 36525;
  return norm360(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441);
}

export interface EphemPoint { lon: number; lat: number; speed: number; retrograde: boolean }

export function bodyEcliptic(id: PlanetId | 'northNode', date: Date): EphemPoint {
  if (id === 'northNode') return { lon: meanNode(date), lat: 0, speed: -0.05295, retrograde: true };
  const p = lonLat(id, date);
  const h = 0.25 * 86400000;
  const a = lonLat(id, new Date(date.getTime() - h)).lon;
  const b = lonLat(id, new Date(date.getTime() + h)).lon;
  const speed = angleDiff(a, b) / 0.5;
  return { ...p, speed, retrograde: speed < 0 };
}

const toPoint = (id: PointId, lon: number, lat = 0, speed = 0, house = 0): ChartPoint => {
  const l = norm360(lon);
  return { id, lon: l, lat, speed, retrograde: speed < 0, sign: signOfLongitude(l), signDeg: l % 30, house };
};

/** The ten planets and the node at an instant (house 0) — for transits and the daily sky. */
export function chartPointsAt(date: Date): ChartPoint[] {
  return [...PLANET_IDS, 'northNode' as const].map((id) => {
    const e = bodyEcliptic(id, date);
    return toPoint(id, e.lon, e.lat, e.speed);
  });
}

export function obliquity(date: Date): number {
  const T = (date.getTime() / 86400000 + 2440587.5 - 2451545) / 36525;
  return 23.4392911 - 0.0130042 * T;
}

export function angles(date: Date, lat: number, lon: number): { asc: number; mc: number; armc: number; eps: number } {
  const armc = norm360(Astronomy.SiderealTime(date) * 15 + lon);
  const eps = obliquity(date);
  const a = armc * DEG;
  const e = eps * DEG;
  const mc = norm360(Math.atan2(Math.sin(a), Math.cos(a) * Math.cos(e)) / DEG);
  let asc = norm360(Math.atan2(Math.cos(a), -(Math.sin(a) * Math.cos(e) + Math.tan(lat * DEG) * Math.sin(e))) / DEG);
  // The Ascendant is the eastern intersection: it lies within 180° ahead of the Midheaven.
  if (angleDiff(mc, asc) < 0) asc = norm360(asc + 180);
  return { asc, mc, armc, eps };
}

export function houseCusps(date: Date, lat: number, lon: number, system: HouseSystem): { cusps: number[]; asc: number; mc: number; system: HouseSystem } {
  const { asc, mc, armc, eps } = angles(date, lat, lon);
  const whole = (): number[] => Array.from({ length: 12 }, (_, i) => norm360(Math.floor(asc / 30) * 30 + i * 30));
  if (system === 'whole' || Math.abs(lat) > 66) return { cusps: whole(), asc, mc, system: 'whole' };
  const e = eps * DEG;
  const phi = lat * DEG;
  // Placidus: iterate the right ascension whose semi-arc fraction matches the cusp.
  const cusp = (start: number, ra: (ad: number) => number): number => {
    let r = start;
    for (let i = 0; i < 30; i++) {
      const dec = Math.atan(Math.tan(e) * Math.sin(r * DEG));
      const ad = Math.asin(Math.max(-1, Math.min(1, Math.tan(phi) * Math.tan(dec)))) / DEG;
      r = ra(ad);
    }
    return norm360(Math.atan2(Math.sin(r * DEG), Math.cos(r * DEG) * Math.cos(e)) / DEG);
  };
  const c11 = cusp(armc + 30, (ad) => armc + (90 + ad) / 3);
  const c12 = cusp(armc + 60, (ad) => armc + (2 * (90 + ad)) / 3);
  const c2 = cusp(armc + 120, (ad) => armc + 180 - (2 * (90 - ad)) / 3);
  const c3 = cusp(armc + 150, (ad) => armc + 180 - (90 - ad) / 3);
  const cusps = [asc, c2, c3, norm360(mc + 180), norm360(c11 + 180), norm360(c12 + 180), norm360(asc + 180), norm360(c2 + 180), norm360(c3 + 180), mc, c11, c12];
  if (cusps.some((c) => !Number.isFinite(c))) return { cusps: whole(), asc, mc, system: 'whole' };
  return { cusps, asc, mc, system: 'placidus' };
}

export function houseOf(lon: number, cusps: number[]): number {
  for (let i = 0; i < 12; i++) {
    const span = norm360(cusps[(i + 1) % 12] - cusps[i]);
    if (norm360(lon - cusps[i]) < span) return i + 1;
  }
  return 1;
}

export function findAspects(points: Array<Pick<ChartPoint, 'id' | 'lon' | 'speed'>>, orbScale = 1): Aspect[] {
  const out: Aspect[] = [];
  const isAngle = (id: PointId): boolean => id === 'asc' || id === 'mc';
  const isLum = (id: PointId): boolean => id === 'sun' || id === 'moon';
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i];
      const b = points[j];
      if (isAngle(a.id) && isAngle(b.id)) continue;
      const sep = Math.abs(angleDiff(a.lon, b.lon));
      for (const asp of ASPECTS) {
        const node = a.id === 'northNode' || b.id === 'northNode';
        if (node && asp.type !== 'conjunction' && asp.type !== 'opposition') continue;
        let orb = asp.orb + (isLum(a.id) || isLum(b.id) ? 2 : 0);
        if (isAngle(a.id) || isAngle(b.id)) orb *= 0.6;
        orb *= orbScale;
        const off = Math.abs(sep - asp.angle);
        if (off <= orb) {
          const later = Math.abs(angleDiff(a.lon + a.speed * 0.1, b.lon + b.speed * 0.1));
          out.push({ a: a.id, b: b.id, type: asp.type, angle: sep, orb: off, applying: Math.abs(later - asp.angle) < off });
          break;
        }
      }
    }
  }
  return out.sort((x, y) => x.orb - y.orb);
}

export function computeChart(birth: BirthData, opts: { houseSystem?: HouseSystem } = {}): NatalChart {
  const { utc, timeKnown } = birthInstant(birth);
  const points = chartPointsAt(utc);
  let cusps: number[] = [];
  let asc = NaN;
  let mc = NaN;
  let system: HouseSystem = opts.houseSystem ?? 'placidus';
  if (timeKnown) {
    const h = houseCusps(utc, birth.place.lat, birth.place.lon, system);
    cusps = h.cusps;
    asc = h.asc;
    mc = h.mc;
    system = h.system;
    for (const p of points) p.house = houseOf(p.lon, cusps);
    points.push(toPoint('asc', asc, 0, 0, 1), toPoint('mc', mc, 0, 0, 10));
  }
  const elements: Record<Element, number> = { fire: 0, water: 0, air: 0, earth: 0 };
  const modalities: Record<Modality, number> = { cardinal: 0, fixed: 0, mutable: 0 };
  for (const p of points) {
    if (p.id === 'northNode' || p.id === 'mc') continue;
    const w = p.id === 'sun' || p.id === 'moon' || p.id === 'asc' ? 2 : 1;
    const s = getSign(p.sign);
    elements[s.element] += w;
    modalities[s.modality] += w;
  }
  return { utc: utc.toISOString(), place: birth.place, timeKnown, houseSystem: system, points, cusps, asc, mc, aspects: findAspects(points), elements, modalities };
}

/** Sun sign at local noon of a calendar day (accurate on cusp days). */
export function sunSignOn(date: string, tz = 'UTC'): SignId {
  return signOfLongitude(lonLat('sun', zonedToUtc(date, '12:00', tz)).lon);
}

export interface MoonInfo {
  /** 0 = new, 90 = first quarter, 180 = full */
  phaseAngle: number;
  illumination: number;
  phase: MoonPhaseId;
  lon: number;
  sign: SignId;
  nextNew: Date;
  nextFull: Date;
}

export function moonInfo(date: Date): MoonInfo {
  const a = Astronomy.MoonPhase(date);
  const phase: MoonPhaseId =
    a < 6 || a >= 354 ? 'new' : a < 84 ? 'waxingCrescent' : a < 96 ? 'firstQuarter' : a < 174 ? 'waxingGibbous'
    : a < 186 ? 'full' : a < 264 ? 'waningGibbous' : a < 276 ? 'lastQuarter' : 'waningCrescent';
  const lon = lonLat('moon', date).lon;
  return {
    phaseAngle: a,
    illumination: (1 - Math.cos(a * DEG)) / 2,
    phase,
    lon,
    sign: signOfLongitude(lon),
    nextNew: Astronomy.SearchMoonPhase(0, date, 40)!.date,
    nextFull: Astronomy.SearchMoonPhase(180, date, 40)!.date,
  };
}
