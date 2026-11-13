/**
 * Pip cards (Ace–10) of Wands and Cups, plus the SHARED PIP MACHINERY used by `pips-sp.ts` and `courts.ts`:
 * a card is a `PipSpec` — a table of symbol placements (the count is the rank) with an optional small motif
 * painted under and/or over the symbols. Layouts nod to the Rider–Waite–Smith scenes where that is cheap.
 * Keys are card ids.
 */
import type { Suit } from '@/core/types';
import {
  PAL, circle, glow, goldGradient, mirrorX, rays, setFill, setStroke, sparkle, starDust, starPath,
  type Art, type EmblemOpts, type EmblemPainter,
} from './kit';
import { drawSuitSymbol } from './suits';

// ───────────────────────────── shared machinery ─────────────────────────────

export type Pt = readonly [number, number];
/** One symbol: centre x, y; rotation in DEGREES clockwise (0 = upright); scale relative to the card's size. */
export type Pip = readonly [x: number, y: number, rotDeg?: number, scale?: number];
export type Motif = (g: Art, o: EmblemOpts) => void;

export interface PipSpec {
  /** Symbol height in design units (see `drawSuitSymbol`) */
  size: number;
  at: readonly Pip[];
  /** Supporting motif behind the symbols */
  under?: Motif;
  /** Supporting motif in front of the symbols */
  over?: Motif;
}

export const TAU = Math.PI * 2;
export const rad = (deg: number): number => (deg * Math.PI) / 180;

/** From seven symbols up the hairline detail would turn to noise, so repeats are drawn as plain silhouettes. */
const SIMPLE_FROM = 7;

export function pipCard(suit: Suit, spec: PipSpec): EmblemPainter {
  const simple = spec.at.length >= SIMPLE_FROM;
  return (g, o) => {
    starDust(g, o.rng, -47, -69, 94, 138, 44);
    spec.under?.(g, o);
    g.globalAlpha = 1;
    for (const [x, y, rot = 0, scale = 1] of spec.at) {
      const size = spec.size * scale;
      drawSuitSymbol(g, suit, x, y, size, {
        accent: o.accent,
        rotation: rad(rot),
        detail: simple || size < 26 ? 'simple' : 'full',
      });
    }
    g.globalAlpha = 1;
    spec.over?.(g, o);
    g.globalAlpha = 1;
  };
}

/** Ace → 10 specs of one suit, keyed `<suit>-01` … `<suit>-10`. */
export function pipSet(suit: Suit, specs: readonly PipSpec[]): Record<string, EmblemPainter> {
  return Object.fromEntries(specs.map((s, i) => [`${suit}-${String(i + 1).padStart(2, '0')}`, pipCard(suit, s)]));
}

/** `n` symbols evenly spread over `span` along y = `y`. */
export function row(n: number, y: number, span: number, rot = 0, scale = 1): Pip[] {
  return Array.from({ length: n }, (_, i) => [n === 1 ? 0 : -span / 2 + (span * i) / (n - 1), y, rot, scale] as const);
}

/** Quadratic curve as a function of t ∈ [0, 1]. */
export const quad = (p0: Pt, c: Pt, p1: Pt) => (t: number): Pt => {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]];
};

/** Polyline through a sampled curve (path only). */
export function curvePath(g: Art, at: (t: number) => Pt, steps = 32, t0 = 0, t1 = 1): void {
  g.beginPath();
  for (let i = 0; i <= steps; i++) {
    const [x, y] = at(t0 + ((t1 - t0) * i) / steps);
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
}

/** Sine wave along y from x0 to x1 (path only). */
export function wavePath(g: Art, x0: number, x1: number, y: number, amp: number, len: number, phase = 0): void {
  curvePath(g, (t) => {
    const x = x0 + (x1 - x0) * t;
    return [x, y + Math.sin(((x - x0) / len) * TAU + phase) * amp];
  }, Math.max(8, Math.ceil(Math.abs(x1 - x0) / 1.5)));
}

/** Almond leaf from (x, y) pointing along `angle`. Fills with the current fill style. */
export function leaf(g: Art, x: number, y: number, angle: number, len: number, fat = 0.34): void {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.45, -len * fat, len, 0);
  g.quadraticCurveTo(len * 0.45, len * fat, 0, 0);
  g.fill();
  g.restore();
}

