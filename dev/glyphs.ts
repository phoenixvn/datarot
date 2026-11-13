/**
 * Glyph contact sheet (plain DOM/SVG).
 *   /dev/glyphs.html            → every glyph at 120 px (with the 10-unit padding guide) and 20 px / 16 px
 *   /dev/glyphs.html?guides=0   → without guides
 * Sets `window.ready = true` when built.
 */
import { GLYPH_PATHS } from '@/core/glyphs';
import type { GlyphId } from '@/core/types';

const GROUPS: [string, GlyphId[]][] = [
  ['zodiac', ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces']],
  ['planets & points', ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'northNode', 'asc', 'mc']],
  ['elements', ['fire', 'water', 'air', 'earth']],
  ['suits', ['wands', 'cups', 'swords', 'pentacles']],
  ['aspects & marks', ['conjunction', 'sextile', 'square', 'trine', 'opposition', 'retrograde', 'star']],
];

const NS = 'http://www.w3.org/2000/svg';
const guides = new URLSearchParams(location.search).get('guides') !== '0';

function svg(id: GlyphId, size: number, withGuides: boolean): SVGSVGElement {
  const el = document.createElementNS(NS, 'svg');
  el.setAttribute('viewBox', '0 0 100 100');
  el.setAttribute('width', String(size));
  el.setAttribute('height', String(size));
  if (withGuides) {
    el.setAttribute('class', 'big');
    const g = document.createElementNS(NS, 'path');
    g.setAttribute('class', 'guide');
    g.setAttribute('d', 'M10 10 H90 V90 H10 Z M50 10 V90 M10 50 H90');
    el.append(g);
  }
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', GLYPH_PATHS[id]);
  p.setAttribute('fill', 'none');
  p.setAttribute('stroke', 'currentColor');
  p.setAttribute('stroke-width', '6');
  p.setAttribute('stroke-linecap', 'round');
  p.setAttribute('stroke-linejoin', 'round');
  el.append(p);
  return el;
}

const sheet = document.getElementById('sheet')!;
const listed = new Set<string>();
for (const [title, ids] of GROUPS) {
  const h = document.createElement('h2');
  h.textContent = title;
  const grid = document.createElement('div');
  grid.className = 'grid';
  for (const id of ids) {
    listed.add(id);
    const fig = document.createElement('figure');
    const row = document.createElement('div');
    row.className = 'row';
    row.append(svg(id, 120, guides), svg(id, 20, false), svg(id, 16, false));
    const cap = document.createElement('figcaption');
    cap.textContent = id;
    fig.append(row, cap);
    grid.append(fig);
  }
  sheet.append(h, grid);
}

// Guard against the sheet drifting out of sync with GlyphId.
const missing = Object.keys(GLYPH_PATHS).filter((id) => !listed.has(id));
if (missing.length) {
  const warn = document.createElement('h2');
  warn.textContent = `not on the sheet: ${missing.join(', ')}`;
  sheet.append(warn);
}

(window as unknown as { ready: boolean }).ready = true;
