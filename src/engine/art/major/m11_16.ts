/**
 * Major Arcana emblems XI–XVI: Justice, The Hanged Man, Death, Temperance, The Devil, The Tower.
 * Keys are card ids. Style follows the exemplar `major-17` (m17_21.ts) and the finished siblings: gold
 * engraving on night, one accent colour, a focal symbol above and a quieter motif below.
 */
import {
  PAL, circle, glow, goldGradient, mirrorX, rays, setFill, setStroke, sparkle, starDust, withAlpha,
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

/** A solid limb along `path`, with a night keyline so it separates from whatever it crosses. */
function limb(g: Art, path: Path2D, width: number, color: string | CanvasGradient): void {
  setStroke(g, PAL.night0, width + 1.5);
  g.stroke(path);
  setStroke(g, color, width);
  g.stroke(path);
}

/** Temple pillar with a flared capital and a stepped base, shaded across its width like a cylinder. */
function pillar(g: Art, cx: number, top: number, bottom: number, hw: number): void {
  const shaftTop = top + 8;
  const shaftBot = bottom - 6.5;
  const tw = hw * 0.86;
  const shade = g.createLinearGradient(cx - hw, 0, cx + hw, 0);
  shade.addColorStop(0, withAlpha(PAL.gold, 0.04));
  shade.addColorStop(0.42, withAlpha(PAL.gold, 0.24));
  shade.addColorStop(1, withAlpha(PAL.gold, 0.04));

  const parts = new Path2D();
  parts.rect(cx - hw * 1.7, top, hw * 3.4, 2.6);
  parts.moveTo(cx - hw * 1.55, top + 2.6);
  parts.bezierCurveTo(cx - hw * 1.5, top + 6, cx - tw, top + 5.5, cx - tw, shaftTop);
  parts.lineTo(cx + tw, shaftTop);
  parts.bezierCurveTo(cx + tw, top + 5.5, cx + hw * 1.5, top + 6, cx + hw * 1.55, top + 2.6);
  parts.closePath();
  parts.moveTo(cx - tw, shaftTop);
  parts.lineTo(cx + tw, shaftTop);
  parts.lineTo(cx + hw, shaftBot);
  parts.lineTo(cx - hw, shaftBot);
  parts.closePath();
  parts.rect(cx - hw * 1.35, shaftBot, hw * 2.7, 3);
  parts.rect(cx - hw * 1.7, shaftBot + 3, hw * 3.4, 3.5);

  setFill(g, PAL.night0);
  g.fill(parts);
  setFill(g, shade);
  g.fill(parts);
  setStroke(g, goldGradient(g, top, bottom), 0.8);
  g.stroke(parts);
  setStroke(g, PAL.gold, 0.35, 0.6);
  g.beginPath();
  for (const f of [-0.45, 0, 0.45]) {
    g.moveTo(cx + f * tw, shaftTop + 2);
    g.lineTo(cx + f * hw, shaftBot - 2);
  }
  g.stroke();
  g.globalAlpha = 1;
}

/** Teardrop flame path: base centre at (x, y), tip `h` above (negative `h` burns downward). */
function flamePath(g: Art, x: number, y: number, h: number): void {
  const w = Math.abs(h) * 0.36;
  g.beginPath();
  g.moveTo(x + w * 0.25, y - h);
  g.bezierCurveTo(x + w * 0.1, y - h * 0.62, x + w * 1.15, y - h * 0.5, x + w, y - h * 0.2);
  g.bezierCurveTo(x + w * 0.9, y + h * 0.06, x - w * 0.9, y + h * 0.06, x - w, y - h * 0.2);
  g.bezierCurveTo(x - w * 1.1, y - h * 0.5, x - w * 0.15, y - h * 0.55, x + w * 0.25, y - h);
  g.closePath();
}

/** A living flame: coloured tongue, bright heart, soft halo. */
function flame(g: Art, x: number, y: number, h: number, color: string): void {
  glow(g, x, y - h * 0.45, Math.abs(h) * 0.9, color, 0.3);
  setFill(g, color);
  flamePath(g, x, y, h);
  g.fill();
  setFill(g, PAL.goldHi);
  flamePath(g, x, y - h * 0.04, h * 0.62);
  g.fill();
  setFill(g, PAL.white, 0.9);
  flamePath(g, x, y - h * 0.06, h * 0.32);
  g.fill();
  g.globalAlpha = 1;
}

/** A row of `n` scallops along `y` from x0 to x1: `depth` < 0 bulges up (cloud), > 0 hangs down (drapery). */
function scallopPath(g: Art, x0: number, x1: number, y: number, n: number, depth: number): void {
  const step = (x1 - x0) / n;
  g.beginPath();
  g.moveTo(x0, y);
  for (let i = 0; i < n; i++) g.quadraticCurveTo(x0 + (i + 0.5) * step, y + depth * 2, x0 + (i + 1) * step, y);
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

/** Small pointed leaf growing from (x, y) in direction `angle`. */
function leaf(g: Art, x: number, y: number, len: number, angle: number, color: string): void {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.5, -len * 0.38, len, 0);
  g.quadraticCurveTo(len * 0.5, len * 0.38, 0, 0);
  body(g, color, 0.3);
  setStroke(g, color, 0.45);
  g.stroke();
  g.beginPath();
  g.moveTo(len * 0.15, 0);
  g.lineTo(len * 0.8, 0);
  g.lineWidth = 0.25;
  g.stroke();
  g.restore();
}

/** Battlemented tower standing on `base`: night body so it masks the sky behind it. */
function watchTower(g: Art, cx: number, top: number, base: number, hw: number): void {
  const line = goldGradient(g, top, base);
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
  setStroke(g, line, 0.7);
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

// ───────────────────────────── XI · Justice ─────────────────────────────

const justice: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 136, 60);

  // The veil hung between the pillars: what is weighed here is set apart from the world.
  const veil = new Path2D();
  veil.moveTo(-31, -40);
  veil.lineTo(31, -40);
  veil.lineTo(31, 14);
  for (let i = 0; i < 6; i++) veil.quadraticCurveTo(31 - (i + 0.5) * (62 / 6), 20, 31 - (i + 1) * (62 / 6), 14);
  veil.closePath();
  setFill(g, fade(g, accent, -40, 20, 0.15, 0.02));
  g.fill(veil);
  setStroke(g, accent, 0.5, 0.85);
  g.stroke(veil);
  setStroke(g, accent, 0.3, 0.45);
  g.beginPath();
  for (let i = 1; i < 6; i++) {
    const x = -31 + i * (62 / 6);
    g.moveTo(x, -40);
    g.lineTo(x, 14);
  }
  g.stroke();
  g.globalAlpha = 1;

  pillar(g, -38, -48, 52, 4.4);
  pillar(g, 38, -48, 52, 4.4);

  // The dais.
  setStroke(g, goldGradient(g, 46, 54), 0.7);
  for (const [hw, y] of [[20, 46], [26, 50]] as const) {
    g.beginPath();
    g.rect(-hw, y, hw * 2, 4);
    body(g, PAL.gold, 0.12);
    g.stroke();
  }
  setStroke(g, PAL.gold, 0.45, 0.8);
  g.beginPath();
  g.moveTo(-46, 58.5);
  g.lineTo(46, 58.5);
  g.stroke();
  g.globalAlpha = 1;
  sparkle(g, 0, 64, 1.6, PAL.white, 0.85);
  setFill(g, PAL.gold);
  for (const x of [-9, 9]) {
    polyPath(g, [[x, 62.6], [x + 1.4, 64], [x, 65.4], [x - 1.4, 64]], true);
    g.fill();
  }

  // The upright sword: the axis of the whole card.
  const tip = -52;
  const guard = 26;
  glow(g, 0, -14, 34, PAL.goldHi, 0.22);
  polyPath(g, [[0, tip], [2.5, tip + 7], [2.2, guard], [-2.2, guard], [-2.5, tip + 7]], true);
  body(g, goldGradient(g, tip, guard), 1);
  setStroke(g, PAL.goldHi, 0.4);
  g.stroke();
  setStroke(g, PAL.night1, 0.5, 0.8);
  g.beginPath();
  g.moveTo(0, tip + 8);
  g.lineTo(0, guard - 3);
  g.stroke();
  g.globalAlpha = 1;
  const hilt = goldGradient(g, guard, guard + 18);
  g.beginPath();
  g.moveTo(-11, guard - 0.6);
  g.quadraticCurveTo(0, guard + 1.4, 11, guard - 0.6);
  g.lineTo(11, guard + 2);
  g.quadraticCurveTo(0, guard + 3.8, -11, guard + 2);
  g.closePath();
  body(g, hilt, 0.75);
  setStroke(g, hilt, 0.7);
  g.stroke();
  setFill(g, PAL.gold);
  for (const x of [-11.6, 11.6]) {
    circle(g, x, guard + 0.7, 1.5);
    g.fill();
  }
  g.beginPath();
  g.rect(-1.3, guard + 3, 2.6, 10);
  body(g, hilt, 0.4);
  g.stroke();
  setStroke(g, PAL.gold, 0.35);
  g.beginPath();
  for (let y = guard + 5; y < guard + 13; y += 2) {
    g.moveTo(-1.3, y + 0.8);
    g.lineTo(1.3, y - 0.8);
  }
  g.stroke();
  setFill(g, hilt);
  circle(g, 0, guard + 15.4, 2.5);
  g.fill();

  // The scales, in perfect balance across the blade.
  const by = -17;
  const px = 19.5;
  const pan = 13;
  const gold = goldGradient(g, by - 4, pan + 6);
  setStroke(g, PAL.night0, 3);
  g.beginPath();
  g.moveTo(-6, by);
  g.lineTo(6, by);
  g.stroke();
  setStroke(g, gold, 1.5);
  g.beginPath();
  g.moveTo(-px, by + 3);
  g.bezierCurveTo(-px + 6, by + 3, -9, by, 0, by);
  g.bezierCurveTo(9, by, px - 6, by + 3, px, by + 3);
  g.stroke();
  mirrorX(g, 0, () => {
    setStroke(g, PAL.gold, 0.4, 0.9);
    g.beginPath();
    for (const dx of [-7.4, 0, 7.4]) {
      g.moveTo(px, by + 4.2);
      g.lineTo(px + dx, pan);
    }
    g.stroke();
    g.globalAlpha = 1;
    g.beginPath();
    g.moveTo(px - 8.6, pan);
    g.lineTo(px + 8.6, pan);
    g.bezierCurveTo(px + 7, pan + 6.6, px - 7, pan + 6.6, px - 8.6, pan);
    g.closePath();
    body(g, fade(g, PAL.gold, pan, pan + 6, 0.15, 0.55));
    setStroke(g, gold, 0.8);
    g.stroke();
    setFill(g, PAL.night1);
    setStroke(g, PAL.goldHi, 0.5);
    circle(g, px, by + 3.2, 1.3);
    g.fill();
    g.stroke();
    sparkle(g, px, pan - 3.4, 1.9, accent);
  });
  setFill(g, PAL.night1);
  setStroke(g, PAL.goldHi, 0.7);
  circle(g, 0, by, 3.2);
  g.fill();
  g.stroke();
  setFill(g, PAL.goldHi);
  circle(g, 0, by, 1.2);
  g.fill();

  // The crown with its square jewel: judgement tempered by clear thought.
  const cy = -57;
  glow(g, 0, cy - 5, 13, PAL.goldHi, 0.3);
  polyPath(g, [
    [-8.5, cy], [-8.5, cy - 8], [-5.4, cy - 8], [-5.4, cy - 4.6], [-3, cy - 4.6], [-3, cy - 10.5], [3, cy - 10.5],
    [3, cy - 4.6], [5.4, cy - 4.6], [5.4, cy - 8], [8.5, cy - 8], [8.5, cy],
  ], true);
  body(g, goldGradient(g, cy - 10.5, cy), 0.4);
  setStroke(g, goldGradient(g, cy - 10.5, cy), 0.8);
  g.stroke();
  g.beginPath();
  g.moveTo(-8.5, cy - 2.2);
  g.lineTo(8.5, cy - 2.2);
  g.lineWidth = 0.4;
  g.stroke();
  setFill(g, accent);
  g.fillRect(-1.4, cy - 8.6, 2.8, 2.8);
};

