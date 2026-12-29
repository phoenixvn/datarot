/**
 * Major Arcana emblems XVII–XXI. Keys are card ids.
 * `major-17` (The Star) is the STYLE EXEMPLAR for the whole deck: gold engraving, one accent colour,
 * a clear focal symbol in the upper two thirds, a quieter supporting motif below, fine star dust.
 */
import {
  PAL, circle, crescentPath, glow, goldGradient, mirrorX, radial, rays, setFill, setStroke, sparkle, starDust,
  starPath, withAlpha,
  type Art, type EmblemPainter,
} from '../kit';

type Pt = readonly [number, number];

const TAU = Math.PI * 2;
const rad = (deg: number): number => (deg * Math.PI) / 180;

// ───────────────────────────── shared motifs ─────────────────────────────

/** Vertical fade of one colour between two alphas: gives line art body yet stays dark. */
function fade(g: Art, color: string, y0: number, y1: number, a0: number, a1: number): CanvasGradient {
  const grad = g.createLinearGradient(0, y0, 0, y1);
  grad.addColorStop(0, withAlpha(color, a0));
  grad.addColorStop(1, withAlpha(color, a1));
  return grad;
}

function polyPath(g: Art, pts: readonly Pt[], close = false): void {
  g.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? g.moveTo(x, y) : g.lineTo(x, y)));
  if (close) g.closePath();
}

/** Fill the current path with opaque night, then a translucent tint, so it hides what lies behind it. */
function body(g: Art, tint: string | CanvasGradient, alpha = 1): void {
  setFill(g, PAL.night1);
  g.fill();
  setFill(g, tint, alpha);
  g.fill();
  g.globalAlpha = 1;
}

/** Teardrop path: round end at (x, y), point `h` above — a falling drop, a spark, a small flame. */
function dropPath(g: Art, x: number, y: number, h: number): void {
  const w = h * 0.34;
  g.beginPath();
  g.moveTo(x, y - h);
  g.bezierCurveTo(x + w * 0.3, y - h * 0.55, x + w, y - h * 0.4, x + w, y - h * 0.08);
  g.bezierCurveTo(x + w, y + h * 0.3, x - w, y + h * 0.3, x - w, y - h * 0.08);
  g.bezierCurveTo(x - w, y - h * 0.4, x - w * 0.3, y - h * 0.55, x, y - h);
  g.closePath();
}

/** A row of `n` scallops along `y` from x0 to x1: `depth` < 0 bulges up (cloud), > 0 hangs down (drapery). */
function scallopPath(g: Art, x0: number, x1: number, y: number, n: number, depth: number): void {
  const step = (x1 - x0) / n;
  g.beginPath();
  g.moveTo(x0, y);
  for (let i = 0; i < n; i++) g.quadraticCurveTo(x0 + (i + 0.5) * step, y + depth * 2, x0 + (i + 1) * step, y);
}

/** Wavy water line across [-half, half] at height `y`. */
function wavePath(g: Art, half: number, y: number, amp: number, phase: number): void {
  g.beginPath();
  for (let i = 0; i <= 44; i++) {
    const x = -half + (i / 44) * half * 2;
    const yy = y + Math.sin(i * 0.72 + phase) * amp;
    if (i) g.lineTo(x, yy);
    else g.moveTo(x, yy);
  }
}

/** Feathered wing spreading right from the origin (same construction as the angel's wings of The Lovers). */
function wing(g: Art, span: number, rise: number, n: number, len: number, lw = 0.6): void {
  const bone = (t: number): Pt => [span * t, -rise * (3.4 * t * (1 - t) + 0.6 * t * t)];
  const feather = (t: number, l: number, glaze: number): void => {
    const [bx, by] = bone(t);
    const a = rad(100 - 78 * t ** 0.85);
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    const w = l * 0.17;
    const mx = bx + dx * l * 0.5;
    const my = by + dy * l * 0.5;
    g.beginPath();
    g.moveTo(bx, by);
    g.quadraticCurveTo(mx - dy * w, my + dx * w, bx + dx * l, by + dy * l);
    g.quadraticCurveTo(mx + dy * w * 1.6, my - dx * w * 1.6, bx, by);
    setFill(g, PAL.night1);
    g.fill();
    setFill(g, PAL.gold, glaze);
    g.fill();
    g.globalAlpha = 1;
    g.stroke();
  };

  setStroke(g, goldGradient(g, -rise * 1.2, len * 0.7), lw);
  for (let i = n - 1; i >= 0; i--) {
    const t = (i + 0.5) / n;
    feather(t, len * (0.42 + 0.58 * t ** 0.8), 0.1);
  }
  for (let i = n - 2; i >= 0; i--) {
    const t = (i + 0.5) / n;
    feather(t, len * (0.2 + 0.22 * t), 0.32);
  }
  g.lineWidth = lw * 1.6;
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(span * 0.5, -rise * 1.7, span, -rise * 0.6);
  g.stroke();
}

