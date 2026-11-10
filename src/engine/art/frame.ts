/**
 * Card frame: background, border, numeral and title cartouche. Returns the pixel box left for the emblem.
 * PLACEHOLDER implementation — replaced by the art pass.
 */
import type { Locale, TarotCard } from '@/core/types';
import { FONT, PAL, fitFont, goldGradient, roundRectPath, type Art, type Box } from './kit';

export function paintFrame(g: Art, card: TarotCard, w: number, h: number, locale: Locale): Box {
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, PAL.night1);
  bg.addColorStop(1, PAL.night0);
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  const m = w * 0.055;
  g.strokeStyle = goldGradient(g, 0, h);
  g.lineWidth = w * 0.006;
  roundRectPath(g, m, m, w - m * 2, h - m * 2, w * 0.04);
  g.stroke();

  g.fillStyle = PAL.gold;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `600 ${w * 0.07}px ${FONT.caps}`;
  g.fillText(card.numeral, w / 2, h * 0.085);
  const title = card.name[locale].toUpperCase();
  g.font = fitFont(g, title, '600', FONT.display, w * 0.075, w * 0.78);
  g.fillText(title, w / 2, h * 0.925);

  return { x: w * 0.1, y: h * 0.13, w: w * 0.8, h: h * 0.74 };
}