// ───────────────────────────── XII · The Hanged Man ─────────────────────────────

const theHangedMan: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 130, 60);

  const beam = -55;
  const ground = 58;
  const bark = goldGradient(g, beam - 3, ground);

  // The pool below: the world seen reversed.
  for (let i = 0; i < 4; i++) {
    setStroke(g, accent, 0.5, 0.85 - i * 0.17);
    g.beginPath();
    g.ellipse(0, ground + 2 + i * 2.2, 10 + i * 8, 1.4 + i * 1.2, 0, 0, TAU);
    g.stroke();
  }
  g.globalAlpha = 1;

  // The living tau cross: trunk and cross-beam, both in leaf.
  g.beginPath();
  g.moveTo(-11, ground + 1);
  g.bezierCurveTo(-7, ground - 3, -6, ground - 10, -5.6, ground - 24);
  g.lineTo(-5, beam + 3);
  g.lineTo(5, beam + 3);
  g.lineTo(5.6, ground - 24);
  g.bezierCurveTo(6, ground - 10, 7, ground - 3, 11, ground + 1);
  g.closePath();
  body(g, fade(g, PAL.gold, beam, ground, 0.1, 0.03));
  setStroke(g, bark, 0.7);
  g.stroke();
  setStroke(g, PAL.gold, 0.3, 0.55);
  g.beginPath();
  for (const [x, y0, y1] of [[-2.6, -46, -30], [2.4, -38, -14], [-3, 40, ground - 3], [0.4, 44, ground - 1], [3.2, 41, ground - 4]] as const) {
    g.moveTo(x, y0);
    g.quadraticCurveTo(x + 0.8, (y0 + y1) / 2, x - 0.2, y1);
  }
  g.stroke();
  g.globalAlpha = 1;

  g.beginPath();
  g.moveTo(-33, beam - 2.2);
  g.bezierCurveTo(-20, beam - 3.6, 20, beam - 3.6, 33, beam - 2.2);
  g.quadraticCurveTo(35.6, beam + 0.4, 33, beam + 3);
  g.bezierCurveTo(20, beam + 3.8, -20, beam + 3.8, -33, beam + 3);
  g.quadraticCurveTo(-35.6, beam + 0.4, -33, beam - 2.2);
  g.closePath();
  body(g, fade(g, PAL.gold, beam - 3, beam + 4, 0.34, 0.1));
  setStroke(g, bark, 0.9);
  g.stroke();
  setStroke(g, PAL.gold, 0.3, 0.6);
  g.beginPath();
  for (const [x0, x1, dy] of [[-27, -12, -0.4], [-8, 9, 0.9], [13, 28, -0.2]] as const) {
    g.moveTo(x0, beam + dy);
    g.quadraticCurveTo((x0 + x1) / 2, beam + dy + 0.9, x1, beam + dy);
  }
  g.stroke();
  g.globalAlpha = 1;
  mirrorX(g, 0, () => {
    leaf(g, 33.5, beam - 1.4, 8.4, rad(-52), PAL.gold);
    leaf(g, 34.5, beam + 0.6, 8.6, rad(-4), PAL.gold);
    leaf(g, 33.2, beam + 2.6, 7.6, rad(48), PAL.gold);
    leaf(g, 21, beam - 3, 6.6, rad(-66), PAL.gold);
    leaf(g, 20, beam - 3, 5.6, rad(-122), PAL.gold);
    leaf(g, 10, beam - 3.3, 5.8, rad(-58), PAL.gold);
    leaf(g, 21.5, beam + 3.6, 5.6, rad(62), PAL.gold);
    leaf(g, 5.8, 47, 5.6, rad(-38), PAL.gold);
  });

  // Halo: the light kindled by surrender.
  const hy = 26;
  glow(g, 0, hy, 30, PAL.goldHi, 0.42);
  setStroke(g, goldGradient(g, hy - 18, hy + 18), 0.4);
  rays(g, 0, hy, 12.6, 18.5, 28, Math.PI / 28, 0.45);
  setFill(g, withAlpha(PAL.night1, 0.9));
  circle(g, 0, hy, 11);
  g.fill();
  setFill(g, PAL.goldHi, 0.16);
  g.fill();
  setStroke(g, PAL.goldHi, 0.7);
  g.stroke();
  g.globalAlpha = 1;

  // The figure: one leg bound to the beam, the other crossed behind it (a "4"), arms folded into a triangle.
  const flesh = goldGradient(g, -46, 16);
  const bent = new Path2D('M 1 -8 L 12.5 -19.5 L -6.5 -27.5');
  limb(g, bent, 2.6, flesh);
  const arms = new Path2D('M -6.4 12.5 L -15.5 3 L -3 -1 M 6.4 12.5 L 15.5 3 L 3 -1');
  limb(g, arms, 2.2, flesh);

  const straight = new Path2D('M 0 -41 L 0 -7');
  limb(g, straight, 3, flesh);
  // Foot and the binding rope.
  g.beginPath();
  g.moveTo(-2, -41);
  g.quadraticCurveTo(-2.6, -46.4, 0.4, -46.6);
  g.quadraticCurveTo(2.4, -46.2, 2, -41);
  g.closePath();
  body(g, PAL.goldHi, 0.9);
  setStroke(g, PAL.goldHi, 0.5);
  g.beginPath();
  g.moveTo(0, beam + 3.6);
  g.lineTo(0, -42.4);
  for (const y of [-42.6, -41.2, -39.8]) {
    g.moveTo(-2.3, y + 0.5);
    g.lineTo(2.3, y - 0.5);
  }
  g.stroke();

  // Tunic in the card's colour.
  g.beginPath();
  g.moveTo(-4.4, -10);
  g.lineTo(4.4, -10);
  g.bezierCurveTo(5, -2, 7, 6, 7.4, 14);
  g.quadraticCurveTo(0, 17.4, -7.4, 14);
  g.bezierCurveTo(-7, 6, -5, -2, -4.4, -10);
  g.closePath();
  body(g, fade(g, accent, -10, 16, 0.25, 0.6));
  setStroke(g, flesh, 0.8);
  g.stroke();
  setStroke(g, PAL.goldHi, 0.5);
  g.beginPath();
  g.moveTo(-5, -3.4);
  g.quadraticCurveTo(0, -2.2, 5, -3.4);
  g.stroke();
  setFill(g, PAL.goldHi);
  circle(g, 0, -2.8, 0.9);
  g.fill();

  // The (featureless) head, radiant.
  setFill(g, PAL.night1);
  circle(g, 0, hy - 4.4, 4.9);
  g.fill();
  setFill(g, goldGradient(g, hy - 10, hy + 2), 0.9);
  g.fill();
  g.globalAlpha = 1;
  setStroke(g, PAL.goldHi, 0.5);
  g.stroke();
  sparkle(g, 0, hy + 5.6, 1.7, PAL.white, 0.9);
};

