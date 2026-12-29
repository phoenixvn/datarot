/**
 * Major Arcana emblems VI–X: The Lovers, The Chariot, Strength, The Hermit, Wheel of Fortune.
 * Keys are card ids. Style follows the exemplar `major-17` (m17_21.ts): gold engraving on night,
 * one accent colour, a focal symbol above and a quieter motif below.
 */
import {
  PAL, circle, crescentPath, glow, goldGradient, mirrorX, polygonPath, setFill, setStroke, sparkle, starDust,
  starPath, withAlpha, type Art, type EmblemPainter,
} from '../kit';

type Pt = readonly [number, number];

const TAU = Math.PI * 2;
const rad = (deg: number): number => (deg * Math.PI) / 180;

// ───────────────────────────── shared motifs ─────────────────────────────

/**
 * A feathered wing spreading right from the origin (mirror it for the left one): an arched leading edge of
 * length `span` rising by about `rise`, hung with `n` feathers that lengthen and swing outward toward the tip.
 * Feathers are night-filled so each one cleanly overlaps the next.
 */
function wing(g: Art, span: number, rise: number, n: number, len: number, coverts = true, lw = 0.6): void {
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
  if (coverts) {
    for (let i = n - 2; i >= 0; i--) {
      const t = (i + 0.5) / n;
      feather(t, len * (0.2 + 0.22 * t), 0.32);
    }
  }
  g.lineWidth = lw * 1.6;
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(span * 0.5, -rise * 1.7, span, -rise * 0.6);
  g.stroke();
}

// A recumbent sphinx in profile, facing +x, resting on y = 0 (about 55 × 32 units with the tail).
const SPHINX_BODY =
  'M -20 0 C -22.5 -3 -22.5 -9 -19.5 -12.5 C -16.5 -16.5 -10 -17.5 -5 -15.8 C 0 -14.2 3 -14.6 5.5 -16.5 ' +
  'L 9.5 -28 C 10.5 -31 14 -31.8 16.2 -30.4 C 17.6 -29.4 17.9 -27.5 17.7 -25.5 L 17.9 -21.6 L 16.4 -19.6 ' +
  'L 17.4 -13.2 C 17.8 -9.8 16.4 -7.6 15 -7 L 24 -6.6 C 26.6 -6.4 27.2 -2 26 0 Z';
// Nemes stripes and hem, the edge of the (featureless) face, haunch and foreleg.
const SPHINX_LINES =
  'M 11.6 -30.3 L 7.8 -15.9 M 13.6 -31 L 10.6 -15.2 M 15.2 -30.8 L 14.9 -20.2 L 16.4 -19.6 ' +
  'M 14.9 -20.2 L 14.2 -14.2 M 5.5 -16.5 Q 11 -14.6 17.4 -13.2 ' +
  'M -6.5 0 C -6 -6 -10 -11.5 -16.5 -12.4 M 12.5 0 C 12 -3 13 -5.6 15 -7';
const SPHINX_TAIL = 'M -21 -4 C -27 -5 -28.5 -13 -24.5 -16.5 C -22.6 -18.2 -20.6 -17 -21.4 -15.2';

/** The sphinx as a silhouette: `light` = gold foil body, otherwise a night body with a gold outline. */
function sphinx(g: Art, light: boolean): void {
  const body = new Path2D(SPHINX_BODY);
  const gold = goldGradient(g, -31, 0);
  setStroke(g, gold, 0.9);
  g.stroke(new Path2D(SPHINX_TAIL));
  setFill(g, PAL.gold);
  circle(g, -21.4, -15.2, 1.1);
  g.fill();
  if (light) {
    setFill(g, gold, 0.95);
    g.fill(body);
    setStroke(g, PAL.goldHi, 0.5);
    g.stroke(body);
    setStroke(g, PAL.night1, 0.5, 0.9);
  } else {
    setFill(g, PAL.night0);
    g.fill(body);
    setStroke(g, gold, 0.9);
    g.stroke(body);
    setStroke(g, PAL.gold, 0.4, 0.9);
  }
  g.stroke(new Path2D(SPHINX_LINES));
  g.globalAlpha = 1;
}

/**
 * A serpent along the curve `at(t)`, tail at t = 0 and head at t = 1, tapering at both ends.
 * `hidden(t)` leaves gaps where the body passes behind something (a trunk it coils around).
 */
function serpent(g: Art, at: (t: number) => Pt, width: number, color: string, hidden?: (t: number) => boolean): void {
  const steps = 80;
  g.save();
  g.strokeStyle = color;
  g.fillStyle = color;
  let [px, py] = at(0);
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const [x, y] = at(t);
    if (!hidden?.(t)) {
      g.lineWidth = width * (0.25 + 0.75 * Math.sin(Math.PI * (t * 0.82 + 0.03)));
      g.beginPath();
      g.moveTo(px, py);
      g.lineTo(x, y);
      g.stroke();
    }
    px = x;
    py = y;
  }
  const [ax, ay] = at(1 - 1 / steps);
  g.translate(px, py);
  g.rotate(Math.atan2(py - ay, px - ax));
  g.beginPath();
  g.ellipse(width * 0.6, 0, width * 1.2, width * 0.78, 0, 0, TAU);
  g.fill();
  g.lineWidth = 0.32;
  g.beginPath();
  g.moveTo(width * 1.7, 0);
  g.lineTo(width * 2.6, 0);
  g.lineTo(width * 3.3, -width * 0.55);
  g.moveTo(width * 2.6, 0);
  g.lineTo(width * 3.3, width * 0.55);
  g.stroke();
  g.restore();
}

