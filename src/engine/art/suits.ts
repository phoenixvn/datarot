/**
 * The four suit symbols, shared by pip and court cards.
 *
 * Every symbol is drawn in a LOCAL space where it spans y ∈ [-1, 1] (1 local unit = size / 2), upright and
 * centred on the origin, lit from the left. Small symbols are painted as near-solid foil silhouettes; large
 * ones open up into engraving (a lit flank, night showing through the rest, hairline detail), so one painter
 * serves both ten-pip repeats and the aces.
 */
import type { Suit } from '@/core/types';
import { PAL, circle, glow, goldGradient, polygonPath, rays, sparkle, starPath, withAlpha, type Art } from './kit';

export interface SuitSymbolOpts {
  /** Accent colour for the secondary detail (leaves, water line, hilt gem, inner star) */
  accent?: string;
  /** Radians, clockwise; 0 = upright (pointing up) */
  rotation?: number;
  /** 'simple' drops fine detail for small repeats (pips of 7–10). Default: 'full' from size 26 up, else 'simple'. */
  detail?: 'full' | 'simple';
  alpha?: number;
}

/** Below this height the hairline detail turns to mush, so the default detail level becomes 'simple'. */
const FULL_DETAIL_FROM = 26;

interface Pen {
  g: Art;
  /** Gold running from highlight (top of the symbol) to shadow (bottom) */
  gold: CanvasGradient;
  accent: string;
  full: boolean;
  alpha: number;
  /** Line weights in local units */
  hair: number;
  regular: number;
  bold: number;
  /** 1 for tiny symbols (solid silhouettes) → 0 for large ones (open engraving) */
  solid: number;
}

type SuitPainter = (p: Pen) => void;
type Paint = string | CanvasGradient;
/** Cubic segment: control 1, control 2, end point */
type Seg = readonly [number, number, number, number, number, number];

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

function fillInk(p: Pen, paint: Paint, alpha = 1): void {
  p.g.fillStyle = paint;
  p.g.globalAlpha = p.alpha * alpha;
  p.g.fill();
}

function strokeInk(p: Pen, width: number, paint: Paint = p.gold, alpha = 1): void {
  p.g.strokeStyle = paint;
  p.g.lineWidth = width;
  p.g.globalAlpha = p.alpha * alpha;
  p.g.stroke();
}

/**
 * Left-lit metal across x ∈ [-w, w]: bright foil on the lit flank, night showing through the shaded side,
 * a little reflected light on the far edge. Tiny symbols fill in completely so they stay legible.
 */
function sheen(p: Pen, w: number): CanvasGradient {
  const grad = p.g.createLinearGradient(-w, 0, w, 0);
  grad.addColorStop(0, withAlpha(PAL.goldHi, 0.92));
  grad.addColorStop(0.3, withAlpha(PAL.gold, mix(0.45, 0.92, p.solid)));
  grad.addColorStop(0.62, withAlpha(PAL.gold, mix(0.04, 0.9, p.solid)));
  grad.addColorStop(1, withAlpha(PAL.goldLo, mix(0.3, 0.9, p.solid)));
  return grad;
}

/** Gold body: lit fill under a crisp outline. */
function engrave(p: Pen, fill: Paint, width = p.regular): void {
  fillInk(p, fill);
  strokeInk(p, width);
}

/** Soft halo around an accent detail (full detail only — it would smear tiny symbols). */
function halo(p: Pen, x: number, y: number, r: number, alpha: number): void {
  if (!p.full) return;
  p.g.globalAlpha = p.alpha;
  glow(p.g, x, y, r, p.accent, alpha);
}

/**
 * Left–right symmetric outline traced from its right-hand profile (cubic segments, top → bottom).
 * Ends back at the mirrored start point; the caller closes the path.
 */
function symmetricPath(g: Art, x0: number, y0: number, segs: readonly Seg[]): void {
  const back: Seg[] = [];
  let px = x0;
  let py = y0;
  g.beginPath();
  g.moveTo(x0, y0);
  for (const [ax, ay, bx, by, x, y] of segs) {
    g.bezierCurveTo(ax, ay, bx, by, x, y);
    back.unshift([-bx, by, -ax, ay, -px, py]);
    px = x;
    py = y;
  }
  g.lineTo(-px, py);
  for (const [ax, ay, bx, by, x, y] of back) g.bezierCurveTo(ax, ay, bx, by, x, y);
}

