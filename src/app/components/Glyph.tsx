/** Inline SVG glyph (zodiac sign, planet, element, suit, aspect…). PLACEHOLDER — replaced by the glyph pass. */
import type { GlyphId } from '@/core/types';
import { glyphPath } from '@/core/glyphs';

export interface GlyphProps {
  id: GlyphId;
  /** CSS px (default 20) */
  size?: number;
  /** Stroke width in the 100-unit design box (default 6) */
  stroke?: number;
  /** Accessible name; omit for decorative glyphs */
  title?: string;
  class?: string;
}

export function Glyph({ id, size = 20, stroke = 6, title, class: cls }: GlyphProps) {
  return (
    <svg
      class={cls}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      stroke-width={stroke}
      stroke-linecap="round"
      stroke-linejoin="round"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      <path d={glyphPath(id)} />
    </svg>
  );
}