/** Teardrop flame path: base centre at (x, y), tip `h` above. */
function flamePath(g: Art, x: number, y: number, h: number): void {
  const w = h * 0.36;
  g.beginPath();
  g.moveTo(x + w * 0.25, y - h);
  g.bezierCurveTo(x + w * 0.1, y - h * 0.62, x + w * 1.15, y - h * 0.5, x + w, y - h * 0.2);
  g.bezierCurveTo(x + w * 0.9, y + h * 0.06, x - w * 0.9, y + h * 0.06, x - w, y - h * 0.2);
  g.bezierCurveTo(x - w * 1.1, y - h * 0.5, x - w * 0.15, y - h * 0.55, x + w * 0.25, y - h);
  g.closePath();
}

/** A row of `n` scallops along `y` from x0 to x1: `depth` < 0 bulges up (cloud), > 0 hangs down (drapery). */
function scallopPath(g: Art, x0: number, x1: number, y: number, n: number, depth: number): void {
  const step = (x1 - x0) / n;
  g.beginPath();
  g.moveTo(x0, y);
  for (let i = 0; i < n; i++) g.quadraticCurveTo(x0 + (i + 0.5) * step, y + depth * 2, x0 + (i + 1) * step, y);
}

/**
 * An engraved mountain peak with its apex at (ax, ay): night-filled so it masks what is behind,
 * a jagged snow line near the top and hatching on the shadow side.
 */
function peak(g: Art, ax: number, ay: number, baseY: number, halfW: number, line: string | CanvasGradient): void {
  const h = baseY - ay;
  const at = (u: number, v: number): Pt => [ax + halfW * u, ay + h * v];
  const poly = (pts: Pt[]): void => {
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  };

  poly([at(-1, 1), at(-0.42, 0.46), at(-0.3, 0.5), at(0, 0), at(0.36, 0.4), at(0.5, 0.44), at(1, 1)]);
  setFill(g, PAL.night1);
  g.fill();
  setStroke(g, line, 0.8);
  g.stroke();

  // Ridge and shadow hatching
  setStroke(g, line, 0.4, 0.7);
  poly([at(0, 0), at(0.07, 0.36), at(-0.02, 0.62), at(0.1, 1)]);
  g.stroke();
  g.beginPath();
  for (let i = 0; i < 5; i++) {
    const v = 0.5 + i * 0.1;
    g.moveTo(...at(0.1 + i * 0.012, v));
    g.lineTo(...at(0.2 + i * 0.09, v + 0.1));
  }
  g.stroke();

  // Snow line
  setStroke(g, PAL.white, 0.5, 0.9);
  poly([at(-0.18, 0.3), at(-0.09, 0.4), at(-0.02, 0.31), at(0.07, 0.44), at(0.15, 0.33), at(0.27, 0.3)]);
  g.stroke();
  g.globalAlpha = 1;
}

/** Eight-spoked wheel: double rim, hub, spokes rotated by `turn`. */
function spokedWheel(g: Art, cx: number, cy: number, r: number, turn = 0): void {
  const gold = goldGradient(g, cy - r, cy + r);
  setStroke(g, gold, 0.5);
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = turn + (i * TAU) / 8;
    g.moveTo(cx + Math.cos(a) * r * 0.18, cy + Math.sin(a) * r * 0.18);
    g.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
  }
  g.stroke();
  circle(g, cx, cy, r * 0.84);
  g.stroke();
  setStroke(g, gold, 1);
  circle(g, cx, cy, r);
  g.stroke();
  circle(g, cx, cy, r * 0.18);
  g.stroke();
}

// ───────────────────────────── VI · The Lovers ─────────────────────────────

/** A slender trunk flaring into roots at the ground line. */
function trunk(g: Art, x: number, top: number, ground: number): void {
  g.beginPath();
  g.moveTo(x - 3.4, ground);
  g.quadraticCurveTo(x - 1.6, ground - 4, x - 1.4, ground - 12);
  g.lineTo(x - 1, top);
  g.lineTo(x + 1, top);
  g.lineTo(x + 1.4, ground - 12);
  g.quadraticCurveTo(x + 1.6, ground - 4, x + 3.4, ground);
  setFill(g, PAL.night1);
  g.fill();
  setStroke(g, goldGradient(g, top, ground), 0.7);
  g.stroke();
}