// ───────────────────────────── wands ─────────────────────────────

/** Leaf nodes on the rod: [y, side] — alternating, all on the living upper half. */
const WAND_LEAVES: ReadonlyArray<readonly [number, 1 | -1]> = [
  [-0.5, -1],
  [-0.27, 1],
  [-0.04, -1],
];
const LEAF_LEN = 0.26;
/** Grain strokes [y0, y1] on the shaded side of the rod, broken at the leaf nodes */
const WAND_GRAIN: ReadonlyArray<readonly [number, number]> = [
  [-0.66, -0.55],
  [-0.43, -0.32],
  [-0.2, -0.09],
  [0.04, 0.34],
];

/** A leaf that licks upward like a flame (hottest at the tip), sprouting from the rod's edge at height y. */
function wandLeaf(p: Pen, y: number, side: 1 | -1): void {
  const { g } = p;
  g.save();
  g.translate(side * 0.058, y);
  g.scale(side * LEAF_LEN, LEAF_LEN);
  g.rotate(-1.02);
  const fire = g.createLinearGradient(0, 0, 1, 0);
  fire.addColorStop(0, withAlpha(p.accent, mix(0.12, 0.9, p.solid)));
  fire.addColorStop(1, withAlpha(p.accent, 0.95));
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(0.2, -0.4, 0.66, -0.36, 1, -0.06);
  g.bezierCurveTo(0.76, -0.02, 0.4, 0.3, 0, 0);
  fillInk(p, fire);
  strokeInk(p, p.regular / LEAF_LEN, p.accent);
  if (p.full) {
    g.beginPath();
    g.moveTo(0.08, 0);
    g.quadraticCurveTo(0.45, -0.08, 0.8, -0.06);
    strokeInk(p, p.hair / LEAF_LEN, p.accent, 0.9);
  }
  g.restore();
}

/** Wand: a living staff — budded head, three leaf-flames, a cord-bound grip. */
const paintWand: SuitPainter = (p) => {
  const { g } = p;

  // Rod — broad at the head, tapering to a rounded foot.
  symmetricPath(g, 0.07, -0.73, [
    [0.068, -0.2, 0.058, 0.5, 0.05, 0.95],
    [0.05, 0.985, 0.025, 1, 0, 1],
  ]);
  g.closePath();
  engrave(p, sheen(p, 0.07));

  if (p.full) {
    // Growth rings where each leaf breaks out, wood grain running between them.
    g.beginPath();
    for (const [y] of WAND_LEAVES) {
      g.moveTo(-0.066, y);
      g.quadraticCurveTo(0, y + 0.028, 0.066, y);
    }
    strokeInk(p, p.regular);
    g.beginPath();
    for (const [y0, y1] of WAND_GRAIN) {
      g.moveTo(0.022, y0);
      g.lineTo(0.02, y1);
    }
    strokeInk(p, p.hair, p.gold, 0.9);
  }
  for (const [y, side] of WAND_LEAVES) wandLeaf(p, y, side);

  // Grip: two knots with the cord criss-crossed between them.
  if (p.full) {
    g.beginPath();
    for (let i = 0; i < 3; i++) {
      const y = 0.44 + i * 0.08;
      g.moveTo(-0.056, y);
      g.lineTo(0.056, y + 0.08);
      g.moveTo(0.056, y);
      g.lineTo(-0.056, y + 0.08);
    }
    strokeInk(p, p.hair);
  }
  g.beginPath();
  for (const y of [0.42, 0.7]) {
    g.moveTo(-0.07, y);
    g.lineTo(0.07, y);
  }
  strokeInk(p, p.bold);

  // Bud: the spark of life at the head, an ember inside it.
  halo(p, 0, -0.86, 0.34, 0.3);
  symmetricPath(g, 0, -1, [
    [0.03, -0.955, 0.105, -0.9, 0.105, -0.83],
    [0.105, -0.765, 0.06, -0.725, 0, -0.725],
  ]);
  g.closePath();
  engrave(p, sheen(p, 0.105));
  if (p.full) {
    symmetricPath(g, 0, -0.93, [
      [0.012, -0.9, 0.05, -0.87, 0.05, -0.825],
      [0.05, -0.79, 0.03, -0.77, 0, -0.77],
    ]);
    g.closePath();
    fillInk(p, p.accent, 0.95);
  }
  g.beginPath();
  g.moveTo(-0.085, -0.715);
  g.lineTo(0.085, -0.715);
  strokeInk(p, p.bold);
};