/** Battlemented tower standing on `base`: night body so it masks the sky behind it. */
function watchTower(g: Art, cx: number, top: number, base: number, hw: number): void {
  g.beginPath();
  g.moveTo(cx - hw, base);
  g.lineTo(cx - hw * 0.84, top + 3.4);
  g.lineTo(cx - hw * 1.2, top + 3.4);
  g.lineTo(cx - hw * 1.2, top);
  const step = (hw * 2.4) / 5;
  for (let i = 0; i < 5; i++) {
    const y = i % 2 === 0 ? top - 2 : top;
    g.lineTo(cx - hw * 1.2 + i * step, y);
    g.lineTo(cx - hw * 1.2 + (i + 1) * step, y);
  }
  g.lineTo(cx + hw * 1.2, top + 3.4);
  g.lineTo(cx + hw * 0.84, top + 3.4);
  g.lineTo(cx + hw, base);
  g.closePath();
  body(g, fade(g, PAL.gold, top, base, 0.2, 0.04));
  setStroke(g, goldGradient(g, top, base), 0.7);
  g.stroke();
  setStroke(g, PAL.gold, 0.4, 0.8);
  g.beginPath();
  g.moveTo(cx - hw * 1.2, top + 3.4);
  g.lineTo(cx + hw * 1.2, top + 3.4);
  g.moveTo(cx, top + 8);
  g.lineTo(cx, top + 12.5);
  g.stroke();
  g.globalAlpha = 1;
}

// ───────────────────────────── XVII · The Star ─────────────────────────────

const theStar: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -48, -70, 96, 96, 80);

  // The great star: eight points over a ring of fine rays.
  const sy = -30;
  glow(g, 0, sy, 40, PAL.goldHi, 0.32);
  setStroke(g, goldGradient(g, sy - 30, sy + 30), 0.45);
  rays(g, 0, sy, 17, 31, 32, Math.PI / 32, 0.35);
  setFill(g, goldGradient(g, sy - 24, sy + 24));
  starPath(g, 0, sy, 24, 7, 8);
  g.fill();
  setFill(g, PAL.night1);
  starPath(g, 0, sy, 13, 4.2, 8, -Math.PI / 2 + Math.PI / 8);
  g.fill();
  setStroke(g, PAL.goldHi, 0.4);
  circle(g, 0, sy, 5.2);
  g.stroke();
  sparkle(g, 0, sy, 4.2, PAL.white);

  // Seven lesser stars in a crown around it.
  const lesser: Array<[number, number, number]> = [
    [0, -66, 3.4], [-27, -58, 3], [27, -58, 3], [-40, -34, 3.4], [40, -34, 3.4], [-33, -8, 3], [33, -8, 3],
  ];
  for (const [x, y, r] of lesser) {
    glow(g, x, y, r * 2.4, PAL.goldHi, 0.28);
    setFill(g, PAL.goldHi);
    starPath(g, x, y, r, r * 0.34, 8);
    g.fill();
  }

  // Two vessels pouring: one onto water, one onto land (mirrored for the engraving's symmetry).
  mirrorX(g, 0, () => {
    g.save();
    g.translate(-27, 20);
    g.rotate(-0.95);
    setStroke(g, goldGradient(g, -9, 9), 0.8);
    g.beginPath();
    g.moveTo(-3, -9);
    g.lineTo(3, -9);
    g.bezierCurveTo(3.4, -5, 7.5, -2, 7.5, 3);
    g.bezierCurveTo(7.5, 8.5, 3.5, 10, 0, 10);
    g.bezierCurveTo(-3.5, 10, -7.5, 8.5, -7.5, 3);
    g.bezierCurveTo(-7.5, -2, -3.4, -5, -3, -9);
    g.closePath();
    g.stroke();
    setStroke(g, PAL.gold, 0.45);
    g.beginPath();
    g.moveTo(-6.6, 0.5);
    g.lineTo(6.6, 0.5);
    g.moveTo(-4.2, -9);
    g.lineTo(4.2, -9);
    g.stroke();
    g.restore();

    // The stream
    setStroke(g, accent, 0.55, 0.95);
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.moveTo(-19.5 + i * 0.9, 15.5 + i * 0.8);
      g.bezierCurveTo(-13 + i, 22, -11 + i * 1.6, 38, -12 + i * 2.6, 52);
      g.stroke();
    }
    g.globalAlpha = 1;
  });

  // The pool: ripples widening toward the viewer.
  for (let i = 0; i < 5; i++) {
    setStroke(g, accent, 0.5, 0.9 - i * 0.14);
    g.beginPath();
    g.ellipse(0, 56 + i * 2.6, 9 + i * 8.5, 1.6 + i * 1.5, 0, 0, Math.PI * 2);
    g.stroke();
  }
  g.globalAlpha = 1;
  sparkle(g, 0, 55.5, 1.8, PAL.white, 0.9);
};

// ───────────────────────────── XVIII · The Moon ─────────────────────────────

// A hound sitting on y = 0, facing +x, muzzle lifted to bay at the moon (about 19 × 27 units).
const HOUND_BODY =
  'M -6 0 C -10 -1.2 -10 -8 -6.6 -11 C -4 -13.6 -1.6 -15.6 0.2 -19.2 L -0.6 -23.4 L 2.4 -21.2 L 6.6 -27.4 ' +
  'L 7.9 -26 L 5.4 -22 L 4.9 -19.4 C 5.8 -15 6 -11 5.4 -7 L 5.6 -1.6 L 7.6 0 L 2.8 0 L 3 -6.4 ' +
  'C 1.2 -5.4 -0.2 -3 0.4 0 Z';