const theLovers: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 74, 60);

  // The angel: great wings rising behind a radiant sun.
  const sy = -44;
  glow(g, 0, sy, 38, PAL.goldHi, 0.3);
  mirrorX(g, 0, () => {
    g.save();
    g.translate(6, sy + 3);
    wing(g, 20, 17, 9, 19);
    g.restore();
  });
  setFill(g, PAL.night1);
  circle(g, 0, sy, 11.5);
  g.fill();
  setFill(g, goldGradient(g, sy - 16, sy + 16));
  starPath(g, 0, sy, 16, 10, 16);
  g.fill();
  setFill(g, PAL.night1);
  setStroke(g, PAL.goldHi, 0.45);
  circle(g, 0, sy, 8.2);
  g.fill();
  g.stroke();
  setFill(g, goldGradient(g, sy - 5.4, sy + 5.4));
  circle(g, 0, sy, 5.4);
  g.fill();
  sparkle(g, 0, sy, 3.2, PAL.white);

  // The cloud the angel rises from, and the blessing that falls from it.
  setStroke(g, accent, 0.6);
  scallopPath(g, -18, 18, -24.5, 4, -3);
  g.stroke();
  setStroke(g, accent, 0.5, 0.7);
  scallopPath(g, -27, 27, -20.5, 6, -2.6);
  g.stroke();
  setStroke(g, PAL.gold, 0.4, 0.5);
  g.beginPath();
  for (let k = -3; k <= 3; k++) {
    g.moveTo(k * 4.2, -16.5);
    g.lineTo(k * 6.4, -7);
  }
  g.stroke();
  g.globalAlpha = 1;

  const ground = 44;
  const tx = 29;

  // The mountain between the pair.
  peak(g, 0, 0, ground, 15, goldGradient(g, 0, ground));

  // Tree of Knowledge (left): a round fruiting crown, the serpent coiled about its trunk.
  trunk(g, -tx, 13, ground);
  const turns = 2.25;
  serpent(
    g,
    (t) => [-tx + 4.4 * Math.sin(t * TAU * turns), ground - 2 - 26 * t],
    1.5,
    accent,
    (t) => Math.cos(t * TAU * turns) < 0 && Math.abs(Math.sin(t * TAU * turns)) < 0.45,
  );
  setStroke(g, goldGradient(g, -12, 15), 0.7);
  const lobes: Array<[number, number, number]> = [
    [0, -3.5, 7.5], [-8, 2, 6.2], [8, 2, 6.2], [-5.5, 8.6, 5.6], [5.5, 8.6, 5.6], [0, 5.5, 6],
  ];
  for (const [dx, y, r] of lobes) {
    setFill(g, PAL.night1);
    circle(g, -tx + dx, y, r);
    g.fill();
    g.stroke();
  }
  const apples: Pt[] = [[0, -4], [-7.4, 2.4], [7.4, 2.4], [-3.6, 8.8], [3.6, 8.8]];
  for (const [dx, y] of apples) {
    glow(g, -tx + dx, y, 3.6, PAL.rose, 0.4);
    setFill(g, PAL.rose);
    circle(g, -tx + dx, y, 1.5);
    g.fill();
  }

  // Tree of Flames (right): twelve flames, one for each sign.
  trunk(g, tx, 17, ground);
  const rows: Array<[number, number, number]> = [[12, 3, 7.5], [5.5, 4, 7], [-1, 3, 7], [-7.2, 2, 7]];
  setStroke(g, PAL.gold, 0.5);
  g.beginPath();
  for (const dx of [-7.5, 0, 7.5]) {
    g.moveTo(tx, 18);
    g.quadraticCurveTo(tx + dx * 0.9, 17.5, tx + dx, 12.5);
  }
  g.stroke();
  for (const [y, n, gap] of rows) {
    for (let i = 0; i < n; i++) {
      const x = tx + (i - (n - 1) / 2) * gap;
      glow(g, x, y - 2.6, 5, PAL.goldHi, 0.28);
      setFill(g, PAL.goldHi);
      flamePath(g, x, y, 6.4);
      g.fill();
      setFill(g, PAL.white, 0.9);
      flamePath(g, x, y - 0.5, 3.2);
      g.fill();
    }
  }
  g.globalAlpha = 1;

  setStroke(g, PAL.gold, 0.45, 0.8);
  g.beginPath();
  g.moveTo(-46, ground + 1.6);
  g.quadraticCurveTo(0, ground - 1.6, 46, ground + 1.6);
  g.stroke();
  g.globalAlpha = 1;

  // Two linked rings: the union of the pair (each passes over the other once).
  const ry = 57;
  const rr = 6.2;
  const off = 3.6;
  const cross = Math.acos(off / rr);
  const ringGold = goldGradient(g, ry - rr, ry + rr);
  glow(g, 0, ry, 16, PAL.goldHi, 0.18);
  setStroke(g, ringGold, 1.3);
  circle(g, -off, ry, rr);
  g.stroke();
  setStroke(g, PAL.night1, 2.6);
  g.beginPath();
  g.arc(off, ry, rr, Math.PI - cross - 0.34, Math.PI - cross + 0.34);
  g.stroke();
  setStroke(g, ringGold, 1.3);
  circle(g, off, ry, rr);
  g.stroke();
  setStroke(g, PAL.night1, 2.6);
  g.beginPath();
  g.arc(-off, ry, rr, -cross - 0.34, -cross + 0.34);
  g.stroke();
  setStroke(g, ringGold, 1.3);
  g.beginPath();
  g.arc(-off, ry, rr, -cross - 0.5, -cross + 0.5);
  g.stroke();
  sparkle(g, -17, ry, 1.6, PAL.white, 0.85);
  sparkle(g, 17, ry, 1.6, PAL.white, 0.85);
};

// ───────────────────────────── VII · The Chariot ─────────────────────────────

/** Crenellated wall top from x0 to x1 (merlons rise above `y`). */
function battlementPath(g: Art, x0: number, x1: number, y: number, n: number, rise = 2): void {
  const step = (x1 - x0) / (n * 2 - 1);
  g.moveTo(x0, y);
  for (let i = 0; i < n * 2 - 1; i++) {
    const top = i % 2 === 0 ? y - rise : y;
    g.lineTo(x0 + i * step, top);
    g.lineTo(x0 + (i + 1) * step, top);
  }
  g.lineTo(x1, y);
}

