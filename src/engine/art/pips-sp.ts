/**
 * Pip cards (Ace–10) of Swords and Pentacles. Same table-driven machinery as `pips-wc.ts`:
 * a layout of N symbols plus one small supporting motif. Keys are card ids.
 */
import {
  PAL, circle, crescentPath, glow, goldGradient, mirrorX, roundRectPath, setFill, setStroke, sparkle, starPath,
  type Art, type EmblemPainter,
} from './kit';
import {
  TAU, curvePath, dots, glory, ground, leaf, mask, pipSet, quad, rad, row, sprig, wavePath,
  type Pip, type PipSpec, type Pt,
} from './pips-wc';

const deg = (r: number): number => (r * 180) / Math.PI;

/** A symbol whose hilt/foot sits at `from` and whose point/head reaches `to`, for a card of base size `size`. */
function span(from: Pt, to: Pt, size: number): Pip {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  return [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, deg(Math.atan2(dx, -dy)), Math.hypot(dx, dy) / size];
}

function polyline(g: Art, pts: readonly Pt[]): void {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
}

// ───────────────────────────── swords ─────────────────────────────

function heartPath(g: Art, cx: number, cy: number, s: number): void {
  const p = (x: number, y: number): Pt => [cx + x * s, cy + y * s];
  g.beginPath();
  g.moveTo(...p(0, -0.45));
  g.bezierCurveTo(...p(-0.2, -0.95), ...p(-1.1, -0.95), ...p(-1.1, -0.3));
  g.bezierCurveTo(...p(-1.1, 0.25), ...p(-0.45, 0.6), ...p(0, 1));
  g.bezierCurveTo(...p(0.45, 0.6), ...p(1.1, 0.25), ...p(1.1, -0.3));
  g.bezierCurveTo(...p(1.1, -0.95), ...p(0.2, -0.95), ...p(0, -0.45));
  g.closePath();
}

/** Open crown ring seen slightly from above; `front` draws the near half (over the blade), else the far half. */
function crownRing(g: Art, cy: number, front: boolean, accent: string): void {
  const rx = 9.5;
  const ry = 2.6;
  if (!front) {
    setStroke(g, PAL.gold, 0.5, 0.8);
    g.beginPath();
    g.ellipse(0, cy, rx, ry, 0, Math.PI, TAU);
    g.stroke();
    g.globalAlpha = 1;
    return;
  }
  g.beginPath();
  g.ellipse(0, cy, rx, ry, 0, 0, Math.PI);
  g.lineTo(-rx, cy - 3);
  const tips = 5;
  for (let i = 0; i < tips; i++) {
    const x0 = -rx + (i * 2 * rx) / tips;
    const w = (2 * rx) / tips;
    const lift = 5.5 + (i === 2 ? 2.5 : i % 2 ? 1 : 0);
    g.lineTo(x0 + w / 2, cy - 3 - lift + Math.abs(i - 2) * 0.6);
    g.lineTo(x0 + w, cy - 3 + (i === tips - 1 ? 0 : 1.2));
  }
  g.closePath();
  mask(g, 0.3);
  setStroke(g, goldGradient(g, cy - 12, cy + 3), 0.8);
  g.stroke();
  dots(g, [[-5.7, cy + 0.6], [0, cy + 1.4], [5.7, cy + 0.6]], 0.9, accent);
}

/** Ten of Swords: hilts fanned across the dark sky, every point driven down to the horizon. */
const TEN_SIZE = 92;
const TEN_SWORDS: Pip[] = Array.from({ length: 10 }, (_, i) => {
  const u = (i - 4.5) / 4.5;
  const tip: Pt = [u * 19, 40 - 5 * (1 - u * u)];
  const hilt: Pt = [u * 43, -56 + 12 * u * u];
  // Every other sword is shorter so the cross-guards interleave instead of colliding.
  const k = i % 2 ? 0.8 : 1;
  return span([tip[0] + (hilt[0] - tip[0]) * k, tip[1] + (hilt[1] - tip[1]) * k], tip, TEN_SIZE);
});