// ───────────────────────────── XIII · Death ─────────────────────────────

/** Heraldic five-petal rose (the white rose of the banner): rounded petals, barbs between them, seeded heart. */
function heraldicRose(g: Art, x: number, y: number, r: number): void {
  glow(g, x, y, r * 1.9, PAL.white, 0.28);
  setFill(g, PAL.gold);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + ((i + 0.5) * TAU) / 5;
    polyPath(g, [
      [x + Math.cos(a) * r * 1.08, y + Math.sin(a) * r * 1.08],
      [x + Math.cos(a - 0.36) * r * 0.62, y + Math.sin(a - 0.36) * r * 0.62],
      [x + Math.cos(a + 0.36) * r * 0.62, y + Math.sin(a + 0.36) * r * 0.62],
    ], true);
    g.fill();
  }
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 5;
    const px = x + Math.cos(a) * r * 0.53;
    const py = y + Math.sin(a) * r * 0.53;
    setFill(g, PAL.ink);
    circle(g, px, py, r * 0.49);
    g.fill();
    setFill(g, PAL.white, 0.94);
    circle(g, px, py, r * 0.43);
    g.fill();
    g.globalAlpha = 1;
    setStroke(g, PAL.ink, 0.3, 0.5);
    g.beginPath();
    g.moveTo(x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42);
    g.lineTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8);
    g.stroke();
    g.globalAlpha = 1;
  }
  setFill(g, PAL.ink);
  circle(g, x, y, r * 0.3);
  g.fill();
  setFill(g, PAL.gold);
  circle(g, x, y, r * 0.23);
  g.fill();
  setFill(g, PAL.ink);
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5;
    circle(g, x + Math.cos(a) * r * 0.11, y + Math.sin(a) * r * 0.11, r * 0.035);
    g.fill();
  }
}