const theChariot: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 66, 50);

  mirrorX(g, 0, () => {
    // City walls behind: two towers and a curtain wall.
    setStroke(g, PAL.goldLo, 0.45, 0.95);
    g.beginPath();
    battlementPath(g, 25, 46, -19, 5);
    battlementPath(g, 27.5, 32.5, -26, 2, 1.6);
    battlementPath(g, 37.5, 44.5, -30, 3, 1.6);
    for (const [x, top] of [[27.5, -26], [32.5, -26], [37.5, -30], [44.5, -30]] as const) {
      g.moveTo(x, top);
      g.lineTo(x, -10);
    }
    g.stroke();

    // The river the chariot has crossed.
    setStroke(g, accent, 0.5, 0.85);
    for (let j = 0; j < 3; j++) {
      g.globalAlpha = 0.85 - j * 0.2;
      g.beginPath();
      for (let i = 0; i <= 22; i++) {
        const x = 24 + i;
        const y = -6 + j * 3.6 + Math.sin(i * 0.9 + j * 1.3) * 0.9;
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.stroke();
    }
    g.globalAlpha = 1;

    spokedWheel(g, 29, 26, 12.5, Math.PI / 8);
  });

  // Canopy of stars on its posts.
  const cy = -54;
  g.beginPath();
  g.moveTo(-26, cy);
  g.quadraticCurveTo(0, cy - 24, 26, cy);
  const step = 52 / 6;
  for (let i = 0; i < 6; i++) g.quadraticCurveTo(26 - (i + 0.5) * step, cy + 5.4, 26 - (i + 1) * step, cy);
  setFill(g, accent, 0.16);
  g.fill();
  setStroke(g, accent, 0.55, 0.95);
  g.stroke();
  setStroke(g, goldGradient(g, cy - 12, cy), 0.9);
  g.beginPath();
  g.moveTo(-26, cy);
  g.quadraticCurveTo(0, cy - 24, 26, cy);
  g.stroke();
  setFill(g, PAL.gold);
  circle(g, 0, cy - 12.6, 1.1);
  g.fill();
  const canopyStars: Array<[number, number, number]> = [
    [0, cy - 6.4, 2.1], [-10, cy - 4.2, 1.5], [10, cy - 4.2, 1.5], [-18.5, cy - 1.2, 1.1], [18.5, cy - 1.2, 1.1],
  ];
  for (const [x, y, r] of canopyStars) sparkle(g, x, y, r, PAL.white);
  mirrorX(g, 0, () => {
    setStroke(g, goldGradient(g, cy, 0), 0.5);
    setFill(g, PAL.gold, 0.25);
    g.beginPath();
    g.rect(21.2, cy + 1, 1.6, -cy - 1);
    g.fill();
    g.globalAlpha = 1;
    g.stroke();
  });

  // The starry crown of the (unseen) charioteer.
  const star = -43.4;
  glow(g, 0, star, 13, PAL.goldHi, 0.4);
  setFill(g, PAL.goldHi);
  starPath(g, 0, star, 4.8, 1.8, 8);
  g.fill();
  setFill(g, PAL.gold, 0.3);
  setStroke(g, goldGradient(g, -37, -26), 0.8);
  g.beginPath();
  g.moveTo(-7, -26);
  g.lineTo(-8.4, -35);
  g.lineTo(-4.2, -30.6);
  g.lineTo(0, -37);
  g.lineTo(4.2, -30.6);
  g.lineTo(8.4, -35);
  g.lineTo(7, -26);
  g.closePath();
  g.fill();
  g.globalAlpha = 1;
  g.stroke();
  g.beginPath();
  g.moveTo(-7.3, -28.4);
  g.lineTo(7.3, -28.4);
  g.stroke();

  // Armoured shoulders with lunar epaulettes and the square of earth on the breast.
  g.beginPath();
  g.moveTo(-15, 0);
  g.lineTo(-12.5, -15);
  g.bezierCurveTo(-8, -17.5, -5, -18, -3.6, -21);
  g.quadraticCurveTo(0, -18.4, 3.6, -21);
  g.bezierCurveTo(5, -18, 8, -17.5, 12.5, -15);
  g.lineTo(15, 0);
  setFill(g, PAL.night1);
  g.fill();
  setStroke(g, goldGradient(g, -21, 0), 0.8);
  g.stroke();
  setStroke(g, PAL.goldHi, 0.5);
  g.strokeRect(-2.6, -12.4, 5.2, 5.2);
  mirrorX(g, 0, () => {
    glow(g, 13, -17, 6, PAL.white, 0.3);
    setFill(g, PAL.white, 0.95);
    crescentPath(g, 13, -17.4, 3.6, 0.36, rad(-62));
    g.fill();
  });
  g.globalAlpha = 1;

  // The cubic car bearing the winged sun disc.
  const cube = goldGradient(g, 0, 40);
  setFill(g, PAL.night1);
  g.fillRect(-20, 0, 40, 40);
  setStroke(g, cube, 1.1);
  g.strokeRect(-20, 0, 40, 40);
  setStroke(g, cube, 0.4, 0.8);
  g.strokeRect(-17.6, 2.4, 35.2, 35.2);
  g.globalAlpha = 1;
  mirrorX(g, 0, () => {
    g.save();
    g.translate(4.2, 12);
    wing(g, 6, 1.2, 5, 6.4, false, 0.5);
    g.restore();
  });
  glow(g, 0, 11.5, 9, PAL.goldHi, 0.3);
  setFill(g, PAL.night1);
  circle(g, 0, 11.5, 4.8);
  g.fill();
  setStroke(g, PAL.goldHi, 0.45);
  g.stroke();
  setFill(g, goldGradient(g, 8, 15));
  circle(g, 0, 11.5, 3.2);
  g.fill();
  setStroke(g, cube, 0.6);
  polygonPath(g, 0, 28, 5, 4);
  g.stroke();
  setFill(g, PAL.gold);
  circle(g, 0, 28, 1.1);
  g.fill();

  // The two sphinxes, dark and light, drawing apart.
  const base = 63;
  for (const light of [false, true]) {
    g.save();
    g.translate(light ? 24.5 : -24.5, base);
    g.scale(light ? 0.8 : -0.8, 0.8);
    sphinx(g, light);
    g.restore();
  }
  setStroke(g, PAL.gold, 0.45, 0.8);
  g.beginPath();
  g.moveTo(-46, base + 0.8);
  g.lineTo(46, base + 0.8);
  g.stroke();
  g.globalAlpha = 1;
};

// ───────────────────────────── VIII · Strength ─────────────────────────────

