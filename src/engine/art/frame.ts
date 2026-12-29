/**
 * Card frame shared by all 78 faces: night sky, double gold border with celestial corners, the numeral
 * cartouche (top) and the title cartouche (bottom). Returns the pixel box left for the emblem.
 *
 * Everything is laid out in FRAME UNITS — the card is always 1000 units wide (10 units = 1 % of the width) —
 * so every proportion is identical from a 110 px thumbnail to a 900 px share image.
 */
import { drawGlyph } from '@/core/glyphs';
import type { GlyphId, Locale, Suit, TarotCard } from '@/core/types';
import {
  DESIGN_H, DESIGN_W, ELEMENT_ACCENT, FONT, PAL, fitFont, glow, goldGradient, roundRectPath, starPath, withAlpha,
  type Art, type Box,
} from './kit';
import { drawSuitSymbol } from './suits';

/** Border geometry in frame units; the card back echoes it. */
export const FRAME = {
  /** Card width */
  W: 1000,
  /** Inset of the outer line and its corner radius */
  edge: 46,
  radius: 36,
  /** Inset of the inner hairline and the radius of its concave ("ticket") corners */
  inner: 66,
  notch: 48,
} as const;

/** Line weights in frame units, never thinner than a readable fraction of an output pixel. */
export interface FramePen {
  hair: number;
  line: number;
}

const { W } = FRAME;
const CX = W / 2;

// Emblem window: 78.6 % of the width at the emblem's own 100:144 aspect, between the two cartouches.
const BOX_W = 786;
const TOP_BAND = 262;
const BOTTOM_BAND = 320;
/** Frame units per emblem design unit — suit symbols in the cartouche are true miniatures of the pips. */
const DESIGN_UNIT = BOX_W / DESIGN_W;

const NUMERAL_Y = 160;
const NUMERAL_SIZE = 72;
const TITLE_SIZE = 76;
/** Centre of the title's capitals, measured up from the bottom edge (stacked Vietnamese accents rise above). */
const TITLE_RISE = 186;
const GLYPH_SIZE = 50;
const GLYPH_GAP = 26;
/** Clear space between the inner hairline and the outermost title glyph */
const TITLE_MARGIN = 42;
/** Shorter fading rules read as stray dashes, so they are dropped */
const MIN_WING = 90;

/** Cartouche miniature heights: narrow symbols stand taller so all four carry the same visual weight. */
const SUIT_HEIGHT: Record<Suit, number> = { wands: 86, swords: 86, cups: 64, pentacles: 58 };
const SUIT_ASPECT: Record<Suit, number> = { wands: 0.22, swords: 0.22, cups: 0.62, pentacles: 1 };

/** Run `draw` with the context scaled so the card is `FRAME.W` units wide; `H` is the card height in units. */
export function withFrameSpace(g: Art, w: number, h: number, draw: (H: number, pen: FramePen) => void): void {
  const scale = w / W;
  const px = 1 / scale;
  g.save();
  g.scale(scale, scale);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  draw(h / scale, { hair: Math.max(3, 0.5 * px), line: Math.max(5.5, 0.85 * px) });
  g.restore();
}

// ───────────────────────────── background ─────────────────────────────

function paintNight(g: Art, H: number, accent: string): void {
  const sky = g.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, PAL.night1);
  sky.addColorStop(1, PAL.night0);
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);

  // Nebula: a breath of the element behind the emblem — far too faint to lift the sky out of its darkness.
  const ny = H * 0.42;
  const nebula = g.createRadialGradient(CX, ny, 0, CX, ny, W * 0.9);
  nebula.addColorStop(0, withAlpha(accent, 0.07));
  nebula.addColorStop(0.5, withAlpha(accent, 0.03));
  nebula.addColorStop(1, withAlpha(accent, 0));
  g.fillStyle = nebula;
  g.fillRect(0, 0, W, H);

  const vignette = g.createRadialGradient(CX, H / 2, W * 0.45, CX, H / 2, Math.hypot(CX, H / 2));
  vignette.addColorStop(0, withAlpha(PAL.ink, 0));
  vignette.addColorStop(1, withAlpha(PAL.ink, 0.5));
  g.fillStyle = vignette;
  g.fillRect(0, 0, W, H);
}

// ───────────────────────────── border ─────────────────────────────

/**
 * Rectangle with concave quarter-circle corners. `offset` moves the whole outline inward from the inner
 * hairline; the arcs stay centred on that hairline's corners, so offsets give true parallel curves.
 */
export function notchedRectPath(g: Art, H: number, offset = 0): void {
  const r = FRAME.notch + offset;
  const lead = Math.atan2(offset, Math.sqrt(r * r - offset * offset));
  const corners = [
    [W - FRAME.inner, FRAME.inner],
    [W - FRAME.inner, H - FRAME.inner],
    [FRAME.inner, H - FRAME.inner],
    [FRAME.inner, FRAME.inner],
  ];
  g.beginPath();
  corners.forEach(([x, y], i) => {
    const turn = (i * Math.PI) / 2;
    g.arc(x, y, r, Math.PI - lead + turn, Math.PI / 2 + lead + turn, true);
  });
  g.closePath();
}