const HOUND_TAIL = 'M -8.6 -2.4 C -12 -1.4 -13.4 -4.6 -11.6 -7';
const HOUND_LINES = 'M -6.4 -10.6 C -3.4 -9 -1.4 -5.4 -1.6 -1 M 3 -6.4 C 2.6 -10 3.2 -13 4.4 -15.4';

/** Dog (gold foil) or wolf (night with a gold outline): the tamed and the wild halves of instinct. */
function hound(g: Art, light: boolean): void {
  const shape = new Path2D(HOUND_BODY);
  const gold = goldGradient(g, -27, 0);
  setStroke(g, gold, 0.9);
  g.stroke(new Path2D(HOUND_TAIL));
  if (light) {
    setFill(g, PAL.night1);
    g.fill(shape);
    setFill(g, gold, 0.95);
    g.fill(shape);
    setStroke(g, PAL.goldHi, 0.45);
    g.stroke(shape);
    setStroke(g, PAL.night1, 0.45, 0.8);
  } else {
    setFill(g, PAL.night0);
    g.fill(shape);
    setStroke(g, gold, 0.85);
    g.stroke(shape);
    setStroke(g, PAL.gold, 0.4, 0.85);
  }
  g.stroke(new Path2D(HOUND_LINES));
  g.globalAlpha = 1;
}

/** The crayfish climbing out of the pool, seen from above with its head toward -y. */
function crayfish(g: Art, color: string | CanvasGradient): void {
  setStroke(g, color, 0.5);
  mirrorX(g, 0, () => {
    g.beginPath();
    for (const [y, dx, dy] of [[-0.6, 4, 1.4], [0.8, 4.4, 2.6], [2.2, 4, 3.8]] as const) {
      g.moveTo(1.4, y);
      g.lineTo(1.4 + dx, y + dy);
    }
    // Arm, pincer and feeler.
    g.moveTo(1.2, -2.6);
    g.quadraticCurveTo(4.6, -3, 4.8, -6.4);
    g.moveTo(0.6, -4.2);
    g.quadraticCurveTo(1.6, -8, 0.8, -10.6);
    g.stroke();
    g.beginPath();
    g.moveTo(4.8, -6);
    g.bezierCurveTo(7.4, -7.6, 6.4, -11, 4.4, -11.6);
    g.lineTo(5, -9);
    g.lineTo(3.6, -11.2);
    g.bezierCurveTo(2.6, -9.4, 3.4, -7, 4.8, -6);
    g.closePath();
    g.fillStyle = color;
    g.fill();
  });
  g.beginPath();
  g.moveTo(0, -5);
  g.bezierCurveTo(2.6, -4.4, 2.6, 0.6, 1.9, 2.4);
  g.lineTo(-1.9, 2.4);
  g.bezierCurveTo(-2.6, 0.6, -2.6, -4.4, 0, -5);
  g.closePath();
  body(g, color, 0.95);
  // Tail segments, then the fan.
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.ellipse(0, 3.5 + i * 1.9, 1.8 - i * 0.22, 1.05, 0, 0, TAU);
    body(g, color, 0.8);
    setStroke(g, color, 0.35);
    g.stroke();
  }
  polyPath(g, [[0, 8.4], [2.6, 10.6], [0.9, 10.2], [0, 11.2], [-0.9, 10.2], [-2.6, 10.6]], true);
  body(g, color, 0.9);
}