// ───────────────────────────── cups ─────────────────────────────

const RIM_Y = -0.885;
const RIM_RX = 0.62;
const RIM_RY = 0.115;
/** Height of the water band engraved around the bowl */
const BAND_Y = -0.66;
/** Where the bowl meets the stem */
const BOWL_BASE_Y = -0.05;

/** Chalice silhouette below the rim: bowl, stem, spreading foot. Closed along the front of the rim. */
function cupBodyPath(g: Art): void {
  symmetricPath(g, RIM_RX, RIM_Y, [
    [0.62, -0.42, 0.42, -0.1, 0.1, -0.06],
    [0.07, -0.03, 0.055, 0.02, 0.055, 0.1],
    [0.055, 0.25, 0.055, 0.4, 0.06, 0.52],
    [0.08, 0.74, 0.26, 0.87, 0.45, 0.915],
    [0.475, 0.92, 0.475, 0.995, 0.43, 1],
  ]);
  g.ellipse(0, RIM_Y, RIM_RX, RIM_RY, 0, Math.PI, 0, true);
}

/** Front half of a horizontal hoop around the bowl, optionally rippling like a water surface. */
function hoopPath(g: Art, y: number, ripple: number): void {
  const steps = 120;
  g.beginPath();
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI * (1 - i / steps);
    const px = Math.cos(a) * 0.7;
    const py = y + Math.sin(a) * RIM_RY * 0.9 + Math.sin(a * 14) * ripple;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
}

/** Engraving on the body: hoops framing the water band, a lotus calyx under the bowl, flutes on the foot. */
function cupOrnament(p: Pen): void {
  const { g } = p;
  for (const dy of [-0.075, 0.075]) {
    hoopPath(g, BAND_Y + dy, 0);
    strokeInk(p, p.hair);
  }
  // Calyx: five petals cradling the bowl — the cup as an opening flower.
  for (let i = -2; i <= 2; i++) {
    g.save();
    g.translate(0, BOWL_BASE_Y);
    g.rotate(i * 0.46);
    symmetricPath(g, 0, -0.38, [
      [0.03, -0.32, 0.062, -0.24, 0.05, -0.15],
      [0.04, -0.07, 0.015, -0.02, 0, 0],
    ]);
    g.closePath();
    fillInk(p, p.gold, 0.2);
    strokeInk(p, p.hair);
    g.restore();
  }
  g.beginPath();
  for (const x of [0.13, 0.27]) {
    for (const s of [-1, 1]) {
      g.moveTo(s * 0.03, 0.56);
      g.quadraticCurveTo(s * x * 0.3, 0.8, s * x, 0.915);
    }
  }
  g.moveTo(-0.45, 0.915);
  g.quadraticCurveTo(0, 0.945, 0.45, 0.915);
  strokeInk(p, p.hair);
}

/** Cup: a chalice — lipped bowl holding water, knop on the stem, spreading foot. */
const paintCup: SuitPainter = (p) => {
  const { g } = p;
  halo(p, 0, RIM_Y, 0.7, 0.22);

  // Everything on the body is clipped to its silhouette: the lit flank of bowl and stem, then the engraving.
  g.save();
  cupBodyPath(g);
  g.clip();
  g.globalAlpha = p.alpha;
  g.fillStyle = sheen(p, RIM_RX);
  g.fillRect(-1, -1, 2, 1 + BOWL_BASE_Y);
  g.fillStyle = sheen(p, 0.3);
  g.fillRect(-1, BOWL_BASE_Y, 2, 1 - BOWL_BASE_Y);
  if (p.full) cupOrnament(p);
  // Water line: the level shows as a rippling band around the bowl.
  hoopPath(g, BAND_Y, p.full ? 0.02 : 0);
  strokeInk(p, p.full ? p.regular : p.bold, p.accent);
  g.restore();
  cupBodyPath(g);
  strokeInk(p, p.regular);

  // The water's surface inside the lip.
  g.beginPath();
  g.ellipse(0, RIM_Y, RIM_RX * 0.9, RIM_RY * 0.74, 0, 0, Math.PI * 2);
  fillInk(p, p.accent, mix(0.55, 0.9, p.solid));
  if (p.full) {
    strokeInk(p, p.hair, p.accent);
    g.beginPath();
    g.ellipse(0.06, RIM_Y + 0.008, 0.24, 0.03, 0, 0, Math.PI * 2);
    strokeInk(p, p.hair, p.accent, 0.9);
    sparkle(g, -0.22, RIM_Y - 0.012, 0.05, PAL.white, p.alpha * 0.95);
  }
  g.beginPath();
  g.ellipse(0, RIM_Y, RIM_RX, RIM_RY, 0, 0, Math.PI * 2);
  strokeInk(p, p.regular);

  // Knop
  g.beginPath();
  g.ellipse(0, 0.21, 0.16, 0.078, 0, 0, Math.PI * 2);
  engrave(p, p.gold);
  if (p.full) {
    g.beginPath();
    for (const y of [0.105, 0.315]) {
      g.moveTo(-0.085, y);
      g.lineTo(0.085, y);
    }
    strokeInk(p, p.regular);
  }
};

