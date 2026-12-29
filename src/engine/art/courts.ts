/**
 * Court cards (Page, Knight, Queen, King) of all four suits: four rank painters parameterised by suit.
 * Each rank has its own silhouette so the ranks read apart at thumbnail size —
 *   Page   : the symbol raised over a furled scroll, one feather
 *   Knight : a chess-knight horse head with the symbol carried like a lance, elemental speed lines
 *   Queen  : a rounded crown over a pointed arch framing the symbol
 *   King   : a tall spiked crown over a square battlemented throne-back framing the symbol
 * Keys are card ids (`<suit>-11` … `<suit>-14`).
 */
import type { Suit } from '@/core/types';
import {
  PAL, circle, glow, goldGradient, mirrorX, rays, setFill, setStroke, starDust, type Art, type EmblemPainter,
} from './kit';
import { TAU, curvePath, dots, mask, quad, rad, wavePath, type Pt } from './pips-wc';
import { drawSuitSymbol } from './suits';

const SUITS: readonly Suit[] = ['wands', 'cups', 'swords', 'pentacles'];
/** Width of each symbol as a fraction of its height (see `drawSuitSymbol`). */
const ASPECT: Record<Suit, number> = { wands: 0.24, swords: 0.24, cups: 0.64, pentacles: 1 };

/** Largest symbol size that fits a w × h box. */
const fit = (suit: Suit, w: number, h: number): number => Math.min(h, w / ASPECT[suit]);
const isTall = (suit: Suit): boolean => suit === 'wands' || suit === 'swords';

type RankPainter = (g: Art, suit: Suit, accent: string) => void;

// ───────────────────────────── Page ─────────────────────────────

const page: RankPainter = (g, suit, accent) => {
  const size = fit(suit, 40, 76);
  const cy = isTall(suit) ? -20 : -26;

  glow(g, 0, cy, 40, accent, 0.18);
  setStroke(g, PAL.gold, 0.4, 0.75);
  const r0 = isTall(suit) ? 16 : size * ASPECT[suit] * 0.5 + 6;
  rays(g, 0, cy, r0, r0 + 9, 24, Math.PI / 24, 0.5);
  g.globalAlpha = 1;

  // Feather: a quill tucked behind the scroll, sweeping up beside the symbol.
  const spine = quad([13, 56], [37, 26], [36, -34]);
  setStroke(g, accent, 0.45, 0.9);
  g.beginPath();
  for (let i = 0; i < 17; i++) {
    const t = 0.34 + (i / 16) * 0.64;
    const [x, y] = spine(t);
    const [x2, y2] = spine(t + 0.02);
    const a = Math.atan2(y2 - y, x2 - x);
    const len = 7.5 * Math.sin(Math.PI * (0.1 + (0.9 * i) / 16)) + 1;
    for (const s of [-1, 1]) {
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a + s * 0.95) * len, y + Math.sin(a + s * 0.95) * len);
    }
  }
  g.stroke();
  setStroke(g, PAL.goldHi, 0.8);
  curvePath(g, spine);
  g.stroke();

  drawSuitSymbol(g, suit, 0, cy, size, { accent });

  // Scroll: a band with both ends rolled up — news not yet read out.
  const y = 38;
  const half = 25;
  const h = 6.5;
  const gold = goldGradient(g, y - 9, y + 9);
  g.beginPath();
  g.moveTo(-half, y - h);
  g.quadraticCurveTo(0, y - h + 3, half, y - h);
  g.lineTo(half, y + h);
  g.quadraticCurveTo(0, y + h + 3, -half, y + h);
  g.closePath();
  mask(g, 0.16);
  setStroke(g, gold, 0.9);
  g.stroke();
  setStroke(g, accent, 0.45, 0.85);
  g.beginPath();
  for (const [dy, w] of [[-1.6, 16], [1.6, 12], [4.8, 15]] as const) {
    g.moveTo(-w, y + dy + 1.6);
    g.quadraticCurveTo(0, y + dy + 3.4, w, y + dy + 1.6);
  }
  g.stroke();
  g.globalAlpha = 1;
  mirrorX(g, 0, () => {
    circle(g, half + 2.5, y, h + 1.6);
    mask(g, 0.3);
    setStroke(g, gold, 0.9);
    g.stroke();
    setStroke(g, PAL.goldHi, 0.5);
    curvePath(g, (t) => {
      const a = t * TAU * 1.6;
      const r = (h + 1.6) * (1 - t * 0.85);
      return [half + 2.5 + Math.cos(a) * r, y + Math.sin(a) * r];
    }, 40);
    g.stroke();
  });
};

// ───────────────────────────── Knight ─────────────────────────────