const theMoon: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 92, 70);

  // The moon: a crescent held within the full disc, crowned with long and short rays.
  const my = -41;
  glow(g, 0, my, 42, PAL.silver, 0.3);
  setStroke(g, goldGradient(g, my - 30, my + 30), 0.4);
  rays(g, 0, my, 19, 30, 32, Math.PI / 32 + Math.PI / 16, 0.5);
  setFill(g, goldGradient(g, my - 27, my + 27));
  starPath(g, 0, my, 27, 15.4, 16);
  g.fill();
  circle(g, 0, my, 14.6);
  body(g, PAL.silver, 0.14);
  setStroke(g, PAL.goldHi, 0.5);
  g.stroke();
  glow(g, -3, my, 15, PAL.white, 0.3);
  setFill(g, PAL.white, 0.96);
  crescentPath(g, 0, my, 12.2, 0.27, 0);
  g.fill();
  g.globalAlpha = 1;
  setStroke(g, PAL.silver, 0.35, 0.6);
  circle(g, 0, my, 12.2);
  g.stroke();
  g.globalAlpha = 1;

  // Fifteen drops of dew drawn up toward it.
  for (let i = 0; i < 15; i++) {
    const a = rad(22 + (i * 136) / 14);
    const r = i % 2 ? 39 : 33.5;
    const x = Math.cos(a) * r;
    const y = my + Math.sin(a) * r * 0.86;
    glow(g, x, y, 3.2, PAL.goldHi, 0.28);
    setFill(g, PAL.goldHi);
    dropPath(g, x, y + 1, i % 2 ? 3.2 : 3.8);
    g.fill();
  }

  // The far hills and the two towers that mark the threshold.
  const hz = 26;
  const ground = 47;
  const hills = (): void => {
    g.moveTo(-46, hz + 1);
    g.bezierCurveTo(-30, hz - 6, -14, hz + 2, 0, hz);
    g.bezierCurveTo(14, hz + 2, 30, hz - 6, 46, hz + 1);
  };
  g.beginPath();
  hills();
  g.lineTo(46, ground);
  g.lineTo(-46, ground);
  g.closePath();
  setFill(g, fade(g, PAL.gold, hz - 4, ground - 4, 0.13, 0));
  g.fill();
  setStroke(g, PAL.gold, 0.5, 0.9);
  g.beginPath();
  hills();
  g.stroke();
  g.globalAlpha = 1;
  watchTower(g, -35, 0, hz - 2, 4.4);
  watchTower(g, 35, 0, hz - 2, 4.4);

  // The winding path from the pool into the distance.
  const road = new Path2D(
    `M -5.5 ${ground + 3} C -15 ${ground - 5} 7 ${ground - 8} -1.6 ${ground - 14} C -5 ${ground - 16.5} 0.5 ${ground - 18.5} -0.4 ${hz} ` +
      `L 0.4 ${hz} C 3 ${ground - 18.5} 0 ${ground - 16.5} 3.2 ${ground - 14} C 15 ${ground - 8} -3 ${ground - 5} 5.5 ${ground + 3} Z`,
  );
  setFill(g, PAL.night1);
  g.fill(road);
  setFill(g, fade(g, PAL.goldHi, hz, ground + 3, 0.05, 0.3));
  g.fill(road);
  setStroke(g, goldGradient(g, hz, ground + 3), 0.6);
  g.stroke(road);

  // Dog and wolf baying on either side of it.
  for (const light of [true, false]) {
    g.save();
    g.translate(light ? -23.5 : 23.5, ground);
    g.scale(light ? 1.02 : -1.02, 1.02);
    hound(g, light);
    g.restore();
  }
  setStroke(g, PAL.gold, 0.45, 0.8);
  g.beginPath();
  g.moveTo(-46, ground + 0.5);
  g.lineTo(-9, ground + 0.5);
  g.moveTo(9, ground + 0.5);
  g.lineTo(46, ground + 0.5);
  g.stroke();
  g.globalAlpha = 1;

  // The pool of the deep, and the crayfish that crawls out of it.
  const py = 59.5;
  for (let i = 0; i < 4; i++) {
    setStroke(g, accent, 0.5, 0.95 - i * 0.17);
    g.beginPath();
    g.ellipse(0, py + i * 1.2, 11 + i * 8.5, 3.4 + i * 1.8, 0, 0, TAU);
    g.stroke();
  }
  g.globalAlpha = 1;
  glow(g, 0, py - 2, 12, accent, 0.3);
  g.save();
  g.translate(0, py - 1);
  g.scale(0.95, 0.95);
  crayfish(g, goldGradient(g, -12, 11));
  g.restore();
};

// ───────────────────────────── XIX · The Sun ─────────────────────────────

/** A sunflower head turned to the viewer. */
function sunflower(g: Art, x: number, y: number, r: number, accent: string): void {
  glow(g, x, y, r * 1.8, PAL.goldHi, 0.2);
  for (const [turn, tone, k] of [[Math.PI / 12, PAL.gold, 1], [0, PAL.goldHi, 0.86]] as const) {
    setFill(g, PAL.night1);
    starPath(g, x, y, r * k, r * 0.5, 12, turn);
    g.fill();
    setFill(g, tone, k === 1 ? 0.55 : 0.95);
    g.fill();
    g.globalAlpha = 1;
  }
  circle(g, x, y, r * 0.46);
  body(g, accent, 0.35);
  setStroke(g, PAL.goldLo, 0.45);
  g.stroke();
  setFill(g, PAL.goldHi);
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6;
    circle(g, x + Math.cos(a) * r * 0.24, y + Math.sin(a) * r * 0.24, r * 0.06);
    g.fill();
  }
  circle(g, x, y, r * 0.06);
  g.fill();
}