// ───────────────────────────── swords ─────────────────────────────

const GUARD_Y = 0.44;

function bladePath(g: Art): void {
  symmetricPath(g, 0, -1, [
    [0.014, -0.94, 0.05, -0.84, 0.058, -0.74],
    [0.064, -0.4, 0.07, 0, 0.075, 0.4],
  ]);
  g.closePath();
}

/** Sword: straight double-edged blade, point up; cross-guard with a gem, bound grip, round pommel. */
const paintSword: SuitPainter = (p) => {
  const { g } = p;

  // Blade: the left bevel catches the light, the right one stays in shadow.
  g.save();
  bladePath(g);
  g.clip();
  g.globalAlpha = p.alpha;
  g.fillStyle = p.gold;
  g.fillRect(-0.1, -1, 0.1, 1.4);
  g.globalAlpha = p.alpha * mix(0.1, 0.9, p.solid);
  g.fillRect(0, -1, 0.1, 1.4);
  g.restore();
  bladePath(g);
  strokeInk(p, p.regular);
  // Fuller: a bright ridge on the open blade, a dark groove on the solid one.
  g.beginPath();
  g.moveTo(0, -0.84);
  g.lineTo(0, 0.36);
  if (p.full) strokeInk(p, p.hair, PAL.goldHi);
  else strokeInk(p, p.hair, PAL.night0, 0.85 * p.solid);

  // Grip, bound with wire.
  symmetricPath(g, 0.03, 0.48, [[0.042, 0.58, 0.04, 0.74, 0.028, 0.85]]);
  g.closePath();
  engrave(p, sheen(p, 0.04));
  if (p.full) {
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const y = 0.52 + i * 0.055;
      g.moveTo(-0.036, y + 0.016);
      g.lineTo(0.036, y - 0.016);
    }
    strokeInk(p, p.hair);
  }

  // Pommel
  circle(g, 0, 0.915, 0.085 - p.regular / 2);
  engrave(p, sheen(p, 0.085));
  if (p.full) {
    circle(g, 0, 0.915, 0.03);
    strokeInk(p, p.hair, PAL.goldHi);
  }

  // Cross-guard: quillons tapering outward and lifting slightly toward the point.
  symmetricPath(g, 0, GUARD_Y - 0.05, [
    [0.06, GUARD_Y - 0.05, 0.12, GUARD_Y - 0.04, 0.17, GUARD_Y - 0.068],
    [0.19, GUARD_Y - 0.08, 0.222, GUARD_Y - 0.07, 0.215, GUARD_Y - 0.042],
    [0.2, GUARD_Y - 0.005, 0.1, GUARD_Y + 0.04, 0, GUARD_Y + 0.052],
  ]);
  g.closePath();
  engrave(p, p.gold);

  // Gem at the heart of the guard — the suit's clear thought.
  halo(p, 0, GUARD_Y, 0.2, 0.4);
  polygonPath(g, 0, GUARD_Y, 0.064, 4);
  fillInk(p, p.accent);
  strokeInk(p, p.hair, PAL.goldHi);
  if (p.full) sparkle(g, -0.012, GUARD_Y - 0.014, 0.022, PAL.white, p.alpha * 0.9);
};

// ───────────────────────────── pentacles ─────────────────────────────

const RING_R = 0.83;
const STAR_R = 0.785;
/** Inner-vertex radius of a true pentagram relative to its outer radius */
const HEART_R = STAR_R * 0.381966;

/** Vertex k of the star's ten-pointed outline (even k = tips, odd k = the heart's corners). */
function starVertex(k: number): [number, number] {
  const a = -Math.PI / 2 + (k * Math.PI) / 5;
  const r = k % 2 === 0 ? STAR_R : HEART_R;
  return [Math.cos(a) * r, Math.sin(a) * r];
}