/** Chess-knight head in profile facing +x; local box about x ∈ [-23, 25], y ∈ [-32, 30], standing on y = 30. */
const HORSE =
  'M -19 30 C -25 14 -24 -6 -14 -18 C -11 -22 -8 -24 -6 -25 L -3.5 -33 L 2.5 -25 ' +
  'C 9 -22 15 -14 19.5 -5 C 22 -1 24.5 3 24.5 7 C 24.5 11 21 13.5 17.5 12.5 C 14 11.5 11 8.5 8 6.5 ' +
  'C 5 7.5 3.5 11 4 15 C 5 21 11 25 14 30 Z';
/** Bridle: noseband, cheek strap, brow band */
const BRIDLE = 'M 15.5 -11.5 C 14 -6 13 2 12.5 9 M 13.5 -3 C 9 -6 5 -10 2 -16 M 2 -16 L 9.5 -19.5';
const MANE: ReadonlyArray<readonly [number, number, number]> = [[-8.5, -23, 6.5], [-13, -18, 7.5], [-17, -11, 8], [-19.5, -2, 8], [-21, 8, 7.5], [-21, 18, 6.5]];

function horseHead(g: Art, accent: string): void {
  const gold = goldGradient(g, -32, 30);
  // Mane: locks streaming back from the crest.
  setFill(g, gold);
  for (const [x, y, len] of MANE) {
    g.beginPath();
    g.moveTo(x + 2.5, y - 2);
    g.quadraticCurveTo(x - len * 0.5, y - 3.5, x - len, y + 3);
    g.quadraticCurveTo(x - len * 0.3, y + 1.5, x + 2, y + 3.5);
    g.closePath();
    g.fill();
  }
  const body = new Path2D(HORSE);
  setFill(g, PAL.night1);
  g.fill(body);
  const sheen = g.createLinearGradient(-24, 0, 25, 0);
  sheen.addColorStop(0, 'rgba(216,176,90,0.05)');
  sheen.addColorStop(0.55, 'rgba(216,176,90,0.2)');
  sheen.addColorStop(1, 'rgba(247,227,168,0.5)');
  setFill(g, sheen);
  g.fill(body);
  setStroke(g, gold, 1.1);
  g.stroke(body);
  // Jaw and neck modelling
  setStroke(g, PAL.gold, 0.45, 0.85);
  g.stroke(new Path2D('M 8 6.5 C 5 2 3 -4 4.5 -10 M -12 26 C -15 12 -13 -4 -6 -14 M -5 27 C -8 16 -6 6 -1 -2'));
  setStroke(g, accent, 0.8);
  g.stroke(new Path2D(BRIDLE));
  dots(g, [[2, -16], [13.5, -3]], 1.1, PAL.goldHi);
  // Eye and nostril — gems, as on a carved piece.
  glow(g, 8.5, -11.5, 4, accent, 0.5);
  dots(g, [[8.5, -11.5]], 1.5, accent);
  dots(g, [[8.9, -11.9]], 0.5, PAL.white);
  dots(g, [[20.5, 6.5]], 0.9, PAL.goldHi);
  // Ear crease
  setStroke(g, PAL.gold, 0.4);
  g.beginPath();
  g.moveTo(-3, -31);
  g.lineTo(-2.5, -24.5);
  g.stroke();
}