/** A stem along `at` carrying `n` pairs of leaves (laurel, garland, vine). */
export function sprig(g: Art, at: (t: number) => Pt, n: number, len: number, leafColor: string, spread = 0.7): void {
  setStroke(g, PAL.gold, 0.5);
  curvePath(g, at);
  g.stroke();
  setFill(g, leafColor, 0.92);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.7) / n;
    const [x, y] = at(t);
    const [x2, y2] = at(t + 0.02);
    const a = Math.atan2(y2 - y, x2 - x);
    leaf(g, x, y, a - spread, len);
    leaf(g, x, y, a + spread, len);
  }
  g.globalAlpha = 1;
}

/** A row of `n` scallops: `depth` < 0 bulges up (cloud), > 0 hangs down (drapery). Path only. */
export function scallopPath(g: Art, x0: number, x1: number, y: number, n: number, depth: number): void {
  const step = (x1 - x0) / n;
  g.beginPath();
  g.moveTo(x0, y);
  for (let i = 0; i < n; i++) g.quadraticCurveTo(x0 + (i + 0.5) * step, y + depth * 2, x0 + (i + 1) * step, y);
}

/** Two rows of cloud scallops in the accent colour, the lower one wider and fainter. */
export function cloud(g: Art, y: number, halfW: number, n: number, accent: string): void {
  setStroke(g, accent, 0.6);
  scallopPath(g, -halfW, halfW, y, n, -2.4);
  g.stroke();
  setStroke(g, accent, 0.45, 0.6);
  scallopPath(g, -halfW - 5, halfW + 5, y + 3.6, n + 2, -2);
  g.stroke();
  g.globalAlpha = 1;
}

/** Radiance behind a focal symbol: soft glow, a ring of alternating rays, a hairline halo. */
export function glory(g: Art, cx: number, cy: number, r0: number, r1: number, accent: string): void {
  glow(g, cx, cy, r1 * 1.15, PAL.goldHi, 0.26);
  glow(g, cx, cy, r1 * 0.8, accent, 0.16);
  setStroke(g, goldGradient(g, cy - r1, cy + r1), 0.4, 0.85);
  rays(g, cx, cy, r0, r1, 36, Math.PI / 36, 0.45);
  setStroke(g, PAL.gold, 0.35, 0.5);
  circle(g, cx, cy, r0 - 2);
  g.stroke();
  g.globalAlpha = 1;
}

/** A horizon/ground hairline that fades toward both ends. */
export function ground(g: Art, y: number, halfW = 44, color: string = PAL.gold, width = 0.5): void {
  const grad = g.createLinearGradient(-halfW, 0, halfW, 0);
  grad.addColorStop(0, 'rgba(216,176,90,0)');
  grad.addColorStop(0.25, color);
  grad.addColorStop(0.75, color);
  grad.addColorStop(1, 'rgba(216,176,90,0)');
  setStroke(g, grad, width);
  g.beginPath();
  g.moveTo(-halfW, y);
  g.lineTo(halfW, y);
  g.stroke();
}

/** Night-filled disc/shape helper: masks whatever lies behind the current path, then strokes it. */
export function mask(g: Art, glaze = 0, glazeColor: string = PAL.gold): void {
  setFill(g, PAL.night1);
  g.fill();
  if (glaze > 0) {
    setFill(g, glazeColor, glaze);
    g.fill();
    g.globalAlpha = 1;
  }
}

/** Small accent droplets/dots. */
export function dots(g: Art, pts: readonly Pt[], r: number, color: string, alpha = 1): void {
  setFill(g, color, alpha);
  for (const [x, y] of pts) {
    circle(g, x, y, r);
    g.fill();
  }
  g.globalAlpha = 1;
}