/** Half of one star point: tip → one corner of the heart → the middle of the heart's edge. */
function facetPath(g: Art, tip: number, corner: -1 | 1): void {
  const [tx, ty] = starVertex(tip * 2);
  const [ax, ay] = starVertex(tip * 2 + corner);
  const [bx, by] = starVertex(tip * 2 - corner);
  g.beginPath();
  g.moveTo(tx, ty);
  g.lineTo(ax, ay);
  g.lineTo((ax + bx) / 2, (ay + by) / 2);
  g.closePath();
}

/** Pentacle: a coin — milled double ring around a faceted five-pointed star, one point up. */
const paintPentacle: SuitPainter = (p) => {
  const { g } = p;

  // Rim: bold outer ring, finer inner ring; a solid band on tiny coins, a milled edge on large ones.
  g.beginPath();
  g.arc(0, 0, 1 - p.bold / 2, 0, Math.PI * 2);
  g.arc(0, 0, RING_R, 0, Math.PI * 2, true);
  fillInk(p, p.gold, 0.9 * p.solid ** 2);
  circle(g, 0, 0, 1 - p.bold / 2);
  strokeInk(p, p.bold);
  circle(g, 0, 0, RING_R);
  strokeInk(p, p.regular);
  if (p.full) {
    g.strokeStyle = p.gold;
    g.lineWidth = p.hair;
    g.globalAlpha = p.alpha * 0.85;
    rays(g, 0, 0, RING_R + 0.04, 0.955 - p.bold / 2, 60);
  }

  // Star: each point is cut like a gem — one facet lit, one in shadow.
  halo(p, 0, 0, 0.42, 0.35);
  for (let tip = 0; tip < 5; tip++) {
    facetPath(g, tip, -1);
    fillInk(p, p.gold, 0.95);
    facetPath(g, tip, 1);
    fillInk(p, p.gold, mix(0.1, 0.9, p.solid));
  }
  starPath(g, 0, 0, STAR_R, HEART_R, 5);
  strokeInk(p, p.regular);

  if (p.full) {
    // Seeds between the points.
    for (let i = 0; i < 5; i++) {
      const [x, y] = starVertex(i * 2 + 1);
      circle(g, (x / HEART_R) * 0.61, (y / HEART_R) * 0.61, 0.036);
      fillInk(p, p.accent);
    }
    // Heart of the star: the element alive inside matter — a small star of its own.
    polygonPath(g, 0, 0, HEART_R, 5, Math.PI / 2);
    strokeInk(p, p.hair);
    starPath(g, 0, 0, HEART_R * 0.8, HEART_R * 0.34, 5);
    fillInk(p, p.accent);
    sparkle(g, 0, 0, 0.05, PAL.white, p.alpha * 0.9);
  } else {
    polygonPath(g, 0, 0, HEART_R * 0.86, 5, Math.PI / 2);
    fillInk(p, p.accent);
  }
};

const PAINTERS: Record<Suit, SuitPainter> = {
  wands: paintWand,
  cups: paintCup,
  swords: paintSword,
  pentacles: paintPentacle,
};

/**
 * Draw one suit symbol centred at (cx, cy) in design units. `size` is the symbol's HEIGHT;
 * wands and swords are tall and narrow (≈ 0.22 × size wide), cups ≈ 0.62 × size, pentacles are round (= size).
 */
export function drawSuitSymbol(g: Art, suit: Suit, cx: number, cy: number, size: number, opts: SuitSymbolOpts = {}): void {
  const h = size / 2;
  g.save();
  g.translate(cx, cy);
  g.rotate(opts.rotation ?? 0);
  g.scale(h, h);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  PAINTERS[suit]({
    g,
    gold: goldGradient(g, -1, 1),
    accent: opts.accent ?? PAL.goldHi,
    full: (opts.detail ?? (size >= FULL_DETAIL_FROM ? 'full' : 'simple')) === 'full',
    alpha: opts.alpha ?? 1,
    hair: clamp(size * 0.005, 0.3, 0.45) / h,
    regular: clamp(size * 0.0095, 0.55, 0.85) / h,
    bold: clamp(size * 0.016, 0.9, 1.4) / h,
    solid: 1 - clamp((size - 16) / 24, 0, 1),
  });
  g.restore();
}
