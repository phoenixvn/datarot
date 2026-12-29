/**
 * ART KIT — shared palette and Canvas2D primitives for the procedurally drawn deck.
 *
 * Art direction: "celestial engraving". Deep-night backgrounds, gold line art in 2–3 line weights,
 * ONE accent colour per card (its element), fine star dots, strong symmetry, generous negative space.
 * Symbolic emblems only — no faces, no realistic figures.
 *
 * How the 3D card shader reads the painted image (so paint accordingly):
 *   • GOLD pixels (PAL.gold … PAL.goldHi hues) become metallic foil that glints with the view angle.
 *   • DARK pixels (luminance < ~0.12, i.e. the night background) become a "portal": parallax stars drift inside.
 *   • Near-white / very bright pixels bloom. Use PAL.white sparingly for stars, flames, moons.
 * So: keep backgrounds dark, draw line art in gold, and do not flood large areas with mid-tones.
 */
import type { Rng } from '@/core/rng';
import type { Element, TarotCard } from '@/core/types';

export type Art = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const PAL = {
  night0: '#04061a',
  night1: '#0a0f33',
  night2: '#1b1450',
  plum: '#2b1150',
  gold: '#d8b05a',
  goldHi: '#f7e3a8',
  goldLo: '#8a6628',
  ivory: '#f1e8d2',
  white: '#fffdf5',
  silver: '#cdd6ea',
  fire: '#ff7a45',
  water: '#49c2dc',
  air: '#b6c4ff',
  earth: '#7cc47a',
  rose: '#ec6f92',
  blood: '#b8283f',
  violet: '#9b7bff',
  ink: '#02030c',
} as const;

export const ELEMENT_ACCENT: Record<Element, string> = {
  fire: PAL.fire,
  water: PAL.water,
  air: PAL.air,
  earth: PAL.earth,
};

/** Fonts used on cards and in the UI. `ensureFonts()` must resolve before painting text. */
export const FONT = {
  display: '"Cormorant Garamond", "Times New Roman", serif',
  caps: '"Cinzel", "Cormorant Garamond", serif',
  body: '"Be Vietnam Pro", system-ui, sans-serif',
} as const;

let fontsReady: Promise<void> | null = null;

/** Wait for the web fonts used by canvas text. Safe to call many times. */
export function ensureFonts(): Promise<void> {
  if (!fontsReady) {
    if (typeof document === 'undefined' || !document.fonts) fontsReady = Promise.resolve();
    else {
      const specs = [
        '600 32px "Cormorant Garamond"',
        'italic 500 32px "Cormorant Garamond"',
        '600 32px "Cinzel"',
        '500 20px "Be Vietnam Pro"',
      ];
      // "ẠẾỞ" forces the Vietnamese subset to load too.
      fontsReady = Promise.all(specs.map((s) => document.fonts.load(s, 'DATAROT ẠẾỞđ')))
        .then(() => document.fonts.ready)
        .then(
          () => undefined,
          () => undefined,
        );
    }
  }
  return fontsReady;
}

export interface EmblemOpts {
  card: TarotCard;
  /** Deterministic per-card randomness (same card → same art) */
  rng: Rng;
  /** Element accent colour of the card */
  accent: string;
}

/**
 * Draws a card's central illustration. Called inside `withDesignSpace`, so coordinates are DESIGN UNITS:
 * x ∈ [-50, 50], y ∈ [-72, 72] (y grows downward), origin at the centre. Line widths are in the same units
 * (hairline ≈ 0.4, regular ≈ 0.8, bold ≈ 1.4). Stay inside the box; the frame is drawn separately.
 */
export type EmblemPainter = (g: Art, opts: EmblemOpts) => void;

export const DESIGN_W = 100;
export const DESIGN_H = 144;

/** Map design space (100 × 144, centred) onto a pixel box, preserving aspect (contain). */
export function withDesignSpace(g: Art, box: Box, draw: () => void): void {
  const s = Math.min(box.w / DESIGN_W, box.h / DESIGN_H);
  g.save();
  g.translate(box.x + box.w / 2, box.y + box.h / 2);
  g.scale(s, s);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  draw();
  g.restore();
}

// ───────────────────────────── styling ─────────────────────────────

/** Vertical gold gradient suitable for stroke/fill of line art spanning y0..y1. */
export function goldGradient(g: Art, y0: number, y1: number): CanvasGradient {
  const grad = g.createLinearGradient(0, y0, 0, y1);
  grad.addColorStop(0, PAL.goldHi);
  grad.addColorStop(0.45, PAL.gold);
  grad.addColorStop(1, PAL.goldLo);
  return grad;
}

export function setStroke(g: Art, color: string | CanvasGradient = PAL.gold, width = 0.8, alpha = 1): void {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.globalAlpha = alpha;
}

export function setFill(g: Art, color: string | CanvasGradient = PAL.gold, alpha = 1): void {
  g.fillStyle = color;
  g.globalAlpha = alpha;
}

