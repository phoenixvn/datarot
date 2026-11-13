/** Draws a natal chart wheel with Canvas2D (used as a 3D texture and for share images). */
import { drawGlyph } from '@/core/glyphs';
import type { NatalChart, PointId } from '@/core/types';
import { ASPECTS, ELEMENT_COLOR, POINT_COLOR, SIGNS } from '@/data/astro/meta';

const DEG = Math.PI / 180;

/**
 * Chart convention: the Ascendant (or 0° Aries when the time is unknown) sits at 9 o'clock and
 * longitude increases counter-clockwise.
 */
export function drawChartWheel(g: CanvasRenderingContext2D, chart: NatalChart | null, size: number, focus: PointId | null = null): void {
  const c = size / 2;
  const R = size * 0.47;
  const base = chart && chart.timeKnown ? chart.asc : 0;
  const ang = (lon: number): number => Math.PI + (lon - base) * DEG;
  const pt = (lon: number, r: number): [number, number] => [c + Math.cos(ang(lon)) * r, c - Math.sin(ang(lon)) * r];
  const gold = '#d8b05a';
  const goldHi = '#f7e3a8';

  g.clearRect(0, 0, size, size);
  g.lineCap = 'round';
  const disc = g.createRadialGradient(c, c, 0, c, c, R);
  disc.addColorStop(0, 'rgba(20,18,64,0.55)');
  disc.addColorStop(1, 'rgba(6,8,30,0.82)');
  g.fillStyle = disc;
  g.beginPath();
  g.arc(c, c, R, 0, Math.PI * 2);
  g.fill();

  const rIn = R * 0.82;
  const rPlanet = R * 0.68;
  const rAspect = R * 0.5;

  // Zodiac band, tinted by element.
  SIGNS.forEach((s, i) => {
    const a0 = ang(i * 30);
    const a1 = ang(i * 30 + 30);
    g.beginPath();
    g.arc(c, c, R, -a0, -a1, true);
    g.arc(c, c, rIn, -a1, -a0, false);
    g.closePath();
    g.globalAlpha = 0.16;
    g.fillStyle = ELEMENT_COLOR[s.element];
    g.fill();
    g.globalAlpha = 1;
    const [x, y] = pt(i * 30 + 15, (R + rIn) / 2);
    g.strokeStyle = goldHi;
    drawGlyph(g, s.id, x, y, R * 0.105, 7);
  });
  g.strokeStyle = gold;
  g.lineWidth = size * 0.003;
  for (const r of [R, rIn, rAspect]) {
    g.beginPath();
    g.arc(c, c, r, 0, Math.PI * 2);
    g.stroke();
  }
  for (let d = 0; d < 360; d += 5) {
    const len = d % 30 === 0 ? R - rIn : d % 10 === 0 ? R * 0.035 : R * 0.018;
    const [x0, y0] = pt(d, rIn);
    const [x1, y1] = pt(d, rIn + len);
    g.globalAlpha = d % 30 === 0 ? 0.9 : 0.5;
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x1, y1);
    g.stroke();
  }
  g.globalAlpha = 1;
  if (!chart) return;

  // Houses.
  if (chart.timeKnown) {
    chart.cusps.forEach((cusp, i) => {
      const axis = i % 3 === 0;
      const [x0, y0] = pt(cusp, rAspect);
      const [x1, y1] = pt(cusp, rIn);
      g.strokeStyle = axis ? goldHi : 'rgba(216,176,90,0.45)';
      g.lineWidth = size * (axis ? 0.0045 : 0.002);
      g.beginPath();
      g.moveTo(x0, y0);
      g.lineTo(x1, y1);
      g.stroke();
      const next = chart.cusps[(i + 1) % 12];
      const mid = cusp + (((next - cusp) % 360) + 360) % 360 / 2;
      const [nx, ny] = pt(mid, rAspect + R * 0.045);
      g.fillStyle = 'rgba(236,230,214,0.6)';
      g.font = `500 ${size * 0.022}px "Be Vietnam Pro", sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(i + 1), nx, ny);
    });
    const tag = (lon: number, text: string): void => {
      const [x, y] = pt(lon, R * 1.045);
      g.fillStyle = goldHi;
      g.font = `600 ${size * 0.026}px "Cinzel", serif`;
      g.fillText(text, x, y);
    };
    tag(chart.asc, 'AC');
    tag(chart.mc, 'MC');
  }

  // Aspect web.
  const lonOf = new Map(chart.points.map((p) => [p.id, p.lon]));
  for (const a of chart.aspects) {
    if (a.type === 'conjunction') continue;
    const meta = ASPECTS.find((m) => m.type === a.type)!;
    const [x0, y0] = pt(lonOf.get(a.a)!, rAspect);
    const [x1, y1] = pt(lonOf.get(a.b)!, rAspect);
    const hot = focus && (a.a === focus || a.b === focus);
    g.strokeStyle = meta.color;
    g.globalAlpha = focus ? (hot ? 0.95 : 0.08) : Math.max(0.18, 0.75 - a.orb / 10);
    g.lineWidth = size * (hot ? 0.004 : 0.0022);
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x1, y1);
    g.stroke();
  }
  g.globalAlpha = 1;

  // Planets, fanned apart when they crowd each other.
  const bodies = chart.points.filter((p) => p.id !== 'asc' && p.id !== 'mc').map((p) => ({ p, shown: p.lon }));
  bodies.sort((a, b) => a.p.lon - b.p.lon);
  for (let pass = 0; pass < 6; pass++) {
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      const b = bodies[(i + 1) % bodies.length];
      const gap = (((b.shown - a.shown) % 360) + 360) % 360;
      if (gap < 9) {
        a.shown -= (9 - gap) / 2;
        b.shown += (9 - gap) / 2;
      }
    }
  }
  for (const { p, shown } of bodies) {
    const dimmed = focus && focus !== p.id;
    g.globalAlpha = dimmed ? 0.3 : 1;
    const [tx, ty] = pt(p.lon, rIn);
    const [x, y] = pt(shown, rPlanet);
    const [lx, ly] = pt(shown, rPlanet + R * 0.07);
    g.strokeStyle = 'rgba(236,230,214,0.4)';
    g.lineWidth = size * 0.0015;
    g.beginPath();
    g.moveTo(tx, ty);
    g.lineTo(lx, ly);
    g.stroke();
    const color = POINT_COLOR[p.id];
    const r = R * (focus === p.id ? 0.062 : 0.048);
    const halo = g.createRadialGradient(x, y, 0, x, y, r * 2);
    halo.addColorStop(0, color + 'aa');
    halo.addColorStop(1, color + '00');
    g.fillStyle = halo;
    g.beginPath();
    g.arc(x, y, r * 2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(6,8,30,0.9)';
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = color;
    g.lineWidth = size * 0.003;
    g.stroke();
    drawGlyph(g, p.id, x, y, r * 1.45, 8);
    if (p.retrograde && p.id !== 'northNode') {
      g.strokeStyle = '#ff9a9a';
      drawGlyph(g, 'retrograde', x + r * 1.05, y + r * 0.95, r * 0.8, 9);
    }
  }
  g.globalAlpha = 1;
}