const theSun: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 84, 50);

  // The great sun: straight rays for its light, wavy rays for its warmth.
  const sy = -37;
  const R = 12.6;
  glow(g, 0, sy, 46, PAL.goldHi, 0.4);
  glow(g, 0, sy, 30, accent, 0.16);
  const gold = goldGradient(g, sy - 30, sy + 30);
  radial(g, 0, sy, 11, () => {
    g.beginPath();
    g.moveTo(R + 1.6, -2.3);
    g.bezierCurveTo(R + 7, -5.4, R + 9, 3.6, R + 15.4, 0.4);
    g.bezierCurveTo(R + 9.6, 6.2, R + 6.4, -1, R + 1.6, 2.3);
    g.closePath();
    body(g, accent, 0.5);
    setStroke(g, gold, 0.6);
    g.stroke();
  }, -Math.PI / 2 + Math.PI / 11);
  radial(g, 0, sy, 11, () => {
    polyPath(g, [[R + 1.4, -2.5], [R + 18.4, 0], [R + 1.4, 2.5]], true);
    body(g, gold);
    setStroke(g, PAL.night1, 0.35, 0.7);
    g.beginPath();
    g.moveTo(R + 2, 0);
    g.lineTo(R + 14, 0);
    g.stroke();
    g.globalAlpha = 1;
  }, -Math.PI / 2);
  circle(g, 0, sy, R + 2.4);
  body(g, PAL.gold, 0.2);
  setStroke(g, PAL.goldHi, 0.5);
  g.stroke();
  setFill(g, goldGradient(g, sy - R, sy + R));
  circle(g, 0, sy, R - 0.6);
  g.fill();
  setStroke(g, PAL.night1, 0.4, 0.55);
  circle(g, 0, sy, R - 4.4);
  g.stroke();
  g.globalAlpha = 1;
  sparkle(g, 0, sy, 4.6, PAL.white);

  // Four sunflowers looking over the garden wall.
  const wall = 20;
  const flowers: Array<[number, number, number]> = [[-31.5, 6.5, 6.6], [-10.5, 3, 7], [10.5, 3, 7], [31.5, 6.5, 6.6]];
  for (const [x, y] of flowers) {
    setStroke(g, PAL.gold, 0.7);
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x, wall);
    g.stroke();
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(x, wall - 3.4);
      g.quadraticCurveTo(x + s * 4.6, wall - 8.4, x + s * 6.4, wall - 4);
      g.quadraticCurveTo(x + s * 3.4, wall - 2.6, x, wall - 3.4);
      body(g, PAL.gold, 0.25);
      setStroke(g, PAL.gold, 0.45);
      g.stroke();
    }
  }
  for (const [x, y, r] of flowers) sunflower(g, x, y, r, accent);

  const stone = goldGradient(g, wall, wall + 17);
  g.beginPath();
  g.rect(-44, wall + 3, 88, 14);
  body(g, fade(g, PAL.gold, wall, wall + 17, 0.16, 0.03));
  setStroke(g, stone, 0.8);
  g.stroke();
  g.beginPath();
  g.rect(-46, wall, 92, 3);
  body(g, PAL.gold, 0.35);
  g.stroke();
  setStroke(g, PAL.gold, 0.35, 0.75);
  g.beginPath();
  for (let row = 0; row < 3; row++) {
    const y = wall + 3 + row * (14 / 3);
    if (row) {
      g.moveTo(-44, y);
      g.lineTo(44, y);
    }
    for (let x = -44 + (row % 2 ? 5.5 : 11); x < 44; x += 11) {
      g.moveTo(x, y);
      g.lineTo(x, y + 14 / 3);
    }
  }
  g.stroke();
  g.globalAlpha = 1;

  // The red banner of life, unfurled.
  const staff = -33;
  const flag = new Path2D(
    `M ${staff} 44 C -20 38 -10 50 5 44.5 C 16 40.5 26 42 37 46 L 30.5 52.5 L 37.5 60 ` +
      `C 26 56 16 55 5 59 C -10 64.5 -20 53 ${staff} 58.5 Z`,
  );
  glow(g, 2, 51, 30, accent, 0.16);
  setFill(g, PAL.night1);
  g.fill(flag);
  const cloth = g.createLinearGradient(staff, 0, 38, 0);
  cloth.addColorStop(0, withAlpha(accent, 0.6));
  cloth.addColorStop(0.3, withAlpha(accent, 0.3));
  cloth.addColorStop(0.55, withAlpha(accent, 0.62));
  cloth.addColorStop(0.8, withAlpha(accent, 0.3));
  cloth.addColorStop(1, withAlpha(accent, 0.55));
  setFill(g, cloth);
  g.fill(flag);
  setStroke(g, accent, 0.8);
  g.stroke(flag);
  setStroke(g, PAL.goldHi, 0.4, 0.75);
  g.stroke(new Path2D(`M ${staff + 2} 46.6 C -20 41 -10 52.6 5 47.2 C 16 43.4 25 44.6 32.6 47.2`));
  g.stroke(new Path2D(`M ${staff + 2} 56 C -20 50.6 -10 61.6 5 56.4 C 16 52.6 25 53.4 32.6 56.4`));
  g.globalAlpha = 1;
  setStroke(g, goldGradient(g, 40, 68), 1.4);
  g.beginPath();
  g.moveTo(staff, 42);
  g.lineTo(staff, 68);
  g.stroke();
  setFill(g, PAL.goldHi);
  starPath(g, staff, 40.4, 2.6, 1, 4);
  g.fill();
};

// ───────────────────────────── XX · Judgement ─────────────────────────────

/** An open coffer floating on the water, `w` wide, its lid thrown back; a light rises out of it. */
function coffer(g: Art, x: number, y: number, w: number, accent: string): void {
  const h = w * 0.36;
  const d = w * 0.2;
  const line = goldGradient(g, y - h * 2, y + h);
  // Lid, standing open behind.
  polyPath(g, [[x - w / 2 + d, y - d], [x - w / 2 + d * 0.4, y - d - h * 1.25], [x + w / 2 - d * 1.6, y - d - h * 1.25], [x + w / 2 - d, y - d]], true);
  body(g, PAL.gold, 0.12);
  setStroke(g, line, 0.6);
  g.stroke();
  // Dark interior.
  polyPath(g, [[x - w / 2, y], [x - w / 2 + d, y - d], [x + w / 2 - d, y - d], [x + w / 2, y]], true);
  setFill(g, PAL.ink);
  g.fill();
  g.stroke();
  // The rising light.
  const ly = y - h * 1.9;
  glow(g, x, y - d * 0.5, w * 0.5, accent, 0.5);
  glow(g, x, ly, w * 0.62, accent, 0.4);
  const beam = g.createLinearGradient(0, y, 0, ly);
  beam.addColorStop(0, withAlpha(PAL.goldHi, 0.7));
  beam.addColorStop(1, withAlpha(PAL.goldHi, 0));
  setStroke(g, beam, 0.4);
  g.beginPath();
  for (const k of [-1, 0, 1]) {
    g.moveTo(x + k * w * 0.16, y - d * 0.5);
    g.lineTo(x + k * w * 0.3, ly + 1);
  }
  g.stroke();
  setFill(g, PAL.white);
  dropPath(g, x, ly + w * 0.1, w * 0.3);
  g.fill();
  sparkle(g, x, ly - w * 0.34, w * 0.1, PAL.white, 0.9);
  // Front board.
  g.beginPath();
  g.rect(x - w / 2, y, w, h);
  body(g, fade(g, PAL.gold, y, y + h, 0.4, 0.12));
  setStroke(g, line, 0.8);
  g.stroke();
  setStroke(g, PAL.gold, 0.35, 0.8);
  g.beginPath();
  g.moveTo(x - w / 2 + 1, y + h * 0.5);
  g.lineTo(x + w / 2 - 1, y + h * 0.5);
  g.stroke();
  g.globalAlpha = 1;
}

