/**
 * The four suit symbols, shared by pip and court cards.
 * PLACEHOLDER shapes — replaced by the art pass (the signature below is the contract).
 */
import type { Suit } from '@/core/types';
import { PAL, circle, starPath, type Art } from './kit';

export interface SuitSymbolOpts {
  /** Accent colour for the secondary detail (leaves, water line, hilt gem, inner star) */
  accent?: string;
  /** Radians, clockwise; 0 = upright (pointing up) */
  rotation?: number;
  /** 'simple' drops fine detail for small repeats (pips of 7–10) */
  detail?: 'full' | 'simple';
  alpha?: number;
}

/**
 * Draw one suit symbol centred at (cx, cy) in design units. `size` is the symbol's HEIGHT;
 * wands and swords are tall and narrow (≈ 0.22 × size wide), cups ≈ 0.62 × size, pentacles are round (= size).
 */
export function drawSuitSymbol(g: Art, suit: Suit, cx: number, cy: number, size: number, opts: SuitSymbolOpts = {}): void {
  g.save();
  g.translate(cx, cy);
  g.rotate(opts.rotation ?? 0);
  g.globalAlpha = opts.alpha ?? 1;
  g.strokeStyle = PAL.gold;
  g.lineWidth = 0.8;
  const h = size / 2;
  if (suit === 'pentacles') {
    circle(g, 0, 0, h);
    g.stroke();
    starPath(g, 0, 0, h * 0.8, h * 0.32, 5);
    g.stroke();
  } else if (suit === 'cups') {
    g.beginPath();
    g.moveTo(-h * 0.6, -h);
    g.quadraticCurveTo(-h * 0.6, 0, 0, 0);
    g.quadraticCurveTo(h * 0.6, 0, h * 0.6, -h);
    g.closePath();
    g.moveTo(0, 0);
    g.lineTo(0, h * 0.7);
    g.moveTo(-h * 0.4, h);
    g.lineTo(h * 0.4, h);
    g.stroke();
  } else {
    g.beginPath();
    g.moveTo(0, -h);
    g.lineTo(0, h);
    if (suit === 'swords') {
      g.moveTo(-h * 0.25, h * 0.55);
      g.lineTo(h * 0.25, h * 0.55);
    }
    g.stroke();
  }
  g.restore();
}
