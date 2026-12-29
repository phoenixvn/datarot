import * as Astronomy from 'astronomy-engine';
import { describe, expect, it } from 'vitest';
import { angles, bodyEcliptic, computeChart, houseCusps, lunarInfo, moonInfo, solarToLunar, zonedToUtc } from '@/astro';
import { angleDiff } from '@/core/tween';

const J2000 = new Date('2000-01-01T12:00:00Z');
const near = (a: number, b: number, tol: number) => expect(Math.abs(angleDiff(a, b)), `${a} vs ${b}`).toBeLessThan(tol);

describe('ephemeris', () => {
  it('matches reference longitudes at J2000', () => {
    const ref = { sun: 280.37, moon: 223.32, mercury: 271.89, venus: 241.57, mars: 327.96, jupiter: 25.25, saturn: 40.4, uranus: 314.81, neptune: 303.19, pluto: 251.45, northNode: 125.07 } as const;
    for (const [id, lon] of Object.entries(ref)) near(bodyEcliptic(id as keyof typeof ref, J2000).lon, lon, 0.15);
  });
  it('puts the Sun at 0° at the March equinox', () => {
    for (const y of [1960, 2026, 2060]) near(bodyEcliptic('sun', Astronomy.Seasons(y).mar_equinox.date).lon, 0, 0.01);
  });
  it('knows retrogrades', () => {
    expect(bodyEcliptic('mercury', new Date('2023-04-25T00:00:00Z')).retrograde).toBe(true);
    expect(bodyEcliptic('mercury', new Date('2023-06-15T00:00:00Z')).retrograde).toBe(false);
    expect(bodyEcliptic('venus', new Date('2023-08-10T00:00:00Z')).retrograde).toBe(true);
  });
});

describe('houses', () => {
  it('ascendant is on the eastern horizon, midheaven on the meridian', () => {
    const cases: Array<[string, number, number]> = [['1990-05-15T01:30:00Z', 21.03, 105.85], ['2001-11-03T18:10:00Z', -33.87, 151.21], ['1975-02-20T07:45:00Z', 51.5, -0.13], ['2012-08-08T23:00:00Z', 40.7, -74]];
    for (const [iso, lat, lon] of cases) {
      const date = new Date(iso);
      const { asc, mc } = angles(date, lat, lon);
      const obs = new Astronomy.Observer(lat, lon, 0);
      const hor = (l: number) => {
        const time = Astronomy.MakeTime(date);
        const v = Astronomy.VectorFromSphere(new Astronomy.Spherical(0, l, 1), time);
        const h = Astronomy.RotateVector(Astronomy.CombineRotation(Astronomy.Rotation_ECT_EQD(time), Astronomy.Rotation_EQD_HOR(time, obs)), v);
        return Astronomy.HorizonFromVector(h, '');
      };
      const a = hor(asc);
      expect(Math.abs(a.lat), `asc altitude ${iso}`).toBeLessThan(0.1);
      expect(a.lon).toBeGreaterThan(0);
      expect(a.lon).toBeLessThan(180);
      const m = hor(mc);
      expect(Math.min(Math.abs(angleDiff(m.lon, 180)), Math.abs(angleDiff(m.lon, 0))), `mc azimuth ${iso}`).toBeLessThan(0.1);
      expect(m.lat).toBeGreaterThan(0);
      const { cusps } = houseCusps(date, lat, lon, 'placidus');
      for (let i = 0; i < 12; i++) expect(angleDiff(cusps[i], cusps[(i + 1) % 12])).toBeGreaterThan(0);
    }
  });
  it('computes a chart for Hà Nội', () => {
    const place = { name: 'Hà Nội', lat: 21.0285, lon: 105.8542, tz: 'Asia/Ho_Chi_Minh' };
    expect(zonedToUtc('1990-05-15', '08:30', place.tz).toISOString()).toBe('1990-05-15T01:30:00.000Z');
    const c = computeChart({ date: '1990-05-15', time: '08:30', place });
    const sun = c.points[0];
    expect(sun.sign).toBe('taurus');
    expect(c.points.map((p) => p.id)).toContain('asc');
    expect(c.points.every((p) => p.house >= 1 && p.house <= 12)).toBe(true);
    const n = computeChart({ date: '1990-05-15', time: null, place });
    expect(n.timeKnown).toBe(false);
    expect(n.cusps).toHaveLength(0);
  });
});

describe('moon and lunar calendar', () => {
  it('finds the 2024-04-08 new moon', () => {
    const m = moonInfo(new Date('2024-04-08T18:21:00Z'));
    expect(m.phase).toBe('new');
    expect(m.illumination).toBeLessThan(0.01);
  });
  it('knows Tết', () => {
    const tet: Array<[number, number, number]> = [[1985, 1, 21], [2000, 2, 5], [2007, 2, 17], [2020, 1, 25], [2024, 2, 10], [2025, 1, 29], [2026, 2, 17], [2027, 2, 6], [2030, 2, 2]];
    for (const [y, m, d] of tet) expect(solarToLunar(y, m, d), `${y}`).toMatchObject({ day: 1, month: 1, year: y, leap: false });
    expect(solarToLunar(2024, 9, 17)).toMatchObject({ day: 15, month: 8 });
  });
  it('names years', () => {
    const i = lunarInfo(new Date('2026-06-01T05:00:00Z'));
    expect(i.yearName.vi).toBe('Bính Ngọ');
    expect(i.animal.en).toBe('Horse');
    expect(i.napAm.vi).toBe('Thiên Hà Thủy');
    expect(lunarInfo(new Date('1990-06-01T05:00:00Z')).napAm.vi).toBe('Lộ Bàng Thổ');
  });
});
