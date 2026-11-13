/**
 * Vector glyphs for zodiac signs, planets, elements, suits and aspects.
 * Each glyph is stroke-only SVG path data designed on a 100 × 100 box (stroke ≈ 6, round caps/joins),
 * so the same data renders in the DOM (`<Glyph>`), on Canvas2D (`drawGlyph`) and as particle shapes.
 *
 * Design grid: ink stays inside 13…87 (≥ 10 units of padding once the stroke is applied), glyphs are
 * optically centred on (50, 50), and counters are never tighter than ~10 units so they stay open at 16 px.
 * Contact sheet: /dev/glyphs.html
 */
import type { GlyphId } from './types';

const RING = 'M50 14 A36 36 0 1 1 49.9 14 Z';

/** Full circle as two half arcs (a single 360° arc is degenerate in SVG). */
const circle = (cx: number, cy: number, r: number): string =>
  `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;

const TRI_UP = 'M50 17 L86 79 L14 79 Z';
const TRI_DOWN = 'M14 21 L86 21 L50 83 Z';
/** Shared "C" of the AC / MC monograms. */
const MONO_C = 'M87 39 C83 30 77 25 70 25 C58 25 52 36 52 50 C52 64 58 75 70 75 C77 75 83 70 87 61';

export const GLYPH_PATHS: Record<GlyphId, string> = {
  // ── zodiac ──
  aries: 'M50 86 L50 42 C50 24 41 14 30 14 C20 14 14 21 14 30 C14 38 19 44 26 46 M50 42 C50 24 59 14 70 14 C80 14 86 21 86 30 C86 38 81 44 74 46',
  taurus: `${circle(50, 63, 22)} M20 14 C22 30 34 41 50 41 C66 41 78 30 80 14`,
  gemini: 'M20 15 Q50 30 80 15 M20 85 Q50 70 80 85 M38 22 L38 78 M62 22 L62 78',
  cancer: `${circle(27, 41, 11)} M16 41 C16 27 34 18 52 18 C66 18 79 24 86 35 ${circle(73, 59, 11)} M84 59 C84 73 66 82 48 82 C34 82 21 76 14 65`,
  leo: `${circle(29, 59, 11)} M37 51 C30 38 30 14 52 14 C74 14 70 40 62 56 C56 68 58 85 70 85 C78 85 84 80 86 72`,
  virgo: 'M14 20 L14 70 M14 32 C14 20 32 20 32 32 L32 70 M32 32 C32 20 50 20 50 32 L50 86 M50 36 C56 24 80 24 80 44 C80 60 62 72 36 84',
  libra: 'M14 83 L86 83 M14 63 L35 63 C29 56 26 48 26 41 C26 27 37 17 50 17 C63 17 74 27 74 41 C74 48 71 56 65 63 L86 63',
  scorpio: 'M14 20 L14 70 M14 32 C14 20 32 20 32 32 L32 70 M32 32 C32 20 50 20 50 32 L50 68 C50 78 56 83 64 83 C74 83 81 76 82 60 M71 68 L82 58 L87 71',
  sagittarius: 'M16 84 L84 16 M50 16 L84 16 L84 50 M24 44 L56 76',
  capricorn: 'M14 20 L30 62 L44 30 C48 18 62 18 62 32 L62 54 C62 74 86 76 86 62 C86 50 66 48 62 60 C58 72 54 86 40 86',
  aquarius: 'M14 44 L26 28 L38 44 L50 28 L62 44 L74 28 L86 44 M14 74 L26 58 L38 74 L50 58 L62 74 L74 58 L86 74',
  pisces: 'M22 14 C39 32 39 68 22 86 M78 14 C61 32 61 68 78 86 M16 50 L84 50',

  // ── planets & points ──
  sun: `${circle(50, 50, 35)} ${circle(50, 50, 2)}`,
  moon: 'M27 14 A36 36 0 1 1 27 86 A46 46 0 0 0 27 14 Z',
  mercury: `M35 13 A15 15 0 0 0 65 13 ${circle(50, 43, 15)} M50 58 L50 87 M38 73 L62 73`,
  venus: `${circle(50, 36, 22)} M50 58 L50 87 M34 73 L66 73`,
  mars: `${circle(40, 60, 24)} M57 43 L84 16 M60 16 L84 16 L84 40`,
  jupiter: 'M22 27 C27 15 47 13 49 30 C50 43 37 55 18 63 L84 63 M67 20 L67 86',
  saturn: 'M36 14 L36 72 M22 27 L52 27 M36 50 C42 38 68 34 70 52 C71 64 59 70 60 79 C61 86 70 88 77 81',
  uranus: `M22 14 L22 58 M78 14 L78 58 M22 36 L78 36 M50 36 L50 66 ${circle(50, 76, 10)}`,
  neptune: 'M18 18 C18 44 30 55 50 55 C70 55 82 44 82 18 M50 14 L50 86 M33 72 L67 72',
  pluto: 'M28 14 L28 86 L72 86 M28 14 L50 14 C76 14 76 52 50 52 L28 52',
  northNode: `M30 69 C10 50 20 16 50 16 C80 16 90 50 70 69 ${circle(25, 76, 8)} ${circle(75, 76, 8)}`,
  asc: `M13 75 L28 25 L43 75 M18.5 58 L37.5 58 ${MONO_C}`,
  mc: `M12 75 L12 25 L27.5 56 L43 25 L43 75 ${MONO_C}`,

  // ── elements ──
  fire: TRI_UP,
  water: TRI_DOWN,
  air: `${TRI_UP} M21 54 L79 54`,
  earth: `${TRI_DOWN} M21 46 L79 46`,

  // ── suits ──
  wands: 'M26 86 L70 20 M54 44 C43 42 36 33 37 20 C49 23 56 32 54 44 Z M45 58 C56 64 68 62 77 53 C67 45 54 46 45 58 Z',
  cups: 'M24 16 L76 16 C76 42 66 54 50 54 C34 54 24 42 24 16 Z M50 54 L50 84 M32 84 L68 84',
  swords: 'M50 13 L59 27 L59 63 L41 63 L41 27 Z M27 63 L73 63 M50 63 L50 87',
  pentacles: `${circle(50, 50, 36)} M50 14 L71.2 79.1 L15.8 38.9 L84.2 38.9 L28.8 79.1 Z`,

  // ── aspects ──
  conjunction: `${circle(40, 62, 22)} M56 46 L84 18`,
  sextile: 'M50 14 L50 86 M19 32 L81 68 M19 68 L81 32',
  square: 'M18 18 L82 18 L82 82 L18 82 Z',
  trine: TRI_UP,
  opposition: `${circle(29, 71, 15)} ${circle(71, 29, 15)} M40 60 L60 40`,

  retrograde: 'M26 86 L26 14 L48 14 C70 14 70 48 48 48 L26 48 M45 48 L76 86 M55 84 L78 60',
  star: 'M50 12 Q54 46 88 50 Q54 54 50 88 Q46 54 12 50 Q46 46 50 12 Z',
};

/** SVG path data (100 × 100 box) for a glyph; falls back to a plain ring. */
export function glyphPath(id: GlyphId): string {
  return GLYPH_PATHS[id] ?? RING;
}

/** Stroke a glyph centred at (cx, cy) with the given box size, using the context's current strokeStyle. */
export function drawGlyph(
  g: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  id: GlyphId,
  cx: number,
  cy: number,
  size: number,
  strokeWidth = 6,
): void {
  g.save();
  g.translate(cx - size / 2, cy - size / 2);
  g.scale(size / 100, size / 100);
  g.lineWidth = strokeWidth;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.stroke(new Path2D(glyphPath(id)));
  g.restore();
}