const death: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 104, 70);

  // The scythe, resting behind the banner.
  const ax = -35;
  const ay = 0;
  const bx = 23;
  const by = -61;
  const steel = goldGradient(g, by, ay);
  setStroke(g, steel, 1.5);
  g.beginPath();
  g.moveTo(ax, ay);
  g.lineTo(bx, by);
  g.stroke();
  setStroke(g, PAL.gold, 0.9);
  g.beginPath();
  for (const t of [0.14, 0.3]) {
    const x = ax + (bx - ax) * t;
    const y = ay + (by - ay) * t;
    g.moveTo(x, y);
    g.lineTo(x - 3.2, y - 3);
  }
  g.stroke();
  g.beginPath();
  g.moveTo(bx - 1.6, by + 1.4);
  g.bezierCurveTo(34, by - 6, 45, -50, 44.5, -27);
  g.bezierCurveTo(41, -43, 33, -52, bx + 1.2, by + 4.6);
  g.closePath();
  body(g, steel, 0.92);
  setStroke(g, PAL.goldHi, 0.45);
  g.stroke();
  setStroke(g, PAL.night1, 0.4, 0.7);
  g.beginPath();
  g.moveTo(bx + 3, by + 1.6);
  g.bezierCurveTo(33, by - 1.4, 41, -49, 43, -36);
  g.stroke();
  g.globalAlpha = 1;

  // The black banner with the white rose: life persisting through every ending.
  const top = -53;
  setStroke(g, PAL.gold, 0.45, 0.9);
  g.beginPath();
  g.moveTo(-15, top);
  g.lineTo(0, top - 11);
  g.lineTo(15, top);
  g.stroke();
  g.globalAlpha = 1;
  setFill(g, PAL.night1);
  setStroke(g, PAL.goldHi, 0.6);
  circle(g, 0, top - 12.2, 1.7);
  g.fill();
  g.stroke();
  polyPath(g, [
    [-16, top], [16, top], [16, -9], [8, -15.5], [0, -9], [-8, -15.5], [-16, -9],
  ], true);
  setFill(g, PAL.ink);
  g.fill();
  setStroke(g, goldGradient(g, top, -9), 0.9);
  g.stroke();
  polyPath(g, [
    [-13.6, top + 2.6], [13.6, top + 2.6], [13.6, -13.6], [8, -18.4], [0, -12], [-8, -18.4], [-13.6, -13.6],
  ], true);
  setStroke(g, PAL.gold, 0.35, 0.7);
  g.stroke();
  g.globalAlpha = 1;
  setStroke(g, goldGradient(g, top - 1.5, top + 1.5), 1.6);
  g.beginPath();
  g.moveTo(-19.5, top);
  g.lineTo(19.5, top);
  g.stroke();
  setFill(g, PAL.goldHi);
  for (const x of [-20.4, 20.4]) {
    circle(g, x, top, 1.5);
    g.fill();
  }
  heraldicRose(g, 0, -34, 10.4);

  // Dawn between the two towers: the sun that never truly sets.
  const hz = 38;
  g.save();
  g.beginPath();
  g.rect(-50, -72, 100, 72 + hz);
  g.clip();
  glow(g, 0, hz, 34, PAL.goldHi, 0.45);
  setStroke(g, goldGradient(g, hz - 22, hz), 0.5);
  rays(g, 0, hz, 12.6, 21, 26, Math.PI / 26, 0.5);
  setFill(g, goldGradient(g, hz - 10.5, hz + 4));
  circle(g, 0, hz, 10.5);
  g.fill();
  setStroke(g, PAL.night1, 0.4, 0.6);
  circle(g, 0, hz, 7.6);
  g.stroke();
  g.restore();
  watchTower(g, -23, 12, hz, 4.6);
  watchTower(g, 23, 12, hz, 4.6);
  setStroke(g, PAL.gold, 0.5, 0.9);
  g.beginPath();
  g.moveTo(-46, hz);
  g.lineTo(46, hz);
  g.stroke();
  g.globalAlpha = 1;

  // The river that carries everything onward.
  for (let j = 0; j < 5; j++) {
    const y = hz + 5 + j * 5;
    const half = 44 - j * 2.5;
    setStroke(g, accent, 0.55, 0.9 - j * 0.14);
    g.beginPath();
    for (let i = 0; i <= 44; i++) {
      const x = -half + (i / 44) * half * 2;
      const yy = y + Math.sin(i * 0.72 + j * 1.9) * (0.8 + j * 0.12);
      if (i) g.lineTo(x, yy);
      else g.moveTo(x, yy);
    }
    g.stroke();
    setStroke(g, PAL.goldHi, 0.6, 0.75 - j * 0.12);
    g.beginPath();
    g.moveTo(-5.5 + j * 0.9, y - 2.4);
    g.lineTo(5.5 - j * 0.9, y - 2.4);
    g.stroke();
  }
  g.globalAlpha = 1;
};