const SWORDS: PipSpec[] = [
  // Ace — the sword through the crown, laurel and palm hanging from it.
  {
    size: 112,
    at: [[0, 4]],
    under: (g, { accent }) => {
      glory(g, 0, -34, 16, 40, accent);
      crownRing(g, -34, false, accent);
      mirrorX(g, 0, () => {
        setStroke(g, PAL.gold, 0.5, 0.8);
        polyline(g, [[20, 62], [30, 48], [35, 54], [46, 40]]);
        g.stroke();
        g.globalAlpha = 1;
      });
    },
    over: (g, { accent }) => {
      crownRing(g, -34, true, accent);
      mirrorX(g, 0, () => sprig(g, quad([9.5, -34], [25, -34], [27, -6]), 6, 5.2, PAL.gold, 0.6));
    },
  },
  // 2 — two blades crossed in balance over the crescent and the still sea.
  {
    size: 100,
    at: [[0, 6, -30], [0, 6, 30]],
    under: (g, { accent }) => {
      glow(g, 0, -46, 22, accent, 0.3);
      setFill(g, PAL.goldHi);
      crescentPath(g, 0, -50, 10, 0.32, -Math.PI / 2);
      g.fill();
      for (const [i, y] of [52, 58, 64].entries()) {
        setStroke(g, accent, 0.45, 0.85 - i * 0.2);
        wavePath(g, -40 + i * 5, 40 - i * 5, y, 0.8, 9, i * 2.2);
        g.stroke();
      }
      g.globalAlpha = 1;
    },
  },
  // 3 — the heart pierced by three swords, under rain.
  {
    size: 88,
    at: [[0, -6, 180], [0, -6, 152], [0, -6, 208]],
    under: (g, { rng, accent }) => {
      setStroke(g, accent, 0.35, 0.6);
      g.beginPath();
      for (let i = 0; i < 22; i++) {
        const x = (rng.next() < 0.5 ? -1 : 1) * rng.range(24, 44);
        const y = rng.range(-20, 56);
        g.moveTo(x, y);
        g.lineTo(x - 1.2, y + 5);
      }
      g.stroke();
      g.globalAlpha = 1;
      glow(g, 0, -8, 34, accent, 0.2);
      heartPath(g, 0, -12, 26);
      mask(g, 0.3, accent);
      setStroke(g, goldGradient(g, -36, 14), 1.3);
      g.stroke();
      heartPath(g, 0, -11.4, 22.5);
      setStroke(g, accent, 0.4, 0.8);
      g.stroke();
      g.globalAlpha = 1;
    },
    over: (g, { accent }) => {
      dots(g, [[-4, 19], [4, 19], [-9, 14], [9, 14]], 1, accent);
    },
  },
  // 4 — three swords hung at rest, the fourth laid along the tomb.
  {
    size: 60,
    at: [[-20, -28, 180], [0, -28, 180], [20, -28, 180], [0, 38, 90, 1.4]],
    under: (g, { accent }) => {
      setStroke(g, PAL.gold, 0.6);
      g.beginPath();
      g.moveTo(-32, -62);
      g.lineTo(32, -62);
      g.stroke();
      dots(g, [[-20, -62], [0, -62], [20, -62]], 1.2, PAL.goldHi);
      glow(g, 0, 40, 40, accent, 0.14);
      setStroke(g, goldGradient(g, 46, 60), 0.7);
      roundRectPath(g, -44, 50, 88, 8, 1.5);
      g.stroke();
      setStroke(g, PAL.gold, 0.4, 0.7);
      g.beginPath();
      g.moveTo(-40, 62);
      g.lineTo(40, 62);
      for (let x = -36; x <= 36; x += 12) {
        g.moveTo(x, 52);
        g.lineTo(x, 56);
      }
      g.stroke();
      g.globalAlpha = 1;
    },
  },
  // 5 — three swords gathered up, two left lying on the field under a torn sky.
  {
    size: 80,
    at: [
      span([-4, 20], [-28, -52], 80), span([0, 22], [0, -60], 80), span([4, 20], [28, -52], 80),
      [-3, 50, 76, 0.9], [3, 44, -78, 0.9],
    ],
    under: (g, { accent }) => {
      setStroke(g, accent, 0.5, 0.7);
      mirrorX(g, 0, () => {
        polyline(g, [[14, -14], [26, -19], [22, -12], [38, -18], [33, -9], [46, -13]]);
        g.stroke();
        polyline(g, [[20, 6], [31, 1], [28, 8], [44, 3]]);
        g.stroke();
      });
      g.globalAlpha = 1;
      ground(g, 58, 44);
    },
  },
  // 6 — six swords standing in the ferry, rough water behind and calm ahead.
  {
    size: 70,
    at: row(6, -12, 50, 180),
    over: (g, { accent }) => {
      g.beginPath();
      g.moveTo(-44, 16);
      g.quadraticCurveTo(-40, 21, -34, 21);
      g.lineTo(34, 21);
      g.quadraticCurveTo(40, 21, 44, 16);
      g.quadraticCurveTo(40, 38, 22, 39);
      g.lineTo(-22, 39);
      g.quadraticCurveTo(-40, 38, -44, 16);
      g.closePath();
      mask(g, 0.14);
      setStroke(g, goldGradient(g, 16, 40), 0.9);
      g.stroke();
      setStroke(g, PAL.gold, 0.4, 0.8);
      curvePath(g, quad([-38, 27], [0, 31], [38, 27]));
      g.stroke();
      for (const [i, y] of [46, 52, 58].entries()) {
        setStroke(g, accent, 0.5, 0.9 - i * 0.2);
        // Amplitude dies away left → right: troubled water astern, smooth water ahead.
        curvePath(g, (t) => {
          const x = -42 + 84 * t;
          return [x, y + Math.sin(x * 0.75 + i * 2) * 1.8 * (1 - t) ** 1.5];
        }, 70);
        g.stroke();
      }
      g.globalAlpha = 1;
    },
  },
  // 7 — five swords carried off, two left planted by the tents.
  {
    size: 74,
    at: [
      ...[-2, -1, 0, 1, 2].map((k): Pip => span([k * 2.2, 22 - Math.abs(k)], [k * 13, -50 + Math.abs(k) * 5], 74)),
      [-38, 26, 180, 0.8], [38, 26, 180, 0.8],
    ],
    under: (g, { accent }) => {
      ground(g, 56, 46);
      mirrorX(g, 0, () => {
        polyline(g, [[10, 56], [20, 36], [30, 56]]);
        mask(g, 0.1);
        setStroke(g, PAL.gold, 0.6);
        g.stroke();
        setStroke(g, PAL.gold, 0.4, 0.8);
        polyline(g, [[20, 36], [20, 56]]);
        g.stroke();
        setFill(g, accent);
        g.beginPath();
        g.moveTo(20, 36);
        g.lineTo(20, 30);
        g.lineTo(25, 32);
        g.lineTo(20, 34);
        g.fill();
      });
    },
  },
  // 8 — a cage of eight blades, wound about with binding cloth.
  {
    size: 76,
    at: [-40, -31, -22, -13, 13, 22, 31, 40].map((x, i): Pip => [x, i % 2 ? 2 : -8, 180]),
    under: (g) => ground(g, 44, 46),
    over: (g, { accent }) => {
      for (const [y, ph] of [[2, 0], [9, Math.PI], [16, 0.6]] as const) {
        setStroke(g, PAL.night0, 2.2, 0.9);
        wavePath(g, -44, 44, y, 2.2, 18, ph);
        g.stroke();
        setStroke(g, accent, 0.9, 0.95);
        g.stroke();
      }
      g.globalAlpha = 1;
      // The gap between the blades: a way out for whoever looks for it.
      sparkle(g, 0, -30, 3, PAL.white, 0.9);
    },
  },
  // 9 — nine blades barring the dark above the bed.
  {
    size: 78,
    at: Array.from({ length: 9 }, (_, i): Pip => [i % 2 ? 4.5 : -4.5, -54 + i * 8.6, 90]),
    under: (g, { accent }) => {
      glow(g, 0, 44, 36, accent, 0.14);
      setStroke(g, goldGradient(g, 30, 60), 0.7);
      roundRectPath(g, -40, 32, 80, 7, 2);
      g.stroke();
      g.beginPath();
      g.rect(-36, 39, 72, 16);
      g.moveTo(-36, 55);
      g.lineTo(-36, 61);
      g.moveTo(36, 55);
      g.lineTo(36, 61);
      g.stroke();
      // Quilt: diamonds with a star in every other one.
      setStroke(g, PAL.gold, 0.35, 0.8);
      g.beginPath();
      for (let x = -36; x < 36; x += 12) {
        g.moveTo(x, 47);
        g.lineTo(x + 6, 39);
        g.lineTo(x + 12, 47);
        g.lineTo(x + 6, 55);
        g.closePath();
      }
      g.stroke();
      for (let x = -30; x <= 30; x += 24) {
        setFill(g, accent);
        starPath(g, x, 47, 2.2, 0.8, 4);
        g.fill();
      }
      g.globalAlpha = 1;
    },
  },
  // 10 — ten blades fanned downward to the horizon, where day is breaking.
  {
    size: TEN_SIZE,
    at: TEN_SWORDS,
    under: (g, { accent }) => {
      const hy = 48;
      glow(g, 0, hy + 2, 46, PAL.goldHi, 0.42);
      glow(g, 0, hy, 30, accent, 0.2);
      setStroke(g, PAL.goldHi, 0.4, 0.8);
      g.beginPath();
      for (let i = 1; i < 12; i++) {
        const a = Math.PI + (i * Math.PI) / 12;
        g.moveTo(Math.cos(a) * 11, hy + Math.sin(a) * 11);
        g.lineTo(Math.cos(a) * (i % 2 ? 16 : 20), hy + Math.sin(a) * (i % 2 ? 16 : 20));
      }
      g.stroke();
      setFill(g, PAL.goldHi);
      g.beginPath();
      g.arc(0, hy, 8, Math.PI, TAU);
      g.fill();
      ground(g, hy, 46, PAL.goldHi, 0.7);
      setStroke(g, accent, 0.45, 0.7);
      wavePath(g, -34, 34, hy + 6, 0.7, 9);
      g.stroke();
      wavePath(g, -22, 22, hy + 11, 0.6, 8, 2);
      g.stroke();
      g.globalAlpha = 1;
    },
  },
];