/** Run `draw` once per corner, in a space whose origin is that corner of the inner hairline and whose axes point into the card. */
function eachCorner(g: Art, H: number, draw: () => void): void {
  for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    g.save();
    g.translate(sx > 0 ? FRAME.inner : W - FRAME.inner, sy > 0 ? FRAME.inner : H - FRAME.inner);
    g.scale(sx, sy);
    draw();
    g.restore();
  }
}

/** A star nested in the corner; rich corners add a quarter sunrise fanning into the card. */
function cornerFlourish(g: Art, pen: FramePen, rich: boolean): void {
  const c = 7;
  g.fillStyle = PAL.goldHi;
  starPath(g, c, c, rich ? 19 : 15, rich ? 4.6 : 3.8, 4);
  g.fill();
  if (!rich) return;
  starPath(g, c, c, 9.5, 3.4, 4, -Math.PI / 4);
  g.fill();

  // Five rays, longest on the diagonal, closed by a seed of light.
  const r0 = FRAME.notch + 15;
  g.strokeStyle = PAL.gold;
  g.lineWidth = pen.hair;
  g.beginPath();
  for (let i = -2; i <= 2; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 12;
    const r1 = r0 + 40 - Math.abs(i) * 9;
    g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
  }
  g.stroke();
  const seed = (r0 + 52) * Math.SQRT1_2;
  g.beginPath();
  g.arc(seed, seed, 3.2, 0, Math.PI * 2);
  g.fill();
}

/** Small lozenge threaded on a border line. */
function lozenge(g: Art, x: number, y: number, rx: number, ry: number): void {
  g.beginPath();
  g.moveTo(x, y - ry);
  g.lineTo(x + rx, y);
  g.lineTo(x, y + ry);
  g.lineTo(x - rx, y);
  g.closePath();
  g.fill();
}

export interface BorderOpts {
  /** Paint for every gold line (the back passes a point-symmetric gradient) */
  gold: string | CanvasGradient;
  /** Sunrise corners and side jewels (Major Arcana, card back) */
  rich: boolean;
  /** Adds a third, innermost hairline in this colour (Minor Arcana: the suit's element) */
  accent?: string;
}

/** Double gold line with star corners. Mirror-symmetric on both axes, hence also under a 180° turn. */
export function paintBorder(g: Art, H: number, pen: FramePen, opts: BorderOpts): void {
  g.save();
  g.strokeStyle = opts.gold;
  g.lineWidth = pen.line;
  roundRectPath(g, FRAME.edge, FRAME.edge, W - FRAME.edge * 2, H - FRAME.edge * 2, FRAME.radius);
  g.stroke();
  g.lineWidth = pen.hair;
  notchedRectPath(g, H);
  g.stroke();

  if (opts.accent) {
    g.strokeStyle = opts.accent;
    g.globalAlpha = 0.6;
    notchedRectPath(g, H, 13);
    g.stroke();
    g.globalAlpha = 1;
    g.strokeStyle = opts.gold;
  }

  eachCorner(g, H, () => cornerFlourish(g, pen, opts.rich));

  if (opts.rich) {
    // A jewel threaded on each long side of the inner hairline.
    g.fillStyle = opts.gold;
    lozenge(g, FRAME.inner, H / 2, 7, 16);
    lozenge(g, W - FRAME.inner, H / 2, 7, 16);
  }
  g.restore();
}

// ───────────────────────────── cartouches ─────────────────────────────

/** Hairline that starts crisp at x0 and dissolves toward x1. */
function fadingRule(g: Art, x0: number, x1: number, y: number, pen: FramePen): void {
  const fade = g.createLinearGradient(x0, 0, x1, 0);
  fade.addColorStop(0, withAlpha(PAL.gold, 0.9));
  fade.addColorStop(1, withAlpha(PAL.gold, 0));
  g.strokeStyle = fade;
  g.lineWidth = pen.hair;
  g.beginPath();
  g.moveTo(x0, y);
  g.lineTo(x1, y);
  g.stroke();
}

/** Mirrored pair of fading rules leaving the cartouche toward the card edges, each started by a tiny lozenge. */
function wings(g: Art, y: number, from: number, to: number, pen: FramePen): void {
  if (to - from < MIN_WING) return;
  g.fillStyle = PAL.gold;
  for (const side of [-1, 1]) {
    lozenge(g, CX + side * from, y, 7, 4.5);
    fadingRule(g, CX + side * (from + 12), CX + side * to, y, pen);
  }
}