const judgement: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 96, 60);

  // The herald's wings above the cloud.
  const cy = -47;
  glow(g, 0, cy - 6, 34, PAL.goldHi, 0.3);
  mirrorX(g, 0, () => {
    g.save();
    g.translate(6, cy - 6);
    wing(g, 30, 13, 9, 17);
    g.restore();
  });

  // The cross banner flying from the trumpet.
  const fx = 1.4;
  const fy = -36;
  const fs = 19;
  const flag = new Path2D(
    `M ${fx} ${fy} L ${fx + fs} ${fy} C ${fx + fs + 1} ${fy + 6} ${fx + fs - 1} ${fy + 12} ${fx + fs} ${fy + fs} ` +
      `C ${fx + 13} ${fy + fs - 1.6} ${fx + 6} ${fy + fs + 1.6} ${fx} ${fy + fs} Z`,
  );
  setFill(g, PAL.night1);
  g.fill(flag);
  setFill(g, PAL.ivory, 0.9);
  g.fill(flag);
  g.globalAlpha = 1;
  g.save();
  g.clip(flag);
  setFill(g, accent);
  g.fillRect(fx, fy + fs / 2 - 2.3, fs + 2, 4.6);
  g.fillRect(fx + fs / 2 - 2.3, fy, 4.6, fs + 2);
  g.restore();
  setStroke(g, PAL.goldHi, 0.5);
  g.stroke(flag);

  // The trumpet sounding downward.
  const bell = -8;
  const brass = goldGradient(g, cy, bell);
  g.beginPath();
  g.moveTo(-1.1, cy + 1);
  g.lineTo(-1.5, bell - 16);
  g.bezierCurveTo(-2, bell - 8, -4.4, bell - 3, -9.4, bell);
  g.lineTo(9.4, bell);
  g.bezierCurveTo(4.4, bell - 3, 2, bell - 8, 1.5, bell - 16);
  g.lineTo(1.1, cy + 1);
  g.closePath();
  body(g, brass, 0.92);
  setStroke(g, PAL.goldHi, 0.4);
  g.stroke();
  g.beginPath();
  g.ellipse(0, bell, 9.4, 2, 0, 0, TAU);
  body(g, PAL.gold, 0.3);
  setStroke(g, PAL.goldHi, 0.6);
  g.stroke();
  setStroke(g, PAL.night1, 0.5, 0.8);
  g.beginPath();
  for (const y of [fy - 1.2, fy + fs + 1.2]) {
    g.moveTo(-1.5, y);
    g.lineTo(1.5, y);
  }
  g.stroke();
  g.globalAlpha = 1;
  // Its call.
  const call = g.createLinearGradient(0, bell + 3, 0, bell + 22);
  call.addColorStop(0, withAlpha(PAL.goldHi, 0.85));
  call.addColorStop(1, withAlpha(PAL.goldHi, 0));
  setStroke(g, call, 0.4);
  g.beginPath();
  for (let k = -4; k <= 4; k++) {
    const len = k % 2 ? 13 : 20;
    g.moveTo(k * 2, bell + 4);
    g.lineTo(k * 2 + k * len * 0.19, bell + 4 + len);
  }
  g.stroke();

  // The cloud the herald leans from.
  const cloud = new Path2D();
  cloud.moveTo(-27, cy + 3);
  for (let i = 0; i < 6; i++) cloud.quadraticCurveTo(-27 + (i + 0.5) * 9, cy + 9.4, -27 + (i + 1) * 9, cy + 3);
  cloud.quadraticCurveTo(31, cy - 3, 22, cy - 4);
  for (let i = 0; i < 4; i++) cloud.quadraticCurveTo(22 - (i + 0.5) * 11, cy - 12.5, 22 - (i + 1) * 11, cy - 4);
  cloud.quadraticCurveTo(-31, cy - 3, -27, cy + 3);
  cloud.closePath();
  setFill(g, PAL.night1);
  g.fill(cloud);
  setFill(g, fade(g, PAL.silver, cy - 10, cy + 7, 0.26, 0.04));
  g.fill(cloud);
  setStroke(g, PAL.silver, 0.6, 0.95);
  g.stroke(cloud);
  setStroke(g, PAL.silver, 0.4, 0.6);
  scallopPath(g, -15, 15, cy + 0.6, 3, 1.5);
  g.stroke();
  g.globalAlpha = 1;

  // Far mountains of ice.
  const hz = 31;
  const ice: Pt[] = [
    [-46, hz], [-39, hz - 9], [-34.5, hz - 5], [-26, hz - 15.5], [-19, hz - 6.5], [-12.5, hz - 11], [-5, hz - 4.5],
    [5, hz - 4.5], [12.5, hz - 11], [19, hz - 6.5], [26, hz - 15.5], [34.5, hz - 5], [39, hz - 9], [46, hz],
  ];
  polyPath(g, ice, true);
  body(g, fade(g, PAL.silver, hz - 16, hz, 0.22, 0));
  polyPath(g, ice);
  setStroke(g, PAL.silver, 0.6, 0.9);
  g.stroke();
  setStroke(g, PAL.silver, 0.35, 0.6);
  g.beginPath();
  for (const s of [-1, 1]) {
    g.moveTo(s * 26, hz - 15.5);
    g.lineTo(s * 27, hz - 9);
    g.lineTo(s * 25.4, hz - 4.6);
    g.moveTo(s * 12.5, hz - 11);
    g.lineTo(s * 13.2, hz - 5.4);
  }
  g.stroke();
  setStroke(g, PAL.gold, 0.45, 0.85);
  g.beginPath();
  g.moveTo(-46, hz);
  g.lineTo(46, hz);
  g.stroke();

  // The waters, and the coffers opening upon them.
  for (let j = 0; j < 6; j++) {
    setStroke(g, PAL.silver, 0.45, 0.6 - j * 0.07);
    wavePath(g, 45 - j * 1.5, hz + 5 + j * 5.6, 0.7 + j * 0.1, j * 1.9);
    g.stroke();
  }
  g.globalAlpha = 1;
  coffer(g, -29, 45, 14, accent);
  coffer(g, 29, 45, 14, accent);
  coffer(g, 0, 55.5, 19, accent);
};