// ───────────────────────────── pentacles ─────────────────────────────

/** Night discs behind coins so line work passing underneath does not show through their open engraving. */
function seats(g: Art, at: readonly Pip[], size: number): void {
  setFill(g, PAL.night1);
  for (const [x, y, , s = 1] of at) {
    circle(g, x, y, (size * s) / 2);
    g.fill();
  }
}

/** Pointed (gothic) arch outline standing on y = `base`. Path only. */
function archPath(g: Art, halfW: number, base: number, spring: number, apex: number): void {
  g.beginPath();
  g.moveTo(-halfW, base);
  g.lineTo(-halfW, spring);
  g.quadraticCurveTo(-halfW, (spring + apex) / 2 - 6, 0, apex);
  g.quadraticCurveTo(halfW, (spring + apex) / 2 - 6, halfW, spring);
  g.lineTo(halfW, base);
}

const THREE_P: Pip[] = [[0, -26], [-16, 2], [16, 2]];
const FOUR_P: Pip[] = [[0, -48], [0, -6, 0, 1.5], [-23, 42], [23, 42]];
const FIVE_P: Pip[] = [[0, -38], [-15, -12], [15, -12], [-15, 16], [15, 16]];
const SEVEN_P: Pip[] = [[0, -54], [-20, -37], [20, -37], [0, -20], [-28, -10], [28, -10], [24, 46]];
const NINE_P: Pip[] = [-32, -6, 20].flatMap((y) => [-27, 0, 27].map((x): Pip => [x, y]));
/** Tree of Life: the ten sephiroth, Kether at the crown to Malkuth at the root. */
const TREE: Pip[] = [[0, -60], [24, -45], [-24, -45], [24, -15], [-24, -15], [0, 0], [24, 18], [-24, 18], [0, 34], [0, 58]];
const TREE_PATHS: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [0, 2], [0, 5], [1, 2], [1, 5], [1, 3], [2, 5], [2, 4], [3, 4], [3, 5], [3, 6], [4, 5], [4, 7], [5, 6],
  [5, 7], [5, 8], [6, 7], [6, 8], [6, 9], [7, 8], [7, 9], [8, 9],
];