// ───────────────────────────── XIV · Temperance ─────────────────────────────

/** A chalice about the origin: mouth at y = -7, foot at y = 9. */
function chalice(g: Art): void {
  const gold = goldGradient(g, -7, 9);
  g.beginPath();
  g.moveTo(-6.2, -7);
  g.lineTo(6.2, -7);
  g.bezierCurveTo(6.2, -1, 3.4, 2.4, 1.1, 3.2);
  g.lineTo(1.1, 6);
  g.quadraticCurveTo(4.4, 6.8, 5, 9);
  g.lineTo(-5, 9);
  g.quadraticCurveTo(-4.4, 6.8, -1.1, 6);
  g.lineTo(-1.1, 3.2);
  g.bezierCurveTo(-3.4, 2.4, -6.2, -1, -6.2, -7);
  g.closePath();
  body(g, fade(g, PAL.gold, -7, 9, 0.12, 0.42));
  setStroke(g, gold, 0.85);
  g.stroke();
  setStroke(g, PAL.goldHi, 0.4);
  g.beginPath();
  g.ellipse(0, -7, 6.2, 1.3, 0, 0, TAU);
  g.moveTo(-5.4, -3);
  g.quadraticCurveTo(0, -1.6, 5.4, -3);
  g.stroke();
}

const temperance: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 100, 60);

  // Wings, and between them the triangle of fire held in the square of earth.
  const wy = -45;
  glow(g, 0, wy, 30, PAL.goldHi, 0.26);
  mirrorX(g, 0, () => {
    g.save();
    g.translate(8, wy + 3);
    wing(g, 31, 15, 10, 21);
    g.restore();
  });
  g.beginPath();
  g.rect(-8.4, wy - 8.4, 16.8, 16.8);
  body(g, PAL.gold, 0.1);
  setStroke(g, goldGradient(g, wy - 9, wy + 9), 1);
  g.stroke();
  polyPath(g, [[0, wy - 5.8], [6, wy + 5], [-6, wy + 5]], true);
  setFill(g, accent, 0.3);
  g.fill();
  g.globalAlpha = 1;
  setStroke(g, accent, 0.9);
  g.stroke();
  glow(g, 0, wy + 1, 7, accent, 0.3);
  // The solar sign above.
  setStroke(g, PAL.goldHi, 0.6);
  circle(g, 0, wy - 16.5, 3);
  g.stroke();
  setFill(g, PAL.goldHi);
  circle(g, 0, wy - 16.5, 0.9);
  g.fill();

  // Two cups and the water passing between them: nothing spilled, nothing hurried.
  const from: Pt = [-13.4, -8.6];
  const to: Pt = [12.8, 10.2];
  g.save();
  g.translate(16, 19);
  g.rotate(rad(-20));
  g.scale(1.25, 1.25);
  chalice(g);
  g.restore();
  glow(g, 0, -2, 16, PAL.white, 0.14);
  for (let i = -1; i <= 1; i++) {
    setStroke(g, i === 0 ? PAL.white : PAL.silver, i === 0 ? 0.7 : 0.5, i === 0 ? 0.95 : 0.8);
    g.beginPath();
    g.moveTo(from[0] - i * 0.5, from[1] + i * 1.1);
    g.bezierCurveTo(-4 - i * 1.4, -8 + i * 1.6, 8 - i * 1.8, -5 + i * 1.2, to[0] - i * 2.4, to[1] + 0.4);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.save();
  g.translate(-19, -17);
  g.rotate(rad(112));
  g.scale(1.25, 1.25);
  chalice(g);
  g.restore();
  sparkle(g, to[0] - 0.4, to[1] + 0.6, 1.6, PAL.white, 0.9);
  for (const [x, y] of [[5, -11.5], [17, -1.5], [-3.5, 2.5]] as const) {
    setFill(g, PAL.white, 0.85);
    circle(g, x, y, 0.45);
    g.fill();
  }
  g.globalAlpha = 1;

  // The path between pool and land, climbing to the crown that rises like a sun.
  const hz = 51;
  const cy = hz - 5;
  g.save();
  g.beginPath();
  g.rect(-50, -72, 100, 72 + hz);
  g.clip();
  glow(g, 0, hz, 26, accent, 0.4);
  setStroke(g, goldGradient(g, hz - 20, hz), 0.45);
  rays(g, 0, hz - 2, 10, 18.5, 22, Math.PI / 22, 0.5);
  g.restore();
  mirrorX(g, 0, () => {
    polyPath(g, [[9, hz], [15.5, hz - 11.5], [18, hz - 8.6], [21.5, hz - 14.5], [31, hz]], true);
    body(g, fade(g, PAL.gold, hz - 14, hz, 0.22, 0.02));
    setStroke(g, goldGradient(g, hz - 14, hz), 0.7);
    g.stroke();
    setStroke(g, PAL.gold, 0.35, 0.7);
    polyPath(g, [[21.5, hz - 14.5], [22.4, hz - 8], [21, hz - 4]]);
    g.stroke();
    g.globalAlpha = 1;
  });
  polyPath(g, [
    [-5.2, cy + 3.4], [-6.2, cy - 2.6], [-3, cy + 0.2], [0, cy - 4.4], [3, cy + 0.2], [6.2, cy - 2.6], [5.2, cy + 3.4],
  ], true);
  body(g, PAL.goldHi, 0.7);
  setStroke(g, PAL.goldHi, 0.6);
  g.stroke();
  setFill(g, PAL.white);
  for (const [x, y] of [[-6.2, cy - 3.2], [0, cy - 5], [6.2, cy - 3.2]] as const) {
    circle(g, x, y, 0.7);
    g.fill();
  }
  setStroke(g, PAL.gold, 0.5, 0.9);
  g.beginPath();
  g.moveTo(-46, hz);
  g.lineTo(46, hz);
  g.stroke();
  g.globalAlpha = 1;
  setStroke(g, goldGradient(g, hz, 68), 0.6);
  g.beginPath();
  g.moveTo(-1.2, hz);
  g.bezierCurveTo(-5, hz + 5, 4, hz + 8, -9, 68);
  g.moveTo(1.2, hz);
  g.bezierCurveTo(1, hz + 5, 12, hz + 8, 8, 68);
  g.stroke();
  // Pool on one side, flowering land on the other.
  for (let i = 0; i < 3; i++) {
    setStroke(g, PAL.silver, 0.45, 0.85 - i * 0.22);
    g.beginPath();
    g.ellipse(-27, hz + 9.5, 5 + i * 5, 1.2 + i * 1.3, 0, 0, TAU);
    g.stroke();
  }
  g.globalAlpha = 1;
  for (const [x, s] of [[24, 1], [31, 0.8], [37.5, 0.9]] as const) {
    setStroke(g, PAL.gold, 0.45);
    g.beginPath();
    g.moveTo(x, hz + 13);
    g.lineTo(x, hz + 13 - 6 * s);
    g.moveTo(x, hz + 13);
    g.quadraticCurveTo(x - 3 * s, hz + 10, x - 3.4 * s, hz + 13 - 5 * s);
    g.moveTo(x, hz + 13);
    g.quadraticCurveTo(x + 3 * s, hz + 10, x + 3.4 * s, hz + 13 - 5 * s);
    g.stroke();
    setFill(g, accent);
    polyPath(g, [[x, hz + 13 - 9.6 * s], [x + 1.3 * s, hz + 13 - 6.6 * s], [x, hz + 13 - 5.4 * s], [x - 1.3 * s, hz + 13 - 6.6 * s]], true);
    g.fill();
  }
};