/** Soft radial glow (additive). */
export function glow(g: Art, cx: number, cy: number, r: number, color: string = PAL.goldHi, alpha = 0.5): void {
  g.save();
  g.globalCompositeOperation = 'lighter';
  const grad = g.createRadialGradient(cx, cy, 0, cx, cy, r);
  grad.addColorStop(0, withAlpha(color, alpha));
  grad.addColorStop(0.4, withAlpha(color, alpha * 0.35));
  grad.addColorStop(1, withAlpha(color, 0));
  g.fillStyle = grad;
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

/** `#rrggbb` → `rgba(r,g,b,a)` */
export function withAlpha(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

// ───────────────────────────── shapes ─────────────────────────────

/** Adds a star polygon path (does not stroke/fill). */
export function starPath(g: Art, cx: number, cy: number, rOuter: number, rInner: number, points: number, rotation = -Math.PI / 2): void {
  g.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = rotation + (i * Math.PI) / points;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
}

/** Regular polygon path. */
export function polygonPath(g: Art, cx: number, cy: number, r: number, sides: number, rotation = -Math.PI / 2): void {
  g.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = rotation + (i * Math.PI * 2) / sides;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
}

/** Four-point sparkle: a tiny bright star with a soft halo. */
export function sparkle(g: Art, cx: number, cy: number, r: number, color: string = PAL.white, alpha = 1): void {
  g.save();
  g.globalAlpha = alpha;
  g.fillStyle = color;
  starPath(g, cx, cy, r, r * 0.22, 4);
  g.fill();
  g.restore();
  glow(g, cx, cy, r * 2.2, color, 0.35 * alpha);
}

/** Scatter fine star dots inside a rectangle (design units). */
export function starDust(g: Art, rng: Rng, x: number, y: number, w: number, h: number, count: number, color: string = PAL.ivory): void {
  g.save();
  g.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const px = x + rng.next() * w;
    const py = y + rng.next() * h;
    const r = 0.12 + rng.next() ** 3 * 0.5;
    g.globalAlpha = 0.25 + rng.next() * 0.6;
    g.beginPath();
    g.arc(px, py, r, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

/** Radial rays between r0 and r1. Strokes with the current stroke style. */
export function rays(g: Art, cx: number, cy: number, r0: number, r1: number, count: number, rotation = 0, altLength = 1): void {
  g.beginPath();
  for (let i = 0; i < count; i++) {
    const a = rotation + (i * Math.PI * 2) / count;
    const rr = i % 2 === 0 ? r1 : r0 + (r1 - r0) * altLength;
    g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  g.stroke();
}

/**
 * Crescent moon path (closed): the part of a disc of radius `r` not covered by an equal disc shifted by
 * `thickness * 2r` along +x (so the horns point right before `rotation`). thickness ∈ (0, 1).
 * Fill or stroke afterwards.
 */
export function crescentPath(g: Art, cx: number, cy: number, r: number, thickness = 0.4, rotation = 0): void {
  const d = Math.min(1.98, Math.max(0.02, thickness * 2)) * r;
  const ix = d / 2;
  const iy = Math.sqrt(Math.max(0, r * r - ix * ix));
  const aA = Math.atan2(iy, ix);
  const aB = Math.atan2(iy, ix - d);
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  g.beginPath();
  g.arc(cx, cy, r, aA + rotation, Math.PI * 2 - aA + rotation, false);
  g.arc(cx + d * cos, cy + d * sin, r, Math.PI * 2 - aB + rotation, aB + rotation, true);
  g.closePath();
}

/** Circle helper. */
export function circle(g: Art, cx: number, cy: number, r: number): void {
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
}

/** Stroke an SVG path string (design units). */
export function strokePath(g: Art, d: string): void {
  g.stroke(new Path2D(d));
}

export function fillPath(g: Art, d: string): void {
  g.fill(new Path2D(d));
}

/** Draw something and its mirror image across the vertical axis x = cx. */
export function mirrorX(g: Art, cx: number, draw: () => void): void {
  draw();
  g.save();
  g.translate(cx * 2, 0);
  g.scale(-1, 1);
  draw();
  g.restore();
}

/** Repeat a drawing `count` times around a centre. `draw(i)` is called with the canvas rotated. */
export function radial(g: Art, cx: number, cy: number, count: number, draw: (i: number) => void, rotation = 0): void {
  for (let i = 0; i < count; i++) {
    g.save();
    g.translate(cx, cy);
    g.rotate(rotation + (i * Math.PI * 2) / count);
    draw(i);
    g.restore();
  }
}

/** Text centred at (cx, cy). */
export function label(g: Art, text: string, cx: number, cy: number, font: string, color: string | CanvasGradient = PAL.gold, letterSpacing = 0): void {
  g.save();
  g.font = font;
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (letterSpacing && 'letterSpacing' in g) (g as CanvasRenderingContext2D).letterSpacing = `${letterSpacing}px`;
  g.fillText(text, cx, cy);
  g.restore();
}

/** Shrink the font size until `text` fits `maxWidth`. Returns the final CSS font string. */
export function fitFont(g: Art, text: string, weightAndStyle: string, family: string, size: number, maxWidth: number, minSize = 8): string {
  let s = size;
  for (;;) {
    g.font = `${weightAndStyle} ${s}px ${family}`;
    if (s <= minSize || g.measureText(text).width <= maxWidth) return g.font;
    s -= 1;
  }
}

export function roundRectPath(g: Art, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}