// ───────────────────────────── XXI · The World ─────────────────────────────

/** Laurel leaf from (x, y) along `angle`. */
function laurel(g: Art, x: number, y: number, len: number, angle: number, line: string | CanvasGradient): void {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.45, -len * 0.4, len, 0);
  g.quadraticCurveTo(len * 0.45, len * 0.4, 0, 0);
  body(g, PAL.gold, 0.34);
  setStroke(g, line, 0.5);
  g.stroke();
  g.restore();
}

/** Ribbon tie of the wreath: a small lemniscate with two tails falling outward along `dir` (±1 on y). */
function ribbonTie(g: Art, y: number, dir: number, accent: string): void {
  glow(g, 0, y, 9, accent, 0.3);
  setStroke(g, accent, 0.9);
  mirrorX(g, 0, () => {
    g.beginPath();
    g.moveTo(1.2, y + dir * 1.2);
    g.quadraticCurveTo(4.6, y + dir * 4.6, 5, y + dir * 8.4);
    g.moveTo(5, y + dir * 8.4);
    g.lineTo(3.4, y + dir * 7.2);
    g.stroke();
  });
  g.beginPath();
  for (let i = 0; i <= 64; i++) {
    const t = (i / 64) * TAU;
    const d = 1 + Math.sin(t) ** 2;
    const px = (8.6 * Math.cos(t)) / d;
    const py = y + (9.5 * Math.sin(t) * Math.cos(t)) / d;
    if (i) g.lineTo(px, py);
    else g.moveTo(px, py);
  }
  g.closePath();
  body(g, accent, 0.35);
  setStroke(g, accent, 1.1);
  g.stroke();
  setFill(g, PAL.goldHi);
  circle(g, 0, y, 1.3);
  g.fill();
}

/** Corner medallion holding one of the four fixed signs, drawn by `sign` in local units. */
function medallion(g: Art, x: number, y: number, sign: () => void): void {
  g.save();
  g.translate(x, y);
  glow(g, 0, 0, 13, PAL.goldHi, 0.16);
  circle(g, 0, 0, 8.6);
  body(g, PAL.gold, 0.08);
  setStroke(g, goldGradient(g, -8.6, 8.6), 0.9);
  g.stroke();
  setStroke(g, PAL.gold, 0.35, 0.8);
  circle(g, 0, 0, 7.2);
  g.stroke();
  g.globalAlpha = 1;
  setFill(g, PAL.night1);
  setStroke(g, PAL.goldHi, 0.6);
  sign();
  g.restore();
}