// ───────────────────────────── XV · The Devil ─────────────────────────────

/** A slack chain along a quadratic curve, drawn as alternating links. */
function chain(g: Art, p0: Pt, c: Pt, p1: Pt, links: number): void {
  for (let i = 0; i < links; i++) {
    const t = (i + 0.5) / links;
    const u = 1 - t;
    const x = u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0];
    const y = u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1];
    const a = Math.atan2(2 * u * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]), 2 * u * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]));
    g.beginPath();
    if (i % 2 === 0) g.ellipse(x, y, 1.9, 1.05, a, 0, TAU);
    else {
      g.moveTo(x - Math.cos(a) * 1.5, y - Math.sin(a) * 1.5);
      g.lineTo(x + Math.cos(a) * 1.5, y + Math.sin(a) * 1.5);
    }
    g.stroke();
  }
}

const theDevil: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 136, 55);

  // Bat wings.
  const wy = -27;
  mirrorX(g, 0, () => {
    g.beginPath();
    g.moveTo(3, wy - 3);
    g.quadraticCurveTo(15, wy - 5, 27, wy - 17);
    g.quadraticCurveTo(28, wy - 21, 26.4, wy - 23.5);
    g.quadraticCurveTo(31, wy - 20.5, 30.6, wy - 16.4);
    g.quadraticCurveTo(41, wy - 9, 46.5, wy + 8);
    g.quadraticCurveTo(39, wy + 6, 36, wy + 21);
    g.quadraticCurveTo(30, wy + 12, 22.5, wy + 24);
    g.quadraticCurveTo(18, wy + 13, 9, wy + 16);
    g.quadraticCurveTo(7, wy + 9, 3, wy + 6);
    g.closePath();
    body(g, fade(g, accent, wy - 20, wy + 24, 0.26, 0.04));
    setStroke(g, goldGradient(g, wy - 23, wy + 24), 0.85);
    g.stroke();
    setStroke(g, PAL.gold, 0.45, 0.9);
    g.beginPath();
    for (const [x, y, cx, cy] of [[46.5, 8, 41, -6], [36, 21, 35, 2], [22.5, 24, 27, 2], [9, 16, 19, -4]] as const) {
      g.moveTo(28.6, wy - 16.6);
      g.quadraticCurveTo(cx, wy + cy, x, wy + y);
    }
    g.stroke();
    g.globalAlpha = 1;
  });

  // Horns, and between them the reversed pentagram: matter set above spirit.
  const py = -51;
  mirrorX(g, 0, () => {
    g.beginPath();
    g.moveTo(3.4, -33);
    g.bezierCurveTo(12, -36, 20, -45, 18.6, -67);
    g.bezierCurveTo(26, -50, 21, -34, 7.4, -27.4);
    g.closePath();
    body(g, fade(g, PAL.gold, -67, -28, 0.12, 0.5));
    setStroke(g, goldGradient(g, -67, -28), 0.8);
    g.stroke();
    setStroke(g, PAL.gold, 0.35, 0.8);
    g.beginPath();
    for (const [x0, y0, x1, y1] of [[10.6, -35.6, 14.2, -30.6], [15.4, -41, 20, -37.4], [18, -48.4, 22.4, -46.4], [18.9, -56, 22.2, -55.4]] as const) {
      g.moveTo(x0, y0);
      g.lineTo(x1, y1);
    }
    g.stroke();
    g.globalAlpha = 1;
  });
  glow(g, 0, py, 20, accent, 0.34);
  setStroke(g, PAL.gold, 0.5);
  circle(g, 0, py, 12.4);
  g.stroke();
  g.beginPath();
  for (let i = 0; i <= 5; i++) {
    const a = Math.PI / 2 + (i * 2 * TAU) / 5;
    const x = Math.cos(a) * 12.4;
    const y = py + Math.sin(a) * 12.4;
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  g.closePath();
  setFill(g, accent, 0.14);
  g.fill();
  g.globalAlpha = 1;
  setStroke(g, accent, 1);
  g.stroke();

  // The brow from which horns and wings spring (a mask with no face).
  polyPath(g, [[-8.4, -34.6], [0, -37], [8.4, -34.6], [5.2, -23], [0, -14.5], [-5.2, -23]], true);
  body(g, fade(g, PAL.gold, -37, -15, 0.3, 0.08));
  setStroke(g, goldGradient(g, -37, -15), 0.9);
  g.stroke();
  setStroke(g, PAL.gold, 0.4, 0.8);
  polyPath(g, [[-4.6, -31.6], [0, -28.6], [4.6, -31.6]]);
  g.stroke();
  g.beginPath();
  g.moveTo(0, -28.6);
  g.lineTo(0, -19);
  g.stroke();
  g.globalAlpha = 1;

  // The torch held downward: fire spent on the ground.
  const ty = 10;
  g.beginPath();
  g.moveTo(-0.9, -12);
  g.lineTo(0.9, -12);
  g.lineTo(2.4, ty - 3);
  g.lineTo(-2.4, ty - 3);
  g.closePath();
  body(g, fade(g, PAL.gold, -12, ty, 0.5, 0.2));
  setStroke(g, goldGradient(g, -12, ty), 0.7);
  g.stroke();
  g.beginPath();
  g.moveTo(-3.6, ty - 3);
  g.lineTo(3.6, ty - 3);
  g.lineTo(4.6, ty + 1);
  g.lineTo(-4.6, ty + 1);
  g.closePath();
  body(g, PAL.gold, 0.5);
  g.stroke();
  setFill(g, PAL.gold);
  circle(g, 0, -12.8, 1.3);
  g.fill();
  flame(g, 0, ty + 1.6, -15, PAL.fire);
  flame(g, -3.4, ty + 1.4, -8, PAL.fire);
  flame(g, 3.4, ty + 1.4, -8, PAL.fire);

  // The half-cube and its two chains — both collars lie open.
  const bt = 39;
  const bb = 57;
  const stone = goldGradient(g, bt - 4, bb);
  polyPath(g, [[-14, bt], [-11, bt - 4.4], [11, bt - 4.4], [14, bt]], true);
  body(g, PAL.gold, 0.34);
  setStroke(g, stone, 0.7);
  g.stroke();
  g.beginPath();
  g.rect(-14, bt, 28, bb - bt);
  body(g, fade(g, PAL.gold, bt, bb, 0.14, 0.03));
  setStroke(g, stone, 1);
  g.stroke();
  setStroke(g, PAL.gold, 0.35, 0.7);
  g.strokeRect(-11.6, bt + 2.4, 23.2, bb - bt - 4.8);
  g.globalAlpha = 1;
  setStroke(g, PAL.gold, 0.45, 0.85);
  g.beginPath();
  g.moveTo(-46, bb + 0.4);
  g.lineTo(-14, bb + 0.4);
  g.moveTo(14, bb + 0.4);
  g.lineTo(46, bb + 0.4);
  g.stroke();
  g.globalAlpha = 1;
  mirrorX(g, 0, () => {
    setStroke(g, PAL.goldHi, 0.5);
    chain(g, [3, bt + 9.5], [15, bb + 12], [28.6, bb - 2.4], 11);
    setStroke(g, goldGradient(g, bb - 9, bb), 1.1);
    g.beginPath();
    g.arc(33.4, bb - 4.6, 4.8, rad(160), rad(160 + 292));
    g.stroke();
    setFill(g, PAL.goldHi);
    circle(g, 33.4 + Math.cos(rad(92)) * 4.8, bb - 4.6 + Math.sin(rad(92)) * 4.8, 0.9);
    g.fill();
  });
  setFill(g, PAL.night1);
  setStroke(g, PAL.goldHi, 0.9);
  circle(g, 0, bt + 9.5, 3.2);
  g.fill();
  g.stroke();
  sparkle(g, 0, 65, 1.5, PAL.white, 0.8);
};