/** One lock of the mane in polar form around (cx, cy); `deg` is measured clockwise from straight up. */
function manePath(g: Art, cx: number, cy: number, deg: number, r0: number, r1: number, half: number, lean: number): void {
  const p = (r: number, d: number): Pt => [cx + r * Math.sin(rad(d)), cy - r * Math.cos(rad(d))];
  const mid = r0 + (r1 - r0) * 0.58;
  g.beginPath();
  g.moveTo(...p(r0, deg - half));
  g.quadraticCurveTo(...p(mid, deg - half * 1.05), ...p(r1, deg + lean));
  g.quadraticCurveTo(...p(mid, deg + half * 1.3), ...p(r0, deg + half));
}

/** A stylised rose: five overlapping petals around a furled heart. */
function rose(g: Art, x: number, y: number, r: number, color: string, turn = 0): void {
  glow(g, x, y, r * 2, color, 0.22);
  g.save();
  g.translate(x, y);
  g.rotate(turn);
  g.lineWidth = 0.35;
  g.strokeStyle = color;
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5 - Math.PI / 2;
    circle(g, Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, r * 0.58);
    setFill(g, PAL.night1);
    g.fill();
    setFill(g, color, 0.5);
    g.fill();
    g.globalAlpha = 1;
    g.stroke();
  }
  setFill(g, color);
  circle(g, 0, 0, r * 0.46);
  g.fill();
  setStroke(g, PAL.night0, 0.35, 0.85);
  g.beginPath();
  g.arc(0, 0, r * 0.3, 0.4, 4.6);
  g.arc(r * 0.05, 0, r * 0.13, 4.6, 8.6);
  g.stroke();
  g.restore();
}

/** Leaf with its stem end at (x, y), pointing along `angle`. Uses the current fill and stroke. */
function leaf(g: Art, x: number, y: number, angle: number, len: number): void {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.45, -len * 0.36, len, 0);
  g.quadraticCurveTo(len * 0.45, len * 0.36, 0, 0);
  g.fill();
  g.stroke();
  g.restore();
}

const strength: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 138, 70);

  // The lemniscate: patient, endless spirit.
  const ly = -57;
  glow(g, 0, ly, 24, PAL.goldHi, 0.3);
  g.beginPath();
  for (let i = 0; i <= 96; i++) {
    const t = (i / 96) * TAU;
    const d = 1 + Math.sin(t) ** 2;
    const x = (16 * Math.cos(t)) / d;
    const y = ly + (20 * Math.sin(t) * Math.cos(t)) / d;
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  g.closePath();
  setStroke(g, goldGradient(g, ly - 7, ly + 7), 1.5);
  g.stroke();
  sparkle(g, 0, ly, 2.4, PAL.white);

  // The lion: a sun-like mane around a calm mask.
  const hy = -3;
  glow(g, 0, hy, 34, PAL.goldHi, 0.2);
  const maneGold = goldGradient(g, hy - 25, hy + 25);
  mirrorX(g, 0, () => {
    for (let d = 10; d < 180; d += 20) {
      manePath(g, 0, hy, d, 12.5, 24.5, 10.5, 5);
      setFill(g, PAL.night1);
      g.fill();
      setFill(g, maneGold, 0.2);
      g.fill();
      setStroke(g, maneGold, 0.7);
      g.stroke();
    }
    for (let d = 20; d < 180; d += 20) {
      manePath(g, 0, hy, d, 10, 18.5, 10, 4);
      setFill(g, PAL.night1);
      g.fill();
      setFill(g, maneGold, 0.5);
      g.fill();
      setStroke(g, PAL.goldHi, 0.45);
      g.stroke();
    }
    // Ear
    setFill(g, PAL.night1);
    setStroke(g, maneGold, 0.7);
    circle(g, 9, hy - 10.4, 3.4);
    g.fill();
    g.stroke();
    circle(g, 9, hy - 10.4, 1.6);
    g.stroke();
  });
  // Beard lock on the axis
  manePath(g, 0, hy, 180, 10, 21, 12, 0);
  setFill(g, PAL.night1);
  g.fill();
  setFill(g, maneGold, 0.5);
  g.fill();
  setStroke(g, PAL.goldHi, 0.45);
  g.stroke();

  // Mask: brow and bridge, nose, closed eyes — power at rest.
  g.beginPath();
  g.moveTo(0, hy - 11.5);
  g.bezierCurveTo(5, hy - 12, 9.6, hy - 10, 11, hy - 5.4);
  g.bezierCurveTo(12.2, hy - 1.4, 10.6, hy + 3.2, 7.6, hy + 6.6);
  g.bezierCurveTo(5.6, hy + 9.6, 2.8, hy + 11.6, 0, hy + 11.6);
  g.bezierCurveTo(-2.8, hy + 11.6, -5.6, hy + 9.6, -7.6, hy + 6.6);
  g.bezierCurveTo(-10.6, hy + 3.2, -12.2, hy - 1.4, -11, hy - 5.4);
  g.bezierCurveTo(-9.6, hy - 10, -5, hy - 12, 0, hy - 11.5);
  setFill(g, PAL.night1);
  g.fill();
  setStroke(g, maneGold, 0.9);
  g.stroke();
  mirrorX(g, 0, () => {
    setStroke(g, PAL.gold, 0.7);
    g.beginPath();
    g.moveTo(8.4, hy - 5.6);
    g.bezierCurveTo(6.4, hy - 8.4, 3, hy - 7.8, 2.2, hy - 4);
    g.lineTo(2.8, hy + 2.4);
    g.moveTo(0, hy + 8);
    g.bezierCurveTo(1.5, hy + 10, 4.6, hy + 10, 5.6, hy + 7.8);
    g.stroke();
    setStroke(g, PAL.goldHi, 0.7);
    g.beginPath();
    g.moveTo(9, hy - 3.4);
    g.lineTo(7.8, hy - 2.4);
    g.quadraticCurveTo(5.8, hy - 0.4, 3.8, hy - 2);
    g.stroke();
    setFill(g, PAL.gold);
    for (const [x, y] of [[2.9, 7], [4.3, 6.2], [3.9, 8.2]] as const) {
      circle(g, x, hy + y, 0.3);
      g.fill();
    }
  });
  setFill(g, goldGradient(g, hy + 2, hy + 6.4));
  g.beginPath();
  g.moveTo(-3.5, hy + 2.3);
  g.lineTo(3.5, hy + 2.3);
  g.quadraticCurveTo(2.6, hy + 5.2, 0, hy + 6.3);
  g.quadraticCurveTo(-2.6, hy + 5.2, -3.5, hy + 2.3);
  g.fill();
  setStroke(g, PAL.gold, 0.7);
  g.beginPath();
  g.moveTo(0, hy + 6.3);
  g.lineTo(0, hy + 8);
  g.stroke();

  // The garland of roses that encircles and gentles him.
  const R = 34;
  const on = (phi: number): Pt => [R * Math.sin(rad(phi)), hy + R * Math.cos(rad(phi))];
  const roses: Array<[number, number]> = [[30, 4.3], [62, 4.1], [94, 3.9], [126, 3.6], [153, 2.5]];
  mirrorX(g, 0, () => {
    setStroke(g, PAL.gold, 0.55);
    g.beginPath();
    g.arc(0, hy, R, rad(84), rad(-63), true);
    g.stroke();
    setFill(g, PAL.gold, 0.22);
    g.lineWidth = 0.45;
    let side = 1;
    for (let phi = 14; phi <= 146; phi += 8) {
      if (roses.some(([at]) => Math.abs(at - phi) < 6)) continue;
      const [x, y] = on(phi);
      const tilt = rad(32) * side;
      leaf(g, x, y, Math.atan2(-Math.sin(rad(phi)), Math.cos(rad(phi))) + tilt, 6.6 - phi * 0.012);
      side = -side;
    }
    g.globalAlpha = 1;
    for (const [phi, r] of roses) {
      const [x, y] = on(phi);
      rose(g, x, y, r, accent, rad(phi));
    }
  });

  // The knot: a full-blown rose and two ribbon ends.
  mirrorX(g, 0, () => {
    const ribbon = new Path2D('M 1.5 35 C 7 38 15.5 39.5 16 46 C 16.4 52 8.5 51.5 10 58.5');
    setStroke(g, goldGradient(g, 35, 60), 2.4);
    g.stroke(ribbon);
    setStroke(g, PAL.night1, 1.5);
    g.stroke(ribbon);
    setStroke(g, PAL.gold, 0.45);
    g.beginPath();
    g.moveTo(8.8, 58.3);
    g.lineTo(9.2, 62);
    g.lineTo(10.2, 59.8);
    g.lineTo(11.8, 61.4);
    g.lineTo(11.2, 58.7);
    g.stroke();
  });
  rose(g, 0, hy + R, 5.8, accent);
};