const theWorld: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 138, 70);

  const rx = 25.5;
  const ry = 38;
  glow(g, 0, 0, 40, PAL.goldHi, 0.2);
  glow(g, 0, 0, 22, accent, 0.14);

  // The laurel wreath: an oval of leaves rising from the lower tie to the upper one.
  const leafLine = goldGradient(g, -ry - 4, ry + 4);
  setStroke(g, PAL.gold, 0.5, 0.9);
  g.beginPath();
  g.ellipse(0, 0, rx, ry, 0, 0, TAU);
  g.stroke();
  g.globalAlpha = 1;
  mirrorX(g, 0, () => {
    const n = 15;
    for (let i = 0; i < n; i++) {
      const th = rad(80 - (i * 160) / (n - 1));
      const x = rx * Math.cos(th);
      const y = ry * Math.sin(th);
      const up = Math.atan2(-ry * Math.cos(th), rx * Math.sin(th));
      laurel(g, x, y, 8, up + rad(34), leafLine);
      laurel(g, x, y, 8, up - rad(34), leafLine);
      setFill(g, PAL.goldHi);
      circle(g, x, y, 0.6);
      g.fill();
    }
  });
  ribbonTie(g, -ry, -1, accent);
  ribbonTie(g, ry, 1, accent);

  // The dance at the centre: a spiralling ribbon between two wands.
  const wand = goldGradient(g, -14, 14);
  mirrorX(g, 0, () => {
    polyPath(g, [[12.2, -13.5], [14.2, -13.5], [13.8, 0], [14.2, 13.5], [12.2, 13.5], [12.6, 0]], true);
    body(g, wand, 0.95);
    setStroke(g, PAL.goldHi, 0.35);
    g.stroke();
    setFill(g, PAL.goldHi);
    for (const y of [-14.6, 14.6]) {
      circle(g, 13.2, y, 1.6);
      g.fill();
    }
    setStroke(g, PAL.night1, 0.4, 0.8);
    g.beginPath();
    for (const y of [-9, 9]) {
      g.moveTo(12.3, y);
      g.lineTo(14.1, y);
    }
    g.stroke();
    g.globalAlpha = 1;
  });
  const turns = 2.5;
  const helix = (t: number): Pt => [7.6 * Math.sin(t * TAU * turns), -23 + 46 * t];
  for (const front of [false, true]) {
    g.save();
    g.lineCap = 'butt';
    setStroke(g, accent, front ? 2.6 : 1.3, front ? 1 : 0.45);
    const steps = 160;
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 1.25) / steps;
      if (Math.cos((t0 + 0.5 / steps) * TAU * turns) > 0 !== front) continue;
      // The band narrows where it turns edge-on.
      if (front) g.lineWidth = 0.6 + 2.2 * Math.abs(Math.cos(t0 * TAU * turns)) ** 0.6;
      g.beginPath();
      g.moveTo(...helix(t0));
      g.lineTo(...helix(Math.min(1, t1)));
      g.stroke();
    }
    g.restore();
  }
  sparkle(g, 0, -29.5, 2.4, PAL.white);
  sparkle(g, 0, 29.5, 1.6, PAL.white, 0.85);

  // The four fixed signs in the corners: angel, eagle, bull, lion.
  medallion(g, -36.5, -58, () => {
    circle(g, 0, -0.6, 2.5);
    g.fill();
    g.stroke();
    g.beginPath();
    g.ellipse(0, -4.6, 2.7, 0.85, 0, 0, TAU);
    g.moveTo(-3.6, 5.2);
    g.quadraticCurveTo(0, 0.6, 3.6, 5.2);
    for (const s of [-1, 1]) {
      g.moveTo(s * 2.6, 2.4);
      g.quadraticCurveTo(s * 5.4, -0.6, s * 5.6, -3.6);
      g.moveTo(s * 3.2, 3.6);
      g.quadraticCurveTo(s * 5.4, 2.2, s * 6, -0.6);
    }
    g.stroke();
  });
  medallion(g, 36.5, -58, () => {
    const eagle = new Path2D(
      'M 3.8 5 C 5 1.2 4.6 -3.4 1.2 -4.8 C -1.6 -5.8 -3.8 -4 -4.4 -1.8 C -5.9 -1.3 -6.2 1 -5.2 2.6 ' +
        'C -4.8 1.1 -3.6 0.6 -2.2 0.8 C -1.5 2.2 -1.9 3.6 -2.6 5 Z',
    );
    setFill(g, PAL.gold, 0.6);
    g.fill(eagle);
    g.globalAlpha = 1;
    g.stroke(eagle);
    g.beginPath();
    g.moveTo(0.6, 1.4);
    g.quadraticCurveTo(1.6, 2.6, 1.2, 4.4);
    g.moveTo(2.6, 0.4);
    g.quadraticCurveTo(3.4, 2, 3, 3.8);
    g.lineWidth = 0.4;
    g.stroke();
    setFill(g, PAL.night0);
    circle(g, -0.8, -2.2, 0.7);
    g.fill();
  });
  medallion(g, -36.5, 58, () => {
    g.lineWidth = 0.9;
    g.beginPath();
    for (const s of [-1, 1]) {
      g.moveTo(s * 2.6, -1.6);
      g.bezierCurveTo(s * 5.8, -1, s * 6.6, -3.6, s * 4.8, -5.8);
    }
    g.stroke();
    g.lineWidth = 0.6;
    g.beginPath();
    g.moveTo(-3, -2);
    g.lineTo(3, -2);
    g.bezierCurveTo(3, 1, 2.4, 3.4, 1.6, 4.8);
    g.lineTo(-1.6, 4.8);
    g.bezierCurveTo(-2.4, 3.4, -3, 1, -3, -2);
    g.closePath();
    setFill(g, PAL.gold, 0.6);
    g.fill();
    g.globalAlpha = 1;
    g.stroke();
    setFill(g, PAL.night0);
    for (const s of [-1, 1]) {
      circle(g, s * 0.8, 3.5, 0.4);
      g.fill();
    }
  });
  medallion(g, 36.5, 58, () => {
    starPath(g, 0, 0, 5.4, 3.5, 12);
    g.fill();
    g.stroke();
    setFill(g, PAL.goldHi);
    circle(g, 0, 0, 2.1);
    g.fill();
  });
};

export const M17_21: Record<string, EmblemPainter> = {
  'major-17': theStar,
  'major-18': theMoon,
  'major-19': theSun,
  'major-20': judgement,
  'major-21': theWorld,
};
