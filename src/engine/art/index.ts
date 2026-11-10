/**
 * Procedural card art entry points. Everything is drawn with Canvas2D at any resolution
 * (the same painters feed 3D textures, DOM thumbnails and share images).
 */
import { createRng } from '@/core/rng';
import type { CardId, Locale } from '@/core/types';
import { getCard } from '@/data/tarot/cards';
import { paintBack } from './back';
import { paintFrame } from './frame';
import { ELEMENT_ACCENT, FONT, PAL, label, withDesignSpace, type Art, type EmblemPainter } from './kit';
import { M00_05 } from './major/m00_05';
import { M06_10 } from './major/m06_10';
import { M11_16 } from './major/m11_16';
import { M17_21 } from './major/m17_21';
import { paintMinorEmblem } from './minor';

export { ensureFonts } from './kit';

const fallbackMajor: EmblemPainter = (g, { card }) => {
  g.strokeStyle = PAL.gold;
  g.lineWidth = 0.8;
  g.beginPath();
  g.arc(0, 0, 34, 0, Math.PI * 2);
  g.stroke();
  label(g, card.numeral, 0, 0, `600 30px ${FONT.caps}`, PAL.gold);
};

const MAJORS: Record<string, EmblemPainter> = { ...M00_05, ...M06_10, ...M11_16, ...M17_21 };

function emblemFor(id: CardId): EmblemPainter {
  return MAJORS[id] ?? (id.startsWith('major-') ? fallbackMajor : paintMinorEmblem);
}

/** Paint the illustrated face of a card onto a `w × h` area at the origin of `g` (aspect 7:12). */
export function paintCardFace(g: Art, cardId: CardId, w: number, h: number, locale: Locale): void {
  const card = getCard(cardId);
  g.save();
  const box = paintFrame(g, card, w, h, locale);
  withDesignSpace(g, box, () => {
    emblemFor(cardId)(g, { card, rng: createRng(`art:${cardId}`), accent: ELEMENT_ACCENT[card.element] });
  });
  g.restore();
}

/** Paint the shared card back onto a `w × h` area at the origin of `g`. */
export function paintCardBack(g: Art, w: number, h: number): void {
  g.save();
  paintBack(g, w, h);
  g.restore();
}