const PENTACLES: PipSpec[] = [
  // Ace — the radiant coin over a garden.
  {
    size: 60,
    at: [[0, -14]],
    under: (g, { accent }) => {
      glory(g, 0, -14, 35, 46, accent);
      mirrorX(g, 0, () => {
        const stem = quad([4, 64], [34, 60], [40, 26]);
        sprig(g, stem, 7, 6, accent, 0.7);
        const [x, y] = stem(1);
        setFill(g, PAL.white);
        starPath(g, x, y - 2, 3, 1.3, 5);
        g.fill();
      });
      ground(g, 64, 30);
    },
  },
  // 2 — two coins juggled inside the endless loop, the sea rolling behind.
  {
    size: 32,
    at: [[0, -27], [0, 27]],
    under: (g, { accent }) => {
      setStroke(g, accent, 0.45, 0.7);
      mirrorX(g, 0, () => {
        for (const [i, y] of [-7, 0, 7].entries()) {
          wavePath(g, 20, 45, y, 1.6 - i * 0.3, 10, i * 2);
          g.stroke();
        }
      });
      g.globalAlpha = 1;
      const loop = (k: number) => (t: number): Pt => [Math.sin(t * TAU * 2) * 24 * k, Math.sin(t * TAU) * (50 + (k - 1) * 40)];
      setStroke(g, PAL.night0, 3.4);
      curvePath(g, loop(1), 120);
      g.stroke();
      setStroke(g, goldGradient(g, -50, 50), 1.1);
      g.stroke();
      setStroke(g, accent, 0.45, 0.9);
      curvePath(g, loop(0.9), 120);
      g.stroke();
      g.globalAlpha = 1;
    },
  },
  // 3 — three coins set in the tracery of an arch, the mason's dividers below.
  {
    size: 30,
    at: THREE_P,
    under: (g, { accent }) => {
      glow(g, 0, -12, 34, accent, 0.14);
      setStroke(g, goldGradient(g, -64, 58), 0.9);
      archPath(g, 36, 58, -6, -66);
      g.stroke();
      setStroke(g, PAL.gold, 0.4, 0.8);
      archPath(g, 32, 58, -5, -59);
      g.stroke();
      g.beginPath();
      g.moveTo(-40, 58);
      g.lineTo(40, 58);
      g.moveTo(-32, 24);
      g.lineTo(32, 24);
      g.stroke();
      g.globalAlpha = 1;
      // Dividers
      setStroke(g, accent, 0.8);
      polyline(g, [[-8, 54], [0, 32], [8, 54]]);
      g.stroke();
      setFill(g, PAL.goldHi);
      circle(g, 0, 31, 1.8);
      g.fill();
      setStroke(g, accent, 0.4, 0.8);
      g.beginPath();
      g.arc(0, 32, 14, rad(70), rad(110));
      g.stroke();
      g.globalAlpha = 1;
    },
  },
  // 4 — one coin held fast in a strongbox, one above, two underfoot.
  {
    size: 26,
    at: FOUR_P,
    under: (g, { accent }) => {
      glow(g, 0, -6, 30, accent, 0.16);
      setStroke(g, PAL.gold, 0.4, 0.75);
      polyline(g, [[0, -48], [-23, 42], [23, 42], [0, -48]]);
      g.stroke();
      g.globalAlpha = 1;
      seats(g, FOUR_P, 26);
      setStroke(g, goldGradient(g, -30, 18), 0.9);
      roundRectPath(g, -24, -30, 48, 48, 2);
      mask(g);
      g.stroke();
      setStroke(g, accent, 0.4, 0.8);
      roundRectPath(g, -21.5, -27.5, 43, 43, 1);
      g.stroke();
      dots(g, [[-24, -30], [24, -30], [-24, 18], [24, 18]], 1.5, PAL.goldHi);
    },
  },
  // 5 — five coins glowing in a window, snow falling outside.
  {
    size: 25,
    at: FIVE_P,
    under: (g, { rng, accent }) => {
      archPath(g, 31, 34, -22, -66);
      g.closePath();
      mask(g, 0.1, accent);
      setStroke(g, goldGradient(g, -66, 34), 0.9);
      g.stroke();
      // Leading between the panes.
      setStroke(g, PAL.gold, 0.4, 0.8);
      g.beginPath();
      g.moveTo(0, -66);
      g.lineTo(0, 34);
      g.moveTo(-31, 2);
      g.lineTo(31, 2);
      g.moveTo(-29, -25);
      g.lineTo(29, -25);
      g.stroke();
      g.globalAlpha = 1;
      seats(g, FIVE_P, 25);
      setStroke(g, PAL.gold, 0.5, 0.8);
      curvePath(g, quad([-46, 62], [0, 52], [46, 62]));
      g.stroke();
      setFill(g, PAL.white);
      for (let i = 0; i < 26; i++) {
        const x = rng.range(-45, 45);
        const y = Math.abs(x) > 34 ? rng.range(-50, 60) : rng.range(38, 60);
        g.globalAlpha = rng.range(0.5, 0.95);
        circle(g, x, y, rng.range(0.4, 0.9));
        g.fill();
      }
      g.globalAlpha = 1;
    },
  },
  // 6 — the scales held level, six coins measured out beneath them.
  {
    size: 22,
    at: [[-28, 0], [28, 0], [-20, 25], [20, 25], [-12, 50], [12, 50]],
    under: (g, { accent }) => {
      const beam = -46;
      const pan = -20;
      glow(g, 0, -40, 30, accent, 0.16);
      setStroke(g, goldGradient(g, -62, -14), 0.9);
      g.beginPath();
      g.moveTo(0, -60);
      g.lineTo(0, beam + 6);
      g.moveTo(-28, beam);
      g.quadraticCurveTo(0, beam - 5, 28, beam);
      g.stroke();
      circle(g, 0, -62, 2.6);
      g.stroke();
      setFill(g, accent);
      polylineDiamond(g, 0, beam + 6, 2, 3.2);
      g.fill();
      mirrorX(g, 0, () => {
        setStroke(g, PAL.gold, 0.4, 0.85);
        polyline(g, [[17, pan], [28, beam], [39, pan]]);
        g.stroke();
        g.globalAlpha = 1;
        g.beginPath();
        g.moveTo(16, pan);
        g.lineTo(40, pan);
        g.quadraticCurveTo(28, pan + 9, 16, pan);
        mask(g, 0.25);
        setStroke(g, PAL.gold, 0.8);
        g.stroke();
      });
      for (const y of [12.5, 37.5]) sparkle(g, 0, y, 2, PAL.goldHi, 0.8);
    },
  },
  // 7 — six coins ripening on the vine, a seventh already fallen.
  {
    size: 21,
    at: SEVEN_P,
    under: (g, { accent }) => {
      ground(g, 58, 44);
      setStroke(g, goldGradient(g, -54, 58), 1);
      g.beginPath();
      g.moveTo(-3, 58);
      g.bezierCurveTo(8, 30, -8, 6, 0, -54);
      g.stroke();
      const shoots: Array<[Pt, Pt, Pt]> = [
        [[-1, -30], [-8, -40], [-20, -37]], [[-1, -30], [9, -40], [20, -37]],
        [[-2, -4], [-16, -2], [-28, -10]], [[-2, -4], [14, -2], [28, -10]],
        [[2, 34], [12, 30], [18, 40]],
      ];
      for (const [a, c, b] of shoots) sprig(g, quad(a, c, b), 2, 5, accent, 0.9);
      setFill(g, accent, 0.92);
      for (const [x, y, a] of [[1, 22, -0.5], [0, 22, 3.6], [3, 44, -0.3], [-2, 46, 3.4], [-3, 10, 3.5]] as const) leaf(g, x, y, a, 7);
      g.globalAlpha = 1;
      // Tendrils
      setStroke(g, accent, 0.4, 0.8);
      mirrorX(g, 0, () => {
        g.beginPath();
        g.moveTo(8, -52);
        g.bezierCurveTo(16, -62, 26, -58, 22, -52);
        g.stroke();
      });
      g.globalAlpha = 1;
      seats(g, SEVEN_P, 21);
    },
  },
  // 8 — eight coins in two ranks, the craftsman's hammer and chisel between them.
  {
    size: 24,
    at: [-45, -15, 15, 45].flatMap((y): Pip[] => [[-27, y], [27, y]]),
    under: (g, { accent }) => {
      glow(g, 0, 0, 26, accent, 0.16);
      // Chisel
      g.save();
      g.translate(0, 2);
      g.rotate(rad(24));
      setStroke(g, PAL.gold, 0.7);
      g.beginPath();
      g.rect(-1.3, -20, 2.6, 13);
      g.stroke();
      g.beginPath();
      g.moveTo(-1.3, -7);
      g.lineTo(-2.4, 12);
      g.lineTo(2.4, 12);
      g.lineTo(1.3, -7);
      mask(g, 0.5);
      g.stroke();
      g.restore();
      // Hammer
      g.save();
      g.translate(0, 2);
      g.rotate(rad(-24));
      setStroke(g, goldGradient(g, -22, 22), 1.3);
      g.beginPath();
      g.moveTo(0, -13);
      g.lineTo(0, 22);
      g.stroke();
      roundRectPath(g, -7.5, -21, 15, 8, 1.2);
      mask(g, 0.55);
      setStroke(g, PAL.goldHi, 0.7);
      g.stroke();
      g.restore();
      for (const [x, y, r] of [[-9, 22, 1.6], [9, 26, 1.3], [0, 32, 1.8]] as const) sparkle(g, x, y, r, accent, 0.9);
    },
  },
  // 9 — nine coins in a walled vineyard heavy with grapes.
  {
    size: 22,
    at: NINE_P,
    under: (g, { accent }) => {
      mirrorX(g, 0, () => sprig(g, quad([0, -57], [30, -62], [43, -40]), 6, 5, accent, 0.8));
      mirrorX(g, 0, () => sprig(g, quad([12, 44], [34, 50], [42, 36]), 3, 5, accent, 0.8));
      // Grape cluster
      const grapes: Pt[] = [];
      for (let r = 0; r < 4; r++) {
        for (let i = 0; i <= 3 - r; i++) grapes.push([(i - (3 - r) / 2) * 4.2, 44 + r * 3.7]);
      }
      glow(g, 0, 49, 14, accent, 0.25);
      dots(g, grapes, 2, accent, 0.95);
      setStroke(g, PAL.gold, 0.5);
      g.beginPath();
      g.moveTo(0, 41.5);
      g.lineTo(0, 37);
      g.moveTo(-12, 44);
      g.quadraticCurveTo(0, 38, 12, 44);
      g.stroke();
    },
  },
  // 10 — ten coins on the Tree of Life.
  {
    size: 19,
    at: TREE,
    under: (g, { accent }) => {
      glow(g, 0, 0, 44, accent, 0.14);
      setStroke(g, PAL.gold, 0.45, 0.8);
      g.beginPath();
      for (const [a, b] of TREE_PATHS) {
        g.moveTo(TREE[a]![0], TREE[a]![1]);
        g.lineTo(TREE[b]![0], TREE[b]![1]);
      }
      g.stroke();
      g.globalAlpha = 1;
      seats(g, TREE, 19);
    },
  },
];

function polylineDiamond(g: Art, x: number, y: number, w: number, h: number): void {
  polyline(g, [[x, y - h], [x + w, y], [x, y + h], [x - w, y]]);
  g.closePath();
}

export const PIPS_SP: Record<string, EmblemPainter> = { ...pipSet('swords', SWORDS), ...pipSet('pentacles', PENTACLES) };