// ───────────────────────────── IX · The Hermit ─────────────────────────────

const theHermit: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 112, 70);

  // Light cast into the darkness: rays that fade with distance from the star.
  const ly = -42;
  glow(g, 0, ly, 46, PAL.goldHi, 0.34);
  const fade = g.createRadialGradient(0, ly, 12, 0, ly, 46);
  fade.addColorStop(0, withAlpha(PAL.goldHi, 0.9));
  fade.addColorStop(1, withAlpha(PAL.goldHi, 0));
  setStroke(g, fade, 0.4);
  g.beginPath();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * TAU;
    const up = -Math.sin(a);
    if (up > Math.cos(rad(28))) continue; // hidden by the lantern's cap and ring
    const r = Math.min(i % 2 ? 30 : 44, up > 0 ? 24 / up : 99);
    g.moveTo(Math.cos(a) * 14, ly + Math.sin(a) * 14);
    g.lineTo(Math.cos(a) * r, ly + Math.sin(a) * r);
  }
  g.stroke();

  // Distant ranges, then the snowy summit the hermit has reached.
  peak(g, -33, 45, 68, 13, withAlpha(accent, 0.85));
  peak(g, 35, 51, 68, 11, withAlpha(accent, 0.85));
  peak(g, 0, 40, 68, 46, goldGradient(g, 40, 68));

  // The tall staff.
  setStroke(g, goldGradient(g, -36, 57), 1.5);
  g.beginPath();
  g.moveTo(26.2, -35);
  g.quadraticCurveTo(27.6, 10, 26.6, 56.5);
  g.stroke();
  setFill(g, PAL.gold);
  circle(g, 26.2, -36.4, 1.5);
  g.fill();

  // The hooded cloak: a quiet triangle whose face is a void.
  g.beginPath();
  g.moveTo(0, -17);
  g.bezierCurveTo(5, -11, 8.5, 0, 11, 12);
  g.bezierCurveTo(14, 24, 17.5, 36, 19.5, 45);
  g.lineTo(-19.5, 45);
  g.bezierCurveTo(-17.5, 36, -14, 24, -11, 12);
  g.bezierCurveTo(-8.5, 0, -5, -11, 0, -17);
  setFill(g, PAL.night1);
  g.fill();
  const lit = g.createLinearGradient(0, -17, 0, 22);
  lit.addColorStop(0, withAlpha(PAL.goldHi, 0.26));
  lit.addColorStop(1, withAlpha(PAL.goldHi, 0));
  setFill(g, lit);
  g.fill();
  setStroke(g, goldGradient(g, -17, 45), 0.8);
  g.stroke();
  setStroke(g, PAL.gold, 0.4, 0.65);
  g.beginPath();
  g.moveTo(0, 8);
  g.lineTo(0, 45);
  for (const s of [-1, 1]) {
    g.moveTo(s * 5.5, 10);
    g.quadraticCurveTo(s * 8, 28, s * 9.5, 45);
    g.moveTo(s * 9, 15);
    g.quadraticCurveTo(s * 13, 31, s * 15, 45);
  }
  g.stroke();
  g.beginPath();
  g.moveTo(0, -9.5);
  g.bezierCurveTo(4, -6, 5.6, 0, 5, 5);
  g.quadraticCurveTo(0, 9.5, -5, 5);
  g.bezierCurveTo(-5.6, 0, -4, -6, 0, -9.5);
  setFill(g, PAL.ink);
  g.fill();
  setStroke(g, PAL.goldHi, 0.5);
  g.stroke();

  // Sleeve reaching for the staff.
  g.beginPath();
  g.moveTo(9.5, 9);
  g.bezierCurveTo(15, 10, 21, 13, 28, 18);
  g.lineTo(25.4, 26.5);
  g.bezierCurveTo(21, 25, 16.5, 26, 14, 30);
  setFill(g, PAL.night1);
  g.fill();
  setStroke(g, goldGradient(g, 9, 30), 0.7);
  g.stroke();

  // The lantern and its six-pointed star.
  const frame = goldGradient(g, -66, -28);
  setStroke(g, frame, 0.8);
  circle(g, 0, -62.4, 2.8);
  g.stroke();
  g.beginPath();
  g.moveTo(-2.2, -59.6);
  g.quadraticCurveTo(-3.5, -54.5, -10, -52.6);
  g.lineTo(10, -52.6);
  g.quadraticCurveTo(3.5, -54.5, 2.2, -59.6);
  g.closePath();
  setFill(g, PAL.night1);
  g.fill();
  setFill(g, frame, 0.5);
  g.fill();
  g.globalAlpha = 1;
  g.stroke();
  g.beginPath();
  g.moveTo(-8.4, -52.6);
  g.lineTo(-6.6, -31.4);
  g.lineTo(6.6, -31.4);
  g.lineTo(8.4, -52.6);
  setFill(g, PAL.goldHi, 0.1);
  g.fill();
  g.globalAlpha = 1;
  g.stroke();
  g.beginPath();
  g.moveTo(-8.6, -31.4);
  g.lineTo(8.6, -31.4);
  g.lineTo(5.4, -28.4);
  g.lineTo(-5.4, -28.4);
  g.closePath();
  setFill(g, PAL.night1);
  g.fill();
  setFill(g, frame, 0.5);
  g.fill();
  g.globalAlpha = 1;
  g.stroke();
  glow(g, 0, ly, 14, PAL.white, 0.5);
  setStroke(g, PAL.white, 0.6);
  for (const turn of [-Math.PI / 2, Math.PI / 2]) {
    polygonPath(g, 0, ly, 6.4, 3, turn);
    setFill(g, PAL.goldHi, 0.3);
    g.fill();
    g.globalAlpha = 1;
    g.stroke();
  }
  sparkle(g, 0, ly, 2.6, PAL.white);
};

