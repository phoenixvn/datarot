/**
 * Vector glyphs for zodiac signs, planets, elements, suits and aspects.
 * Each glyph is stroke-only SVG path data designed on a 100 × 100 box (stroke ≈ 6, round caps/joins),
 * so the same data renders in the DOM (`<Glyph>`), on Canvas2D (`drawGlyph`) and as particle shapes.
 * PLACEHOLDER data — replaced by the glyph pass.
 */
import type { GlyphId } from './types';

const RING = 'M50 14 A36 36 0 1 1 49.9 14 Z';

export const GLYPH_PATHS: Partial<Record<GlyphId, string>> = {};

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