/** `n` points evenly spaced BY ARC LENGTH on an ellipse between two angles (degrees, counter-clockwise from +x, y up). */
export function archPoints(n: number, cx: number, cy: number, rx: number, ry: number, a0: number, a1: number): Pt[] {
  const steps = 240;
  const pts: Pt[] = [];
  const acc: number[] = [0];
  for (let i = 0; i <= steps; i++) {
    const a = rad(a0 + ((a1 - a0) * i) / steps);
    pts.push([cx + Math.cos(a) * rx, cy - Math.sin(a) * ry]);
    if (i > 0) acc.push(acc[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  }
  const total = acc[steps]!;
  const out: Pt[] = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const target = (total * k) / (n - 1);
    while (j < steps && acc[j]! < target) j++;
    out.push(pts[j]!);
  }
  return out;
}

// ───────────────────────────── wands ─────────────────────────────

/** Eight of Wands: parallel flight, buds leading down to the right. */
const FLIGHT_DEG = 130;
const FLIGHT_SIZE = 64;
const FLIGHT: Pip[] = Array.from({ length: 8 }, (_, i) => {
  const d = (i - 3.5) * 9.6;
  return [Math.cos(rad(FLIGHT_DEG)) * d, -6 + Math.sin(rad(FLIGHT_DEG)) * d, FLIGHT_DEG] as const;
});

/** Ten of Wands: a bound bundle, splaying above the cords. */
const BUNDLE: Pip[] = Array.from({ length: 10 }, (_, i) => {
  const k = i - 4.5;
  const r = rad(k * 5);
  return [k * 1.5 + Math.sin(r) * 20, 24 - Math.cos(r) * 20, k * 5] as const;
});

const WANDS: PipSpec[] = [
  // Ace — one radiant wand, leaf-sparks drifting from it.
  {
    size: 108,
    at: [[0, 4]],
    under: (g, { accent }) => glory(g, 0, -22, 20, 44, accent),
    over: (g, { accent }) => {
      setFill(g, accent, 0.9);
      mirrorX(g, 0, () => {
        for (const [x, y, a] of [[18, -36, -0.9], [29, -6, -0.4], [16, 18, -1.2], [27, 42, -0.6]] as const) leaf(g, x, y, a, 6);
      });
    },
  },
  // 2 — two staves and the globe held between them.
  {
    size: 100,
    at: [[-24, 0], [24, 0]],
    under: (g, { accent }) => {
      const cy = -6;
      glow(g, 0, cy, 22, accent, 0.25);
      setStroke(g, goldGradient(g, cy - 13, cy + 13), 0.8);
      circle(g, 0, cy, 12.5);
      g.stroke();
      setStroke(g, PAL.gold, 0.4, 0.85);
      g.beginPath();
      g.ellipse(0, cy, 5.5, 12.5, 0, 0, TAU);
      g.moveTo(0, cy - 12.5);
      g.lineTo(0, cy + 12.5);
      for (const dy of [-6, 0, 6]) {
        const w = Math.sqrt(12.5 * 12.5 - dy * dy);
        g.moveTo(-w, cy + dy);
        g.quadraticCurveTo(0, cy + dy + 2.4, w, cy + dy);
      }
      g.stroke();
      ground(g, 34, 20);
    },
  },
  // 3 — three staves on a headland, sails on the sea beyond.
  {
    size: 92,
    at: [[-27, -4], [0, -12], [27, -4]],
    under: (g, { accent }) => {
      ground(g, 24, 46);
      for (const [i, y] of [30, 36, 42].entries()) {
        setStroke(g, accent, 0.45, 0.8 - i * 0.2);
        wavePath(g, -42 + i * 3, 42 - i * 3, y, 0.9, 9, i * 2);
        g.stroke();
      }
      setFill(g, PAL.goldHi, 0.95);
      for (const x of [-13.5, 13.5]) {
        g.beginPath();
        g.moveTo(x, 12.5);
        g.quadraticCurveTo(x + 4.6, 17, x + 3.6, 21.5);
        g.lineTo(x, 21.5);
        g.closePath();
        g.fill();
        g.beginPath();
        g.moveTo(x - 4, 22.5);
        g.lineTo(x + 5, 22.5);
        g.lineTo(x + 3.4, 24.4);
        g.lineTo(x - 2.6, 24.4);
        g.closePath();
        g.fill();
      }
    },
  },
  // 4 — a garland canopy strung across four staves.
  {
    size: 100,
    at: [[-36, 8], [-14, 8], [14, 8], [36, 8]],
    under: (g) => ground(g, 60, 46),
    over: (g, { accent }) => {
      const swag = quad([-36, -33], [0, 0], [36, -33]);
      sprig(g, swag, 13, 5, PAL.gold, 0.75);
      for (const t of [0.2, 0.5, 0.8]) {
        const [x, y] = swag(t);
        glow(g, x, y, 5, accent, 0.4);
        setFill(g, accent);
        starPath(g, x, y, 3, 1.5, 5);
        g.fill();
        setFill(g, PAL.white);
        circle(g, x, y, 0.7);
        g.fill();
      }
      // Ribbon ends where the garland is tied.
      setStroke(g, accent, 0.6);
      mirrorX(g, 0, () => {
        g.beginPath();
        g.moveTo(36, -33);
        g.quadraticCurveTo(41, -29, 39.5, -22);
        g.moveTo(36, -33);
        g.quadraticCurveTo(44, -32, 45, -26);
        g.stroke();
      });
    },
  },
  // 5 — five staves crossed in a scuffle.
  {
    size: 84,
    at: [[-21, -6, -30], [-3, -14, 12], [20, -4, 36], [3, 16, -66], [-3, 30, 74]],
    over: (g, { accent }) => {
      for (const [x, y, r] of [[-8, -8, 2.6], [9, 4, 2.2], [-12, 22, 2], [15, 26, 1.8]] as const) sparkle(g, x, y, r, accent, 0.95);
    },
  },
  // 6 — the tallest staff wears the victor's laurel.
  {
    size: 78,
    at: [[-35, 18, 0, 0.94], [-21, 15], [-7, 18, 0, 0.94], [21, 15], [35, 18, 0, 0.94], [7, 4, 0, 1.38]],
    under: (g) => ground(g, 60, 46),
    over: (g, { accent }) => {
      const cx = 7;
      const cy = -38;
      glow(g, cx, cy, 18, PAL.goldHi, 0.22);
      mirrorX(g, cx, () => {
        sprig(g, (t) => {
          const a = rad(100 - 172 * t);
          return [cx + Math.cos(a) * 10, cy + Math.sin(a) * 10];
        }, 7, 4.6, PAL.goldHi, 0.6);
      });
      setStroke(g, accent, 0.7);
      g.beginPath();
      g.moveTo(cx, cy + 10);
      g.quadraticCurveTo(cx - 5, cy + 13, cx - 5.5, cy + 18);
      g.moveTo(cx, cy + 10);
      g.quadraticCurveTo(cx + 5, cy + 13, cx + 5.5, cy + 18);
      g.stroke();
    },
  },
  // 7 — one staff holds the high ground against six.
  {
    size: 58,
    at: [[0, -26, 0, 1.28], ...[-35, -21, -7, 7, 21, 35].map((x): Pip => [x, 38 + Math.abs(x) * 0.08, x * 0.55])],
    under: (g, { accent }) => {
      glow(g, 0, -30, 30, accent, 0.16);
      setStroke(g, PAL.gold, 0.5, 0.8);
      curvePath(g, quad([-46, 16], [0, -6], [46, 16]));
      g.stroke();
      g.globalAlpha = 1;
    },
  },
  // 8 — eight staves in parallel flight over open country.
  {
    size: FLIGHT_SIZE,
    at: FLIGHT,
    under: (g, { accent }) => {
      const dx = Math.sin(rad(FLIGHT_DEG));
      const dy = -Math.cos(rad(FLIGHT_DEG));
      setStroke(g, accent, 0.4, 0.7);
      g.beginPath();
      for (const [x, y] of FLIGHT) {
        const tx = x - dx * (FLIGHT_SIZE / 2 + 2.5);
        const ty = y - dy * (FLIGHT_SIZE / 2 + 2.5);
        g.moveTo(tx, ty);
        g.lineTo(tx - dx * 9, ty - dy * 9);
      }
      g.stroke();
      setStroke(g, PAL.gold, 0.5, 0.8);
      curvePath(g, quad([-46, 58], [-10, 46], [46, 56]));
      g.stroke();
      setStroke(g, accent, 0.45, 0.7);
      wavePath(g, -30, 40, 62, 0.8, 10);
      g.stroke();
    },
  },
  // 9 — one staff held ready before a palisade of eight.
  {
    size: 66,
    at: [
      ...[-39, -30, -21, -12, 12, 21, 30, 39].map((x): Pip => [x, -8 + Math.abs(x) * 0.12]),
      [0, 4, 0, 1.5],
    ],
    under: (g) => {
      ground(g, 30, 46);
      ground(g, 58, 26);
    },
  },
  // 10 — the whole bundle, bound with cord.
  {
    size: 104,
    at: BUNDLE,
    under: (g, { accent }) => {
      glow(g, 0, -34, 34, accent, 0.14);
      ground(g, 62, 40);
    },
    over: (g, { accent }) => {
      for (const y of [19, 24, 29]) {
        setStroke(g, PAL.night0, 2.4);
        curvePath(g, quad([-11.5, y - 1], [0, y + 2.4], [11.5, y - 1]));
        g.stroke();
        setStroke(g, accent, 1.2);
        g.stroke();
      }
      setStroke(g, accent, 0.6);
      g.beginPath();
      g.moveTo(11, 28);
      g.quadraticCurveTo(18, 30, 17, 38);
      g.moveTo(11, 28);
      g.quadraticCurveTo(21, 27, 23, 34);
      g.stroke();
    },
  },
];

// ───────────────────────────── cups ─────────────────────────────

/** A small white blossom (Six of Cups). */
function blossom(g: Art, x: number, y: number, r: number, accent: string): void {
  glow(g, x, y, r * 2, accent, 0.4);
  setFill(g, PAL.white, 0.95);
  starPath(g, x, y, r, r * 0.45, 5);
  g.fill();
  setFill(g, accent);
  circle(g, x, y, r * 0.28);
  g.fill();
}

/** Tiny "vision" rising from a cup (Seven of Cups): star, ring, crescent or flame by index. */
function vision(g: Art, i: number, x: number, y: number, accent: string): void {
  glow(g, x, y, 6, accent, 0.35);
  setFill(g, PAL.goldHi);
  setStroke(g, PAL.goldHi, 0.6);
  switch (i % 4) {
    case 0:
      starPath(g, x, y, 3.2, 1.2, 5);
      g.fill();
      break;
    case 1:
      circle(g, x, y, 2.3);
      g.stroke();
      break;
    case 2:
      polygonDiamond(g, x, y, 2, 3.4);
      g.fill();
      break;
    default:
      starPath(g, x, y, 3.2, 0.9, 4);
      g.fill();
  }
}

function polygonDiamond(g: Art, x: number, y: number, w: number, h: number): void {
  g.beginPath();
  g.moveTo(x, y - h);
  g.lineTo(x + w, y);
  g.lineTo(x, y + h);
  g.lineTo(x - w, y);
  g.closePath();
}

const SEVEN_CUPS: Pip[] = [...row(4, -32, 66), ...row(3, 26, 44)];
const NINE_CUPS: Pip[] = [
  ...[-36, -18, 0, 18, 36].map((x): Pip => [x, -24 + (x / 36) ** 2 * 10]),
  ...[-27, -9, 9, 27].map((x): Pip => [x, 18 + (x / 27) ** 2 * 6]),
];
/** Ten of Cups: six cups ride above the rainbow, four below it. */
const RAINBOW = { cy: 20, rx: 30, ry: 39 };
const TEN_CUPS: Pip[] = [
  ...archPoints(6, 0, RAINBOW.cy, RAINBOW.rx + 9, RAINBOW.ry + 12, 163, 17),
  ...archPoints(4, 0, RAINBOW.cy, RAINBOW.rx - 9, RAINBOW.ry - 12, 152, 28),
].map(([x, y]): Pip => [x, y]);

const CUPS: PipSpec[] = [
  // Ace — the overflowing chalice: five streams, a pool below.
  {
    size: 76,
    at: [[0, 8]],
    under: (g, { accent }) => {
      glory(g, 0, -26, 30, 42, accent);
      setStroke(g, accent, 0.6, 0.9);
      const falls: Array<(t: number) => Pt> = [];
      mirrorX(g, 0, () => {
        g.beginPath();
        g.moveTo(21, -26);
        g.quadraticCurveTo(33, -44, 36, 44);
        g.moveTo(15, -27);
        g.quadraticCurveTo(34, -62, 44, 30);
        g.stroke();
      });
      for (const s of [-1, 1]) {
        falls.push(quad([s * 21, -26], [s * 33, -44], [s * 36, 44]), quad([s * 15, -27], [s * 34, -62], [s * 44, 30]));
      }
      dots(g, falls.flatMap((f) => [f(0.62), f(0.8), f(1)]), 0.9, accent);
      setStroke(g, accent, 0.45, 0.8);
      for (const [i, y] of [56, 61].entries()) {
        g.beginPath();
        g.ellipse(0, y, 30 - i * 10, 2.2 - i * 0.6, 0, 0, TAU);
        g.stroke();
      }
    },
    over: (g, { accent }) => {
      // The fifth stream: a jet rising from the heart of the cup.
      setStroke(g, accent, 0.6);
      g.beginPath();
      g.moveTo(0, -27);
      g.lineTo(0, -40);
      g.stroke();
      sparkle(g, 0, -46, 4, PAL.white);
    },
  },
  // 2 — two cups pledged beneath a caduceus.
  {
    size: 48,
    at: [[-22, 28], [22, 28]],
    under: (g, { accent }) => {
      const top = -50;
      const bottom = 16;
      glow(g, 0, -34, 26, accent, 0.18);
      // Wings
      setStroke(g, goldGradient(g, top - 8, top + 10), 0.6);
      mirrorX(g, 0, () => {
        for (const [i, len] of [20, 16, 11].entries()) {
          g.beginPath();
          g.moveTo(1.5, top + 2 + i * 2.6);
          g.quadraticCurveTo(len * 0.6, top - 9 + i * 3.4, len, top - 3 + i * 4.2);
          g.quadraticCurveTo(len * 0.55, top + 1 + i * 3.2, 1.5, top + 4.6 + i * 2.6);
          g.stroke();
        }
      });
      // Staff
      setStroke(g, PAL.gold, 0.9);
      g.beginPath();
      g.moveTo(0, top - 4);
      g.lineTo(0, bottom);
      g.stroke();
      setFill(g, PAL.goldHi);
      circle(g, 0, top - 6.5, 2.4);
      g.fill();
      // Two serpents, twining wider toward the top.
      for (const s of [-1, 1]) {
        setStroke(g, accent, 1);
        curvePath(g, (t) => {
          const y = bottom - 3 - t * (bottom - top - 12);
          return [s * Math.sin(t * Math.PI * 3) * (2.5 + 6.5 * t), y];
        }, 60);
        g.stroke();
        setFill(g, accent);
        circle(g, s * -4.2, top + 8.2, 1.5);
        g.fill();
      }
    },
  },
  // 3 — three cups raised together over a harvest garland.
  {
    size: 44,
    at: [[0, -28], [-24, 6, 9], [24, 6, -9]],
    under: (g, { accent }) => {
      glow(g, 0, -12, 34, accent, 0.14);
      for (const [x, y, r] of [[-17, -40, 2.2], [17, -40, 2.2], [0, -58, 2.8]] as const) sparkle(g, x, y, r, PAL.white, 0.9);
      const swag = quad([-38, 42], [0, 66], [38, 42]);
      sprig(g, swag, 11, 4.6, PAL.gold, 0.8);
      for (const t of [0.25, 0.5, 0.75]) {
        const [x, y] = swag(t);
        dots(g, [[x - 1.7, y + 1.4], [x + 1.7, y + 1.4], [x, y + 4.2], [x - 0.1, y - 1.2]], 1.6, accent);
      }
    },
  },
  // 4 — three cups at hand, a fourth offered from a cloud.
  {
    size: 36,
    at: [[-28, 40], [0, 40], [28, 40], [0, -30, 0, 1.2]],
    under: (g, { accent }) => {
      glow(g, 0, -34, 30, accent, 0.2);
      setStroke(g, PAL.gold, 0.4, 0.75);
      rays(g, 0, -30, 24, 36, 18, Math.PI, 0.5);
      g.globalAlpha = 1;
      ground(g, 60, 46);
    },
    over: (g, { accent }) => cloud(g, -6, 17, 5, accent),
  },
  // 5 — three cups spilled, two still standing.
  {
    size: 36,
    at: [[-14, -34], [14, -34], [-27, 16, 102], [27, 16, -102], [-3, 44, 98]],
    under: (g, { accent }) => {
      ground(g, 28, 46);
      ground(g, 56, 40);
      // What was poured out: pools spreading from each fallen rim.
      const pools: Array<[number, number, number]> = [[-2, 27, 9], [2, 30.5, 7], [24, 55, 10]];
      for (const [x, y, w] of pools) {
        setStroke(g, accent, 0.6, 0.9);
        wavePath(g, x - w, x + w, y, 0.7, 6);
        g.stroke();
        setStroke(g, accent, 0.45, 0.6);
        wavePath(g, x - w * 0.6, x + w * 0.6, y + 2.6, 0.6, 5, 2);
        g.stroke();
      }
      dots(g, [[-6, 22], [6, 23], [19, 50], [0, 24.5]], 0.9, accent);
    },
  },
  // 6 — six cups, a white flower in each.
  {
    size: 30,
    at: [-36, 6, 48].flatMap((y): Pip[] => [[-21, y], [21, y]]),
    over: (g, { accent }) => {
      for (const y of [-36, 6, 48]) {
        for (const x of [-21, 21]) blossom(g, x, y - 18.5, 4.4, accent);
      }
      for (const y of [-15, 27]) sparkle(g, 0, y, 2, PAL.goldHi, 0.8);
    },
  },
  // 7 — seven cups of visions floating on cloud.
  {
    size: 27,
    at: SEVEN_CUPS,
    under: (g, { accent }) => {
      cloud(g, -15, 40, 8, accent);
      cloud(g, 43, 30, 6, accent);
    },
    over: (g, { accent }) => SEVEN_CUPS.forEach(([x, y], i) => vision(g, i, x, y - 19, accent)),
  },
  // 8 — eight cups stacked (one place left empty) under the moon.
  {
    size: 25,
    at: [...row(5, 50, 72), [-27, 22], [-9, 22], [27, 22]],
    under: (g, { accent }) => {
      const my = -38;
      glow(g, 0, my, 34, accent, 0.22);
      setStroke(g, PAL.gold, 0.45, 0.8);
      circle(g, 0, my, 14);
      g.stroke();
      // Waning crescent cradling the dark disc.
      setFill(g, PAL.goldHi);
      g.beginPath();
      g.arc(0, my, 14, rad(60), rad(300), false);
      g.arc(7.5, my, 13, rad(249), rad(111), true);
      g.closePath();
      g.fill();
      setStroke(g, PAL.gold, 0.5, 0.75);
      g.beginPath();
      const ridge: Pt[] = [[-46, 4], [-33, -10], [-25, -3], [-14, -14], [-4, -2], [6, -9], [16, 0], [28, -12], [37, -4], [46, 2]];
      ridge.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
      g.globalAlpha = 1;
    },
  },
  // 9 — nine cups arrayed in an arc above the draped bench.
  {
    size: 27,
    at: NINE_CUPS,
    under: (g, { accent }) => {
      glow(g, 0, -52, 14, PAL.goldHi, 0.4);
      setFill(g, PAL.goldHi);
      starPath(g, 0, -52, 5.5, 1.8, 8);
      g.fill();
      setStroke(g, accent, 0.7);
      scallopPath(g, -38, 38, 44, 3, 6.5);
      g.stroke();
      setStroke(g, accent, 0.45, 0.7);
      scallopPath(g, -38, 38, 44, 3, 3.2);
      g.stroke();
      setStroke(g, PAL.gold, 0.6);
      g.beginPath();
      g.moveTo(-40, 44);
      g.lineTo(40, 44);
      g.stroke();
      dots(g, [[-38, 44], [-12.7, 44], [12.7, 44], [38, 44]], 1.3, PAL.goldHi);
    },
  },
  // 10 — ten cups borne on a rainbow over home.
  {
    size: 20,
    at: TEN_CUPS,
    under: (g, { accent }) => {
      const { cy, rx, ry } = RAINBOW;
      glow(g, 0, cy - 20, 44, accent, 0.14);
      const bands: Array<[number, string, number, number]> = [
        [-3, accent, 0.5, 0.55], [-1.5, PAL.gold, 0.5, 0.7], [0, accent, 0.9, 0.95], [1.5, PAL.goldHi, 0.5, 0.8], [3, accent, 0.5, 0.55],
      ];
      for (const [d, color, w, a] of bands) {
        setStroke(g, color, w, a);
        g.beginPath();
        g.ellipse(0, cy, rx + d, ry + d, 0, Math.PI, TAU);
        g.stroke();
      }
      g.globalAlpha = 1;
      // Home between two hills.
      setStroke(g, PAL.gold, 0.5, 0.8);
      curvePath(g, quad([-30, 56], [-16, 44], [-2, 56]));
      g.stroke();
      curvePath(g, quad([2, 56], [18, 46], [30, 56]));
      g.stroke();
      g.beginPath();
      g.moveTo(-6, 56);
      g.lineTo(-6, 47);
      g.lineTo(0, 41);
      g.lineTo(6, 47);
      g.lineTo(6, 56);
      mask(g);
      setStroke(g, PAL.goldHi, 0.7);
      g.stroke();
      setFill(g, accent);
      g.fillRect(-1.4, 50, 2.8, 6);
      ground(g, 56, 40);
    },
  },
];

export const PIPS_WC: Record<string, EmblemPainter> = { ...pipSet('wands', WANDS), ...pipSet('cups', CUPS) };