/** Speed lines in the suit's element: licking flames, rolling waves, straight gusts, kicked-up earth. */
function speedLines(g: Art, suit: Suit, accent: string): void {
  const lines: ReadonlyArray<readonly [number, number, number]> = [
    [-46, -22, -44], [-46, -28, -35], [-44, -24, -26], [-46, -30, -17], [-46, -30, -8], [-46, -33, 28], [-44, -31, 38], [-46, -33, 48],
  ];
  setStroke(g, accent, 0.6, 0.9);
  for (const [i, [x0, x1, y]] of lines.entries()) {
    switch (suit) {
      case 'wands':
        // Flame tongues: a wave that swells toward the rider.
        curvePath(g, (t) => [x0 + (x1 - x0) * t, y + Math.sin(t * 7 + i) * 2.4 * t], 24);
        break;
      case 'cups':
        wavePath(g, x0, x1, y, 1.3, 7, i * 1.7);
        break;
      case 'swords':
        g.beginPath();
        g.moveTo(x0, y);
        g.lineTo(x1, y);
        break;
      default:
        g.beginPath();
        g.setLineDash([3.2, 2.4]);
        g.moveTo(x0, y);
        g.lineTo(x1, y);
    }
    g.stroke();
    g.setLineDash([]);
    if (suit === 'pentacles') dots(g, [[x1 + 2.5, y]], 0.9, accent), setStroke(g, accent, 0.6, 0.9);
    if (suit === 'swords') {
      // Each gust ends in a curl.
      g.beginPath();
      g.arc(x1, y - 2, 2, Math.PI / 2, -Math.PI * 0.75, true);
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}

const knight: RankPainter = (g, suit, accent) => {
  speedLines(g, suit, accent);

  // The symbol, carried upright like a lance: it rises from behind the crest, clear of the ears.
  const tilt = rad(15);
  const foot: Pt = [-27, 38];
  const reach = isTall(suit) ? 98 : 68;
  const head: Pt = [foot[0] + Math.sin(tilt) * reach, foot[1] - Math.cos(tilt) * reach];
  glow(g, head[0], head[1] + 8, 24, accent, 0.22);
  if (isTall(suit)) {
    drawSuitSymbol(g, suit, (foot[0] + head[0]) / 2, (foot[1] + head[1]) / 2, reach, { accent, rotation: tilt });
  } else {
    const size = fit(suit, 24, 36);
    setStroke(g, goldGradient(g, head[1], foot[1]), 1.3);
    g.beginPath();
    g.moveTo(foot[0], foot[1]);
    g.lineTo(head[0], head[1]);
    g.stroke();
    drawSuitSymbol(g, suit, head[0] + 2, head[1] - size / 2 + 1, size, { accent, rotation: tilt * 0.5 });
  }

  g.save();
  g.translate(-1, 24);
  g.scale(1.12, 1.12);
  horseHead(g, accent);
  g.restore();

  // Plinth — the head stands like a chess piece.
  setStroke(g, goldGradient(g, 56, 64), 0.9);
  g.beginPath();
  g.moveTo(-26, 58.5);
  g.lineTo(19, 58.5);
  g.moveTo(-31, 62.5);
  g.lineTo(24, 62.5);
  g.stroke();
};

// ───────────────────────────── Queen ─────────────────────────────

/** Pointed arch standing on y = base. Path only (open at the bottom). */
function archPath(g: Art, halfW: number, base: number, spring: number, apex: number): void {
  g.beginPath();
  g.moveTo(-halfW, base);
  g.lineTo(-halfW, spring);
  g.quadraticCurveTo(-halfW, spring - (spring - apex) * 0.62, 0, apex);
  g.quadraticCurveTo(halfW, spring - (spring - apex) * 0.62, halfW, spring);
  g.lineTo(halfW, base);
}

/** Symbol placement inside a throne frame: centre y and size by suit. */
function enthrone(g: Art, suit: Suit, accent: string, top: number, bottom: number, width: number): void {
  const h = bottom - top;
  const size = fit(suit, width, h);
  const cy = isTall(suit) ? top + h / 2 : top + h * 0.48;
  glow(g, 0, cy, Math.max(24, size * 0.5), accent, 0.2);
  drawSuitSymbol(g, suit, 0, cy, size, { accent });
}

const queen: RankPainter = (g, suit, accent) => {
  const base = 58;
  const spring = 0;
  const apex = -40;
  const gold = goldGradient(g, -62, base);

  // Arch
  archPath(g, 31, base, spring, apex);
  g.closePath();
  mask(g, 0.07, accent);
  setStroke(g, gold, 1.2);
  archPath(g, 31, base, spring, apex);
  g.stroke();
  setStroke(g, accent, 0.45, 0.85);
  archPath(g, 27, base, spring + 1, apex + 6);
  g.stroke();
  g.globalAlpha = 1;
  // Capitals and plinth
  setStroke(g, gold, 0.9);
  g.beginPath();
  mirrorXPath(g, [[27, spring + 1], [35, spring + 1]]);
  mirrorXPath(g, [[27, spring + 4], [34, spring + 4]]);
  g.moveTo(-36, base);
  g.lineTo(36, base);
  g.moveTo(-40, base + 4);
  g.lineTo(40, base + 4);
  g.stroke();
  // Crockets climbing the arch
  const side = quad([31, spring], [31, spring - (spring - apex) * 0.62], [0, apex]);
  dots(g, [0.3, 0.55, 0.8].flatMap((t): Pt[] => {
    const [x, y] = side(t);
    return [[x + 2.2, y - 1.6], [-x - 2.2, y - 1.6]];
  }), 1.2, PAL.goldHi);

  enthrone(g, suit, accent, isTall(suit) ? -26 : -14, 54, 38);

  // Rounded crown: three arched hoops on a band, a pearl on each, an orb at the top.
  const cy = 0;
  g.save();
  g.translate(0, apex - 7);
  g.scale(1.35, 1.35);
  setStroke(g, gold, 0.9);
  for (const [x, r] of [[-7.5, 4.2], [7.5, 4.2], [0, 5.6]] as const) {
    g.beginPath();
    g.arc(x, cy, r, Math.PI, TAU);
    g.closePath();
    mask(g, 0.35);
    setStroke(g, gold, 0.9);
    g.stroke();
  }
  g.beginPath();
  g.rect(-12.5, cy, 25, 3.6);
  mask(g, 0.6);
  setStroke(g, gold, 0.9);
  g.stroke();
  dots(g, [[-7.5, cy + 1.8], [0, cy + 1.8], [7.5, cy + 1.8]], 0.9, accent);
  dots(g, [[-7.5, cy - 5.4], [7.5, cy - 5.4]], 1.3, PAL.white);
  glow(g, 0, cy - 9, 7, accent, 0.5);
  setFill(g, PAL.goldHi);
  circle(g, 0, cy - 8.4, 2.5);
  g.fill();
  dots(g, [[0, cy - 8.4]], 1, accent);
  g.restore();
};

function mirrorXPath(g: Art, seg: readonly [Pt, Pt]): void {
  for (const s of [-1, 1]) {
    g.moveTo(s * seg[0][0], seg[0][1]);
    g.lineTo(s * seg[1][0], seg[1][1]);
  }
}

// ───────────────────────────── King ─────────────────────────────

const king: RankPainter = (g, suit, accent) => {
  const base = 58;
  const top = -30;
  const half = 31;
  const gold = goldGradient(g, -68, base);

  // Throne-back: a square tower wall with five merlons.
  const merlon = 8.4;
  const gap = (half * 2 - merlon * 5) / 4;
  g.beginPath();
  g.moveTo(-half, base);
  g.lineTo(-half, top - 6);
  for (let i = 0; i < 5; i++) {
    const x = -half + i * (merlon + gap);
    g.lineTo(x, top - 6);
    g.lineTo(x + merlon, top - 6);
    if (i < 4) {
      g.lineTo(x + merlon, top);
      g.lineTo(x + merlon + gap, top);
    }
  }
  g.lineTo(half, base);
  g.closePath();
  mask(g, 0.07, accent);
  setStroke(g, gold, 1.2);
  g.stroke();
  setStroke(g, accent, 0.45, 0.85);
  g.strokeRect(-half + 5, top + 5, half * 2 - 10, base - top - 9);
  g.globalAlpha = 1;
  // Arm-rests and dais
  setStroke(g, gold, 0.9);
  mirrorX(g, 0, () => {
    g.beginPath();
    g.rect(half, 26, 8, 32);
    mask(g, 0.2);
    setStroke(g, gold, 0.9);
    g.stroke();
    setFill(g, PAL.goldHi);
    circle(g, half + 4, 23.4, 2.6);
    g.fill();
  });
  g.beginPath();
  g.moveTo(-42, base);
  g.lineTo(42, base);
  g.moveTo(-45, base + 4);
  g.lineTo(45, base + 4);
  g.stroke();
  dots(g, [[-half + 5, top + 5], [half - 5, top + 5], [-half + 5, base - 4], [half - 5, base - 4]], 1.1, PAL.goldHi);

  enthrone(g, suit, accent, top + 8, 54, 40);

  // Tall crown: five spikes, the middle one highest, a gem on every point.
  const cy = 0;
  g.save();
  g.translate(0, top - 12);
  g.scale(1.25, 1.25);
  const pts: Pt[] = [[-13, cy]];
  const tips: Pt[] = [];
  for (let i = 0; i < 5; i++) {
    const x = -13 + i * 5.2;
    const lift = 19 - Math.abs(i - 2) * 4.5;
    tips.push([x + 2.6, cy - lift]);
    pts.push([x + 2.6, cy - lift], [x + 5.2, cy - (i < 4 ? 4 : 0)]);
  }
  glow(g, 0, cy - 10, 22, accent, 0.2);
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.lineTo(13, cy + 4);
  g.lineTo(-13, cy + 4);
  g.closePath();
  mask(g, 0.4);
  setStroke(g, gold, 0.9);
  g.stroke();
  g.beginPath();
  g.moveTo(-13, cy);
  g.lineTo(13, cy);
  g.stroke();
  dots(g, tips, 1.3, PAL.goldHi);
  dots(g, [tips[2]!], 1.7, PAL.white);
  dots(g, [[-7, cy + 2], [0, cy + 2], [7, cy + 2]], 0.9, accent);
  g.restore();
};

// ───────────────────────────── table ─────────────────────────────

const RANKS: ReadonlyArray<readonly [number, RankPainter]> = [[11, page], [12, knight], [13, queen], [14, king]];

function court(suit: Suit, paint: RankPainter): EmblemPainter {
  return (g, { rng, accent }) => {
    starDust(g, rng, -47, -69, 94, 138, 50);
    paint(g, suit, accent);
    g.globalAlpha = 1;
  };
}

export const COURTS: Record<string, EmblemPainter> = Object.fromEntries(
  SUITS.flatMap((suit) => RANKS.map(([n, paint]) => [`${suit}-${n}`, court(suit, paint)] as const)),
);