/** Glory of fine rays behind a Major's numeral: an oval sunburst hugging the text. */
function numeralGlory(g: Art, y: number, half: number, pen: FramePen): void {
  const COUNT = 48;
  glow(g, CX, y, half + 90, PAL.goldHi, 0.1);
  g.strokeStyle = PAL.gold;
  g.lineWidth = pen.hair * 0.8;
  g.globalAlpha = 0.7;
  g.beginPath();
  for (let i = 0; i < COUNT; i++) {
    const a = ((i + 0.5) * Math.PI * 2) / COUNT;
    const reach = i % 2 === 0 ? 1 : 0.45;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    g.moveTo(CX + cos * (half + 26), y + sin * 50);
    g.lineTo(CX + cos * (half + 26 + 70 * reach), y + sin * (50 + 30 * reach));
  }
  g.stroke();
  g.globalAlpha = 1;
}

function suitMiniature(g: Art, suit: Suit, x: number, y: number, accent: string): void {
  g.save();
  g.translate(x, y);
  g.scale(DESIGN_UNIT, DESIGN_UNIT);
  drawSuitSymbol(g, suit, 0, 0, SUIT_HEIGHT[suit] / DESIGN_UNIT, { accent, detail: 'simple' });
  g.restore();
}

/** Numeral in Cinzel; Majors get a glory of rays, Minors a pair of suit miniatures. */
function paintNumeral(g: Art, card: TarotCard, pen: FramePen, accent: string): void {
  g.font = `600 ${NUMERAL_SIZE}px ${FONT.caps}`;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  const half = g.measureText(card.numeral).width / 2;
  const capH = g.measureText('X').actualBoundingBoxAscent;

  let reach = half + 40;
  if (card.suit) {
    const sw = SUIT_HEIGHT[card.suit] * SUIT_ASPECT[card.suit];
    const sx = half + 30 + sw / 2;
    suitMiniature(g, card.suit, CX - sx, NUMERAL_Y, accent);
    suitMiniature(g, card.suit, CX + sx, NUMERAL_Y, accent);
    reach = sx + sw / 2 + 30;
  } else {
    numeralGlory(g, NUMERAL_Y, half, pen);
    reach = half + 120;
  }
  wings(g, NUMERAL_Y, reach, 330, pen);

  g.fillStyle = goldGradient(g, NUMERAL_Y - capH * 0.9, NUMERAL_Y + capH * 0.9);
  g.fillText(card.numeral, CX, NUMERAL_Y + capH / 2);
}

/** Astrological attribution flanking the title: ruling planet on the left, sign on the right. */
function attribution(card: TarotCard): [GlyphId, GlyphId] {
  const { planet, sign } = card.astro;
  // Aces and courts carry no planet or sign — they belong to their element alone.
  const only = planet ?? sign ?? card.element;
  return [planet ?? only, sign ?? only];
}

/** Title in Cormorant capitals, fitted between its attribution glyphs. */
function paintTitle(g: Art, card: TarotCard, locale: Locale, H: number, pen: FramePen): void {
  const title = card.name[locale].toLocaleUpperCase(locale);
  const cy = H - TITLE_RISE;
  const maxWidth = W - 2 * (FRAME.inner + TITLE_MARGIN + GLYPH_SIZE + GLYPH_GAP);

  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.font = fitFont(g, title, '600', FONT.display, TITLE_SIZE, maxWidth);
  const half = g.measureText(title).width / 2;
  const capH = g.measureText('H').actualBoundingBoxAscent;
  g.fillStyle = goldGradient(g, cy - capH * 0.9, cy + capH * 0.9);
  g.fillText(title, CX, cy + capH / 2);

  const gx = half + GLYPH_GAP + GLYPH_SIZE / 2;
  const [left, right] = attribution(card);
  g.strokeStyle = PAL.gold;
  drawGlyph(g, left, CX - gx, cy, GLYPH_SIZE, 7);
  drawGlyph(g, right, CX + gx, cy, GLYPH_SIZE, 7);
  wings(g, cy, gx + GLYPH_SIZE / 2 + 24, W / 2 - FRAME.inner - 46, pen);
}

// ───────────────────────────── entry point ─────────────────────────────

export function paintFrame(g: Art, card: TarotCard, w: number, h: number, locale: Locale): Box {
  const accent = ELEMENT_ACCENT[card.element];
  const major = card.arcana === 'major';
  let boxH = 0;
  withFrameSpace(g, w, h, (H, pen) => {
    boxH = H - TOP_BAND - BOTTOM_BAND;
    paintNight(g, H, accent);
    paintBorder(g, H, pen, { gold: goldGradient(g, 0, H), rich: major, accent: major ? undefined : accent });
    paintNumeral(g, card, pen, accent);
    paintTitle(g, card, locale, H, pen);
  });

  // Largest 100:144 window between the cartouches, centred horizontally.
  const scale = w / W;
  const boxW = Math.min(BOX_W, (boxH * DESIGN_W) / DESIGN_H);
  return { x: ((W - boxW) / 2) * scale, y: TOP_BAND * scale, w: boxW * scale, h: boxH * scale };
}