// ───────────────────────────── X · Wheel of Fortune ─────────────────────────────

/** One of the four fixed creatures: a small pair of wings around a head sign drawn by `head` (local units). */
function wingedSign(g: Art, x: number, y: number, head: () => void): void {
  g.save();
  g.translate(x, y);
  mirrorX(g, 0, () => {
    g.save();
    g.translate(2.4, 0.6);
    wing(g, 4.6, 2.6, 4, 5.8, false, 0.45);
    g.restore();
  });
  setFill(g, PAL.night1);
  setStroke(g, PAL.goldHi, 0.55);
  head();
  g.restore();
}

const wheelOfFortune: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -47, -69, 94, 138, 70);

  const wy = 1;
  const R = 27;
  const gold = goldGradient(g, wy - R, wy + R);
  glow(g, 0, wy, 44, PAL.goldHi, 0.22);

  // The serpent Typhon descending on the left.
  serpent(
    g,
    (t) => {
      const a = rad(230 - 104 * t);
      const r = R + 5.4 + 2 * Math.sin(t * TAU * 3);
      return [Math.cos(a) * r, wy + Math.sin(a) * r];
    },
    1.7,
    accent,
  );

  // Hermanubis rising on the right: a jackal-eared silhouette whose back follows the rim.
  const ri = R + 1.6;
  const a0 = rad(74);
  const a1 = rad(-20);
  const rim = (a: number, r: number): Pt => [Math.cos(a) * r, wy + Math.sin(a) * r];
  const [nx, ny] = rim(a1, ri);
  const head = (lx: number, lo: number): Pt => [
    nx + lx * Math.sin(a1) + lo * Math.cos(a1),
    ny - lx * Math.cos(a1) + lo * Math.sin(a1),
  ];
  g.beginPath();
  for (let i = 0; i <= 40; i++) {
    const [x, y] = rim(a0 + (a1 - a0) * (i / 40), ri);
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  }
  const profile: Pt[] = [
    [3.5, -0.4], [8, 0.6], [13.4, 1], [14.8, 2.3], [13.6, 3.6], [8.5, 6.3], [6, 8], [4.4, 14.6], [3.2, 8.6],
    [0.2, 15.2], [0, 7],
  ];
  for (const [lx, lo] of profile) g.lineTo(...head(lx, lo));
  for (let i = 40; i >= 0; i--) {
    const t = i / 40;
    g.lineTo(...rim(a0 + (a1 - a0) * t, ri + 0.5 + 6.3 * Math.sin((t * Math.PI) / 2) ** 0.9));
  }
  g.closePath();
  setFill(g, gold, 0.95);
  g.fill();
  setStroke(g, PAL.goldHi, 0.4);
  g.stroke();

  // The wheel: rim, ring of signs, eight spokes.
  setStroke(g, gold, 0.5);
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = rad(22.5 + i * 45);
    g.moveTo(...rim(a, 4.4));
    g.lineTo(...rim(a, R - 2.6));
  }
  g.stroke();
  for (const [r, w] of [[R, 1.3], [R - 2.6, 0.5], [18.4, 0.6], [8.6, 0.6], [4.4, 0.5]] as const) {
    setStroke(g, gold, w);
    circle(g, 0, wy, r);
    g.stroke();
  }
  setFill(g, gold);
  circle(g, 0, wy, 2.2);
  g.fill();
  for (let i = 0; i < 8; i++) {
    const [x, y] = rim(rad(i * 45), 21.4);
    setFill(g, PAL.goldHi, i % 2 ? 0.9 : 0.6);
    starPath(g, x, y, i % 2 ? 1.6 : 1, i % 2 ? 0.5 : 0.4, 4);
    g.fill();
  }
  g.globalAlpha = 1;

  // Alchemical signs in the inner ring: mercury above, sulphur right, water below, salt left.
  const sr = 13.5;
  setStroke(g, accent, 0.6);
  g.beginPath();
  g.arc(0, wy - sr - 0.2, 1.6, 0, TAU);
  g.moveTo(1.7, wy - sr - 3.5);
  g.arc(0, wy - sr - 3.5, 1.7, 0, Math.PI);
  g.moveTo(0, wy - sr + 1.4);
  g.lineTo(0, wy - sr + 4);
  g.moveTo(-1.3, wy - sr + 2.7);
  g.lineTo(1.3, wy - sr + 2.7);
  g.moveTo(sr, wy - 3.6);
  g.lineTo(sr + 2.3, wy + 0.2);
  g.lineTo(sr - 2.3, wy + 0.2);
  g.closePath();
  g.moveTo(sr, wy + 0.2);
  g.lineTo(sr, wy + 3.6);
  g.moveTo(sr - 1.4, wy + 2);
  g.lineTo(sr + 1.4, wy + 2);
  for (const dy of [-1.1, 1.1]) {
    g.moveTo(-3, wy + sr + dy + 0.7);
    for (let i = 1; i <= 4; i++) g.lineTo(-3 + i * 1.5, wy + sr + dy + (i % 2 ? -0.7 : 0.7));
  }
  g.moveTo(-sr + 2.4, wy);
  g.arc(-sr, wy, 2.4, 0, TAU);
  g.moveTo(-sr - 2.4, wy);
  g.lineTo(-sr + 2.4, wy);
  g.stroke();

  // The sphinx enthroned at the top with its sword.
  g.save();
  g.translate(5, wy - R - 6);
  g.rotate(rad(-24));
  setFill(g, goldGradient(g, -20, 0));
  g.beginPath();
  g.moveTo(0, -20);
  g.lineTo(0.9, -17.4);
  g.lineTo(0.7, -3);
  g.lineTo(-0.7, -3);
  g.lineTo(-0.9, -17.4);
  g.closePath();
  g.fill();
  setStroke(g, PAL.gold, 0.9);
  g.beginPath();
  g.moveTo(-2.6, -3);
  g.lineTo(2.6, -3);
  g.moveTo(0, -3);
  g.lineTo(0, 1);
  g.stroke();
  g.restore();
  g.save();
  g.translate(-1.3, wy - R - 0.6);
  g.scale(0.52, 0.52);
  sphinx(g, true);
  g.restore();

  // The four fixed signs in the corners: angel, eagle, bull, lion.
  wingedSign(g, -33, -58, () => {
    circle(g, 0, 0, 2.1);
    g.fill();
    g.stroke();
    g.beginPath();
    g.ellipse(0, -3.6, 2.3, 0.75, 0, 0, TAU);
    g.moveTo(-2.8, 4.6);
    g.quadraticCurveTo(0, 1, 2.8, 4.6);
    g.stroke();
  });
  wingedSign(g, 33, -58, () => {
    circle(g, 0, 0, 2.1);
    g.fill();
    g.stroke();
    setFill(g, PAL.goldHi);
    g.beginPath();
    g.moveTo(-1.5, -1.1);
    g.quadraticCurveTo(-4.6, -0.6, -4.2, 1.8);
    g.lineTo(-1.6, 1);
    g.closePath();
    g.fill();
    g.beginPath();
    for (const dx of [-1.5, 0, 1.5]) {
      g.moveTo(0, 2.2);
      g.lineTo(dx, 5.4);
    }
    g.stroke();
  });
  wingedSign(g, -33, 59, () => {
    g.beginPath();
    g.moveTo(-2.1, -1.6);
    g.lineTo(2.1, -1.6);
    g.lineTo(1.4, 2.3);
    g.quadraticCurveTo(0, 3.2, -1.4, 2.3);
    g.closePath();
    g.fill();
    g.stroke();
    g.beginPath();
    for (const s of [-1, 1]) {
      g.moveTo(s * 2, -1.4);
      g.bezierCurveTo(s * 4.4, -1.6, s * 4.8, -3.6, s * 3.4, -5.2);
    }
    g.stroke();
  });
  wingedSign(g, 33, 59, () => {
    starPath(g, 0, 0, 3.8, 2.5, 10);
    g.fill();
    g.stroke();
    setFill(g, PAL.goldHi);
    circle(g, 0, 0, 1.5);
    g.fill();
  });
};

export const M06_10: Record<string, EmblemPainter> = {
  'major-06': theLovers,
  'major-07': theChariot,
  'major-08': strength,
  'major-09': theHermit,
  'major-10': wheelOfFortune,
};