// ───────────────────────────── XVI · The Tower ─────────────────────────────

const theTower: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 110, 45);

  // Storm clouds.
  mirrorX(g, 0, () => {
    setStroke(g, PAL.silver, 0.45, 0.6);
    scallopPath(g, 27, 47, -61, 3, -2.6);
    g.stroke();
    setStroke(g, PAL.silver, 0.4, 0.4);
    scallopPath(g, 33, 47, -55.5, 2, -2.2);
    g.stroke();
    g.globalAlpha = 1;
  });

  // The crag.
  const base = 36;
  const rock = goldGradient(g, base, 68);
  polyPath(g, [
    [-34, 68], [-27, 56], [-21, 53], [-16, 44], [-10.5, base], [10.5, base], [14, 42], [20, 46], [24, 55], [31, 59],
    [35, 68],
  ]);
  body(g, fade(g, PAL.gold, base, 68, 0.16, 0));
  setStroke(g, rock, 0.8);
  g.stroke();
  setStroke(g, PAL.gold, 0.35, 0.7);
  g.beginPath();
  for (const pts of [
    [[-16, 44], [-13, 52], [-17, 60], [-14, 68]], [[14, 42], [11, 50], [15, 57], [12, 68]], [[-2, base], [1, 46], [-3, 55], [0, 68]],
    [[24, 55], [22, 62]], [[-21, 53], [-23, 61]],
  ] as const) {
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  }
  g.stroke();
  g.globalAlpha = 1;

  // The tower.
  const top = -29;
  const wall = goldGradient(g, top - 4, base);
  glow(g, 0, top - 4, 30, accent, 0.32);
  // Flames bursting from the opened top (behind the wall).
  for (const [x, h] of [[-5.6, 11], [5.4, 13], [0, 17], [-2.6, 9], [3, 10]] as const) flame(g, x, top - 1, h, accent);

  g.beginPath();
  g.moveTo(-9.6, base);
  g.lineTo(-7.6, top);
  g.lineTo(-10, top - 1.6);
  g.lineTo(-10, top - 6.4);
  g.lineTo(-6.6, top - 6.4);
  g.lineTo(-5.2, top - 2.2);
  g.lineTo(-2, top - 4.4);
  g.lineTo(1.4, top - 0.6);
  g.lineTo(4.6, top - 3.6);
  g.lineTo(6.6, top - 1.4);
  g.lineTo(7, top - 6.4);
  g.lineTo(10, top - 6.4);
  g.lineTo(10, top - 1.6);
  g.lineTo(7.6, top);
  g.lineTo(9.6, base);
  g.closePath();
  body(g, fade(g, PAL.gold, top, base, 0.2, 0.05));
  setStroke(g, wall, 0.9);
  g.stroke();
  setStroke(g, PAL.gold, 0.35, 0.6);
  g.beginPath();
  g.moveTo(-7.6, top + 1.2);
  g.lineTo(7.6, top + 1.2);
  for (let i = 0; i < 6; i++) {
    const y = -2 + i * 6.4;
    const hw = 7.6 + ((y - top) / (base - top)) * 2;
    g.moveTo(-hw, y);
    g.lineTo(hw, y);
    for (const f of i % 2 ? [-0.5, 0.1, 0.62] : [-0.2, 0.36]) {
      g.moveTo(hw * f, y);
      g.lineTo(hw * f, y + 6.4);
    }
  }
  g.stroke();
  g.globalAlpha = 1;
  // Three burning windows.
  for (const [x, y] of [[0, -21], [-3.4, -10.5], [3.4, -10.5]] as const) {
    g.beginPath();
    g.moveTo(x - 1.7, y + 3);
    g.lineTo(x - 1.7, y - 1);
    g.arc(x, y - 1, 1.7, Math.PI, 0);
    g.lineTo(x + 1.7, y + 3);
    g.closePath();
    setFill(g, PAL.ink);
    g.fill();
    setStroke(g, PAL.goldHi, 0.45);
    g.stroke();
    flame(g, x, y + 2.8, 5.6, accent);
  }
  // The door.
  g.beginPath();
  g.moveTo(-2.4, base);
  g.lineTo(-2.4, base - 5);
  g.arc(0, base - 5, 2.4, Math.PI, 0);
  g.lineTo(2.4, base);
  setFill(g, PAL.ink);
  g.fill();
  setStroke(g, PAL.gold, 0.5);
  g.stroke();

  // The crown struck from its place.
  g.save();
  g.translate(19.5, -47);
  g.rotate(rad(32));
  const crown = goldGradient(g, -8, 4);
  polyPath(g, [
    [-9, 4], [-10.6, -5], [-6, -0.6], [-3.4, -7.6], [0, -1.4], [3.4, -7.6], [6, -0.6], [10.6, -5], [9, 4],
  ], true);
  body(g, crown, 0.42);
  setStroke(g, crown, 0.9);
  g.stroke();
  setStroke(g, PAL.goldHi, 0.45);
  g.beginPath();
  g.moveTo(-9.4, 1.4);
  g.lineTo(9.4, 1.4);
  g.stroke();
  setFill(g, PAL.goldHi);
  for (const [x, y] of [[-10.6, -5.8], [-3.4, -8.4], [3.4, -8.4], [10.6, -5.8]] as const) {
    circle(g, x, y, 1.1);
    g.fill();
  }
  g.restore();

  // The lightning: sudden truth.
  const bolt: Pt[] = [[-36, -69], [-19, -52.5], [-26, -50], [-9.5, -36.5], [-15.5, -34.5], [-0.5, -25.5]];
  glow(g, -18, -48, 22, PAL.white, 0.2);
  glow(g, -1, -27, 12, PAL.white, 0.5);
  g.save();
  g.lineJoin = 'miter';
  g.lineCap = 'butt';
  polyPath(g, bolt.slice(0, 5));
  g.lineTo(-4.6, -28.6);
  setStroke(g, PAL.goldHi, 2.4);
  g.stroke();
  setStroke(g, PAL.white, 1);
  g.stroke();
  polyPath(g, [[-0.2, -25], [-7.6, -27.4], [-3.2, -31.6]], true);
  setFill(g, PAL.white);
  g.fill();
  setStroke(g, PAL.goldHi, 0.5);
  g.stroke();
  g.restore();

  // Falling sparks (the yods): ten on one side, twelve on the other.
  const yod = (x: number, y: number): void => {
    const h = 3 + rng.next() * 1.2;
    glow(g, x, y, 3.4, PAL.goldHi, 0.3);
    setFill(g, PAL.goldHi);
    flamePath(g, x, y + h * 0.4, h);
    g.fill();
  };
  for (let i = 0; i < 10; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    yod(-17.5 - col * 9.4 - (row % 2) * 4 + (rng.next() - 0.5) * 2, -22 + row * 13.5 + col * 3 + (rng.next() - 0.5) * 2);
  }
  for (let i = 0; i < 12; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    yod(17.5 + col * 9.4 + (row % 2) * 4 + (rng.next() - 0.5) * 2, -25 + row * 13.5 + col * 3 + (rng.next() - 0.5) * 2);
  }
};

export const M11_16: Record<string, EmblemPainter> = {
  'major-11': justice,
  'major-12': theHangedMan,
  'major-13': death,
  'major-14': temperance,
  'major-15': theDevil,
  'major-16': theTower,
};
