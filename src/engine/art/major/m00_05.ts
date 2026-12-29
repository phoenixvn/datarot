/**
 * Major Arcana emblems 0–V (The Fool … The Hierophant). Keys are card ids.
 * Style reference: `major-17` in m17_21.ts — gold engraving on night, one accent colour, a focal symbol in the
 * upper two thirds and a quieter supporting motif below.
 */
import {
  PAL, circle, crescentPath, glow, goldGradient, mirrorX, rays, roundRectPath, setFill, setStroke, sparkle,
  starDust, starPath, withAlpha,
  type Art, type EmblemPainter,
} from '../kit';

type Pt = readonly [number, number];

// ───────────────────────────── shared motifs ─────────────────────────────

/** Vertical fade of one colour between two alphas: a partial fill that gives line art body yet stays dark. */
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

function line(g: Art, x0: number, y0: number, x1: number, y1: number): void {
  g.beginPath();
  g.moveTo(x0, y0);
  g.lineTo(x1, y1);
  g.stroke();
}

/** Opaque night under a shape, then a translucent tint: lets a foreground object hide what lies behind it. */
function solid(g: Art, path: Path2D, tint: string | CanvasGradient): void {
  setFill(g, PAL.night0);
  g.fill(path);
  setFill(g, tint);
  g.fill(path);
}

/** Small pointed leaf growing from (x, y) in direction `rotation`. */
function leaf(g: Art, x: number, y: number, len: number, rotation: number, color: string): void {
  g.save();
  g.translate(x, y);
  g.rotate(rotation);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.5, -len * 0.36, len, 0);
  g.quadraticCurveTo(len * 0.5, len * 0.36, 0, 0);
  setFill(g, color, 0.22);
  g.fill();
  setStroke(g, color, 0.4, 0.95);
  g.stroke();
  g.restore();
}

/** Engraved rose seen from above: five petals around a spiral heart. */
function rose(g: Art, x: number, y: number, r: number, color: string): void {
  setFill(g, PAL.night0);
  circle(g, x, y, r);
  g.fill();
  setFill(g, color, 0.2);
  g.fill();
  setStroke(g, color, Math.max(0.35, r * 0.12));
  g.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    const px = x + Math.cos(a) * r * 0.42;
    const py = y + Math.sin(a) * r * 0.42;
    g.moveTo(px + Math.cos(a - 1.2) * r * 0.6, py + Math.sin(a - 1.2) * r * 0.6);
    g.arc(px, py, r * 0.6, a - 1.2, a + 1.2);
  }
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const a = t * Math.PI * 3.2;
    const rr = r * 0.44 * (1 - t * 0.8);
    if (i === 0) g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    else g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  g.stroke();
  g.globalAlpha = 1;
}

/** White lily in profile: three petals opening upward from (x, y); `size` is its height. */
function lily(g: Art, x: number, y: number, size: number): void {
  g.save();
  g.translate(x, y);
  g.scale(size, size);
  const petals = new Path2D(
    'M 0 0 C -0.3 -0.4 -0.2 -0.8 0 -1 C 0.2 -0.8 0.3 -0.4 0 0 Z ' +
      'M 0 0 C -0.2 -0.35 -0.45 -0.6 -0.74 -0.62 C -0.66 -0.4 -0.45 -0.12 0 0 Z ' +
      'M 0 0 C 0.2 -0.35 0.45 -0.6 0.74 -0.62 C 0.66 -0.4 0.45 -0.12 0 0 Z',
  );
  setFill(g, PAL.white, 0.28);
  g.fill(petals);
  setStroke(g, PAL.white, 0.5 / size, 0.95);
  g.stroke(petals);
  g.restore();
}

/** Pomegranate: a crowned fruit split open on its seeds (fertility, the hidden mysteries). */
function pomegranate(g: Art, x: number, y: number, r: number): void {
  setFill(g, PAL.night0);
  circle(g, x, y, r);
  g.fill();
  setFill(g, fade(g, PAL.gold, y - r, y + r, 0.08, 0.3));
  g.fill();
  setStroke(g, goldGradient(g, y - r * 1.6, y + r), Math.max(0.5, r * 0.14));
  g.stroke();
  polyPath(g, [
    [x - r * 0.38, y - r * 0.92], [x - r * 0.55, y - r * 1.5], [x - r * 0.18, y - r * 1.2], [x, y - r * 1.58],
    [x + r * 0.18, y - r * 1.2], [x + r * 0.55, y - r * 1.5], [x + r * 0.38, y - r * 0.92],
  ]);
  g.stroke();
  setStroke(g, PAL.gold, Math.max(0.3, r * 0.08), 0.9);
  g.beginPath();
  g.moveTo(x, y - r * 0.62);
  g.quadraticCurveTo(x - r * 0.66, y + r * 0.04, x, y + r * 0.7);
  g.quadraticCurveTo(x + r * 0.66, y + r * 0.04, x, y - r * 0.62);
  g.stroke();
  setFill(g, PAL.rose);
  for (const [sx, sy] of [[0, -0.28], [-0.16, 0.03], [0.16, 0.03], [0, 0.34]] as const) {
    circle(g, x + sx * r, y + sy * r, r * 0.11);
    g.fill();
  }
  g.globalAlpha = 1;
}

type PillarTone = 'dark' | 'light' | 'stone';

/** Temple pillar with a flared capital and a stepped base, shaded across its width like a cylinder. */
function pillar(g: Art, cx: number, top: number, bottom: number, hw: number, tone: PillarTone): void {
  const shaftTop = top + 8;
  const shaftBot = bottom - 6.5;
  const tw = hw * 0.86;
  const [edge, core] =
    tone === 'light'
      ? [withAlpha(PAL.ivory, 0.3), withAlpha(PAL.ivory, 0.9)]
      : tone === 'dark'
        ? [PAL.ink, PAL.plum]
        : [withAlpha(PAL.gold, 0.04), withAlpha(PAL.gold, 0.22)];
  const body = g.createLinearGradient(cx - hw, 0, cx + hw, 0);
  body.addColorStop(0, edge);
  body.addColorStop(0.42, core);
  body.addColorStop(1, edge);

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

  solid(g, parts, body);
  setStroke(g, tone === 'light' ? PAL.goldHi : goldGradient(g, top, bottom), 0.8);
  g.stroke(parts);
  setStroke(g, tone === 'light' ? PAL.goldLo : PAL.gold, 0.35, 0.6);
  for (const f of [-0.45, 0, 0.45]) line(g, cx + f * tw, shaftTop + 2, cx + f * hw, shaftBot - 2);
  g.globalAlpha = 1;
}

/** Mountain ridge: an outline over a fill that fades toward `base`, with a hairline facet under each peak. */
function ridge(g: Art, pts: readonly Pt[], base: number, color: string): void {
  const top = Math.min(...pts.map(([, y]) => y));
  const first = pts[0];
  const last = pts[pts.length - 1];
  polyPath(g, [...pts, [last[0], base], [first[0], base]], true);
  setFill(g, fade(g, color, top, base, 0.2, 0));
  g.fill();
  polyPath(g, pts);
  setStroke(g, color, 0.7, 0.95);
  g.stroke();
  setStroke(g, color, 0.35, 0.7);
  g.beginPath();
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    if (y < pts[i - 1][1] && y < pts[i + 1][1]) {
      const d = base - y;
      g.moveTo(x, y);
      g.lineTo(x - d * 0.08, y + d * 0.3);
      g.lineTo(x + d * 0.05, y + d * 0.55);
    }
  }
  g.stroke();
  g.globalAlpha = 1;
}

/** Ram's head seen from the front (Aries): a wedge face between two horns that spiral outward. */
function ramHead(g: Art, x: number, y: number, s: number): void {
  setStroke(g, PAL.gold, s * 0.24);
  mirrorX(g, x, () => {
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const a = -0.5 - t * Math.PI * 2.9;
      const r = s * (1.05 - 0.8 * t);
      const px = x - s * 1.15 + Math.cos(a) * r;
      const py = y + s * 0.15 + Math.sin(a) * r;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
  });
  const face = new Path2D();
  face.moveTo(x - s * 0.5, y - s * 0.45);
  face.quadraticCurveTo(x, y - s * 0.8, x + s * 0.5, y - s * 0.45);
  face.lineTo(x + s * 0.22, y + s);
  face.quadraticCurveTo(x, y + s * 1.3, x - s * 0.22, y + s);
  face.closePath();
  solid(g, face, fade(g, PAL.gold, y - s, y + s, 0.45, 0.15));
  setStroke(g, PAL.goldHi, s * 0.2);
  g.stroke(face);
}

/** A stalk of ripe wheat from its foot to its tip, bowed sideways by `bend`; the upper part carries the ear. */
function wheat(g: Art, x0: number, y0: number, x1: number, y1: number, bend: number): void {
  const cx = (x0 + x1) / 2 + bend;
  const cy = (y0 + y1) / 2;
  setStroke(g, PAL.gold, 0.5);
  g.beginPath();
  g.moveTo(x0, y0);
  g.quadraticCurveTo(cx, cy, x1, y1);
  g.stroke();
  setFill(g, PAL.goldHi);
  for (let i = 0; i <= 6; i++) {
    const t = 0.58 + i * 0.07;
    const u = 1 - t;
    const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const ang = Math.atan2(2 * u * (cy - y0) + 2 * t * (y1 - cy), 2 * u * (cx - x0) + 2 * t * (x1 - cx));
    // Grains sit in pairs and splay toward the tip; the last one crowns the ear.
    for (const side of i === 6 ? [0] : [-1, 1]) {
      g.beginPath();
      g.ellipse(
        px - Math.sin(ang) * side * 0.95, py + Math.cos(ang) * side * 0.95,
        1.75, 0.72, ang + side * 0.5, 0, Math.PI * 2,
      );
      g.fill();
    }
  }
}

// ───────────────────────────── 0 · The Fool ─────────────────────────────

const theFool: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -46, -68, 92, 92, 70);

  // The sun at the traveller's back, high in the corner.
  const sx = -25;
  const sy = -45;
  glow(g, sx, sy, 34, PAL.goldHi, 0.38);
  setStroke(g, goldGradient(g, sy - 20, sy + 20), 0.45);
  rays(g, sx, sy, 12, 20, 24, Math.PI / 24, 0.5);
  setFill(g, goldGradient(g, sy - 17, sy + 17));
  starPath(g, sx, sy, 17, 10, 12);
  g.fill();
  const disc = g.createRadialGradient(sx, sy, 0, sx, sy, 8.4);
  disc.addColorStop(0, PAL.white);
  disc.addColorStop(0.55, PAL.goldHi);
  disc.addColorStop(1, PAL.gold);
  setFill(g, PAL.night1);
  circle(g, sx, sy, 9.4);
  g.fill();
  setFill(g, disc);
  circle(g, sx, sy, 8.4);
  g.fill();

  // Far, cold peaks across the abyss.
  ridge(g, [[5, 68], [14, 53], [18, 58], [28, 41], [34, 51], [39, 46], [46, 58]], 68, accent);

  // The cliff: solid ground that ends in thin air.
  const brink = 'M -46 31 C -38 28 -30 30.5 -21 28 C -13 26 -4 27.5 5 25.5 L 9.5 27 L 4 32 L 6 39 L 1 45 L 3 53 L -3 60 L -1.5 68';
  setFill(g, fade(g, PAL.gold, 25, 68, 0.26, 0.02));
  g.fill(new Path2D(`${brink} L -46 68 Z`));
  setStroke(g, goldGradient(g, 25, 68), 1);
  g.stroke(new Path2D(brink));
  setStroke(g, PAL.gold, 0.4, 0.7);
  g.stroke(new Path2D(
    'M -4 27 L -7 36 L -3 43 L -6 51 M -19 28.5 L -22 40 L -18 49 L -21 62 M -34 29.5 L -37 43 L -33 55 ' +
      'M -12 41 L -16 47 M -28 38 L -25 46 M -10 56 L -13 63',
  ));
  setFill(g, PAL.gold, 0.8);
  for (const [px, py, pr] of [[8.5, 33, 0.55], [10, 39.5, 0.45], [8, 46, 0.35]] as const) {
    circle(g, px, py, pr);
    g.fill();
  }
  g.globalAlpha = 1;

  // A white rose blooming at the very edge: innocence.
  setStroke(g, PAL.gold, 0.5);
  g.beginPath();
  g.moveTo(-10, 27.5);
  g.quadraticCurveTo(-11.5, 21, -9, 15.5);
  g.stroke();
  leaf(g, -10.7, 23, 4.2, -2.6, PAL.gold);
  leaf(g, -10.5, 20.5, 4.2, -0.5, PAL.gold);
  glow(g, -8.6, 12.5, 9, PAL.white, 0.3);
  rose(g, -8.6, 12.5, 4.2, PAL.white);

  // The leap: a dotted arc from the brink into open sky, a feather drifting beneath it.
  setStroke(g, PAL.goldHi, 0.5, 0.8);
  g.setLineDash([0.1, 2.4]);
  g.beginPath();
  g.moveTo(12, 22.5);
  g.quadraticCurveTo(22, 2, 39, -6);
  g.stroke();
  g.setLineDash([]);
  g.globalAlpha = 1;
  sparkle(g, 41, -7.5, 2.4, PAL.white);

  g.save();
  g.translate(28, 13);
  g.rotate(-0.7);
  const vane = new Path2D('M -8 0 C -5 -5 6 -5.4 12 0 C 6 3.6 -4 4 -8 0 Z');
  setFill(g, accent, 0.16);
  g.fill(vane);
  setStroke(g, accent, 0.55);
  g.stroke(vane);
  g.beginPath();
  g.moveTo(-12.5, 0.6);
  g.quadraticCurveTo(0, -0.8, 12, 0);
  g.stroke();
  setStroke(g, accent, 0.3, 0.8);
  g.beginPath();
  for (let i = 0; i < 7; i++) {
    const bx = -6 + i * 2.5;
    g.moveTo(bx, -0.2);
    g.lineTo(bx + 2, -3.4 + Math.abs(i - 3) * 0.35);
    g.moveTo(bx, -0.2);
    g.lineTo(bx + 2, 2.4 - Math.abs(i - 3) * 0.25);
  }
  g.stroke();
  g.restore();

  // The bindle: a staff with all one owns knotted at its end.
  setStroke(g, goldGradient(g, -39, 7), 1.5);
  line(g, -29, 7, 22, -39);
  circle(g, -29, 7, 1.3);
  setFill(g, PAL.gold);
  g.fill();
  const pouch = new Path2D('M 15 -31.5 C 8.5 -29 4.5 -21 7 -15.5 C 9.5 -10.5 20.5 -10.5 23 -15.5 C 25.5 -21 21.5 -29 15 -31.5 Z');
  solid(g, pouch, fade(g, PAL.gold, -31, -11, 0.1, 0.4));
  setStroke(g, goldGradient(g, -32, -11), 0.9);
  g.stroke(pouch);
  setStroke(g, PAL.gold, 0.4, 0.75);
  g.stroke(new Path2D('M 15 -31 C 13 -26 11 -22 10.5 -16.5 M 15 -31 C 17 -26 19 -22 19.5 -16.5'));
  g.globalAlpha = 1;
  const ears = new Path2D(
    'M 14 -33.4 C 11 -37.5 8 -38.6 5.8 -37 C 8 -35 11 -33.6 14 -33.4 Z ' +
      'M 16.2 -33 C 19.5 -33.6 22.6 -31.6 24 -28.4 C 21 -29 18 -30.4 16.2 -33 Z',
  );
  solid(g, ears, withAlpha(PAL.gold, 0.3));
  setStroke(g, PAL.gold, 0.6);
  g.stroke(ears);
  setFill(g, PAL.goldHi);
  g.beginPath();
  g.ellipse(15, -32.6, 2.1, 1.5, -0.75, 0, Math.PI * 2);
  g.fill();
  starPath(g, 15, -19.5, 2.6, 0.8, 4);
  g.fill();
};

// ───────────────────────────── I · The Magician ─────────────────────────────

/** A flowering vine bowed from y = `ends` at the sides to `ends + rise` in the middle. */
function garland(g: Art, ends: number, rise: number, flowers: ReadonlyArray<'rose' | 'lily'>): void {
  const at = (u: number): Pt => [41 * u, ends + rise * (1 - u * u)];
  setStroke(g, PAL.gold, 0.5);
  g.beginPath();
  for (let i = 0; i <= 40; i++) {
    const [x, y] = at(-1 + i / 20);
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.stroke();
  for (let i = 0; i <= 28; i++) {
    const u = -0.98 + i * 0.07;
    const [x, y] = at(u);
    const tangent = Math.atan2(-2 * rise * u, 41);
    leaf(g, x, y, 3.6, tangent + (i % 2 === 0 ? -0.9 : 0.9) + (u > 0 ? Math.PI : 0), PAL.gold);
  }
  flowers.forEach((kind, i) => {
    const [x, y] = at(flowers.length === 1 ? 0 : -0.84 + (1.68 * i) / (flowers.length - 1));
    if (kind === 'rose') rose(g, x, y, 3.7, PAL.rose);
    else lily(g, x, y + 1, 9);
  });
}

const theMagician: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -44, -52, 88, 76, 60);

  // A bower of roses above; roses and lilies in the garden below (desire and pure intent).
  garland(g, -55, -9.5, ['rose', 'rose', 'rose', 'rose', 'rose']);
  garland(g, 56, 8.5, ['rose', 'lily', 'rose', 'lily', 'rose']);

  // The lemniscate: infinity hovering where a head would be.
  const ly = -44;
  glow(g, 0, ly, 28, accent, 0.3);
  const lemniscate = (a: number): void => {
    g.beginPath();
    for (let i = 0; i <= 96; i++) {
      const t = (i / 96) * Math.PI * 2;
      const d = 1 + Math.sin(t) ** 2;
      const x = (a * Math.cos(t)) / d;
      const y = ly + (a * 1.3 * Math.sin(t) * Math.cos(t)) / d;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
  };
  setStroke(g, accent, 0.45, 0.75);
  lemniscate(21);
  g.stroke();
  setStroke(g, goldGradient(g, ly - 8, ly + 8), 1.5);
  lemniscate(17.5);
  g.stroke();
  sparkle(g, 0, ly, 2.2, PAL.white);

  // The wand raised between heaven and earth: "as above, so below".
  setStroke(g, accent, 0.4, 0.6);
  g.beginPath();
  g.moveTo(0, -29);
  g.bezierCurveTo(-15, -17, -15, 3, 0, 15);
  g.bezierCurveTo(15, 3, 15, -17, 0, -29);
  g.stroke();
  g.globalAlpha = 1;
  glow(g, 0, -32, 12, PAL.white, 0.4);
  glow(g, 0, 18, 9, accent, 0.35);
  setStroke(g, PAL.goldHi, 0.4);
  rays(g, 0, -32, 4.6, 7.6, 12, Math.PI / 12, 0.5);
  setFill(g, goldGradient(g, -28, 14));
  roundRectPath(g, -1.3, -28, 2.6, 42, 1.3);
  g.fill();
  setFill(g, PAL.goldHi);
  g.fillRect(-2.1, -19.5, 4.2, 1.4);
  g.fillRect(-2.1, 4.1, 4.2, 1.4);
  setFill(g, PAL.white);
  g.fill(new Path2D('M 0 -35.5 Q 2 -31 0 -28 Q -2 -31 0 -35.5 Z M 0 21.5 Q 2 17 0 14 Q -2 17 0 21.5 Z'));

  // The altar and the four tools laid out on it.
  const ty = 27;
  roundRectPath(g, -40, ty, 80, 4.6, 1.2);
  setFill(g, fade(g, PAL.gold, ty, ty + 5, 0.45, 0.14));
  g.fill();
  setStroke(g, goldGradient(g, ty, ty + 24), 0.9);
  g.stroke();
  setStroke(g, PAL.gold, 0.5, 0.9);
  polyPath(g, [[-35, ty + 4.6], [-35, ty + 8.5], [35, ty + 8.5], [35, ty + 4.6]]);
  g.stroke();
  g.beginPath();
  g.moveTo(-27.4, ty + 19);
  g.bezierCurveTo(-22, ty + 9.5, 22, ty + 9.5, 27.4, ty + 19);
  g.stroke();
  setStroke(g, goldGradient(g, ty, ty + 24), 0.8);
  mirrorX(g, 0, () => {
    polyPath(g, [[-33, ty + 8.5], [-32, ty + 20], [-34.5, ty + 23], [-25.5, ty + 23], [-28, ty + 20], [-27, ty + 8.5]]);
    g.stroke();
  });

  // Cup
  const bowl = new Path2D('M -32.5 13 C -32.5 21 -30 23.5 -27 23.5 C -24 23.5 -21.5 21 -21.5 13 Z');
  g.fillStyle = fade(g, PAL.gold, 13, 24, 0.08, 0.4);
  g.fill(bowl);
  setStroke(g, goldGradient(g, 12, ty), 0.8);
  g.stroke(bowl);
  g.stroke(new Path2D(`M -27 23.5 L -27 25.2 M -31 ${ty} Q -27 23.4 -23 ${ty}`));
  // Pentacle
  circle(g, -9.5, ty - 6.6, 6.2);
  g.stroke();
  setStroke(g, PAL.goldHi, 0.45);
  g.beginPath();
  for (let i = 0; i <= 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 4) / 5;
    const px = -9.5 + Math.cos(a) * 5.4;
    const py = ty - 6.6 + Math.sin(a) * 5.4;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.stroke();
  // Sword
  const blade = new Path2D('M 9.5 9 L 10.9 12.5 L 10.9 21 L 8.1 21 L 8.1 12.5 Z');
  g.fillStyle = fade(g, PAL.goldHi, 9, 21, 0.7, 0.2);
  g.fill(blade);
  setStroke(g, goldGradient(g, 9, ty), 0.6);
  g.stroke(blade);
  g.lineWidth = 1.1;
  line(g, 5.4, 21.5, 13.6, 21.5);
  line(g, 9.5, 21.5, 9.5, 25);
  setFill(g, PAL.gold);
  circle(g, 9.5, 25.8, 1.15);
  g.fill();
  // Wand
  setStroke(g, goldGradient(g, 9, ty), 1.3);
  line(g, 26, ty - 0.6, 28, 11);
  leaf(g, 28, 11, 4, -1.9, PAL.gold);
  leaf(g, 27.8, 12.5, 4, -0.5, PAL.gold);
  leaf(g, 27.2, 17, 3.4, -2.7, PAL.gold);
};

// ───────────────────────────── II · The High Priestess ─────────────────────────────

const theHighPriestess: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -46, -68, 92, 40, 50);

  // Boaz and Jachin: the dark pillar and the light.
  pillar(g, -36, -48, 50, 5, 'dark');
  pillar(g, 36, -48, 50, 5, 'light');

  // The veil of the temple hung between them.
  const veil = new Path2D();
  veil.moveTo(-27, -37);
  veil.lineTo(27, -37);
  veil.lineTo(27, 26);
  for (let i = 0; i < 5; i++) veil.quadraticCurveTo(21.6 - i * 10.8, 31.5, 16.2 - i * 10.8, 26);
  veil.closePath();
  setFill(g, fade(g, accent, -37, 30, 0.16, 0.04));
  g.fill(veil);
  setStroke(g, accent, 0.35, 0.3);
  for (let i = 1; i < 10; i++) line(g, -27 + i * 5.4, -36, -27 + i * 5.4, i % 2 === 0 ? 26 : 28.6);
  setStroke(g, accent, 0.6, 0.9);
  g.stroke(veil);
  setStroke(g, goldGradient(g, -38, -36), 1.2);
  line(g, -30, -37, 30, -37);

  // Pomegranates woven into it.
  for (const [px, py] of [[-18, -26], [-18.5, -5], [-18, 16]] as const) {
    mirrorX(g, 0, () => {
      leaf(g, px - 1, py + 4.6, 4.4, 2.3, accent);
      leaf(g, px + 1, py + 4.6, 4.4, 0.84, accent);
      pomegranate(g, px, py, 4.7);
    });
  }

  // The triple moon: waxing, full, waning.
  const my = -56;
  glow(g, 0, my, 22, PAL.silver, 0.32);
  const moon = g.createRadialGradient(-2, my - 2, 0, 0, my, 7.2);
  moon.addColorStop(0, PAL.white);
  moon.addColorStop(1, PAL.silver);
  setFill(g, moon);
  circle(g, 0, my, 7.2);
  g.fill();
  setFill(g, PAL.white);
  crescentPath(g, 15.2, my, 6.6, 0.3, 0);
  g.fill();
  crescentPath(g, -15.2, my, 6.6, 0.3, Math.PI);
  g.fill();

  // The equal-armed cross: balance of the four directions.
  const cy = -16;
  glow(g, 0, cy, 17, PAL.goldHi, 0.3);
  const cross: Pt[] = [];
  for (let q = 0; q < 4; q++) {
    const cos = Math.round(Math.cos((q * Math.PI) / 2));
    const sin = Math.round(Math.sin((q * Math.PI) / 2));
    // One arm (pointing up before rotation): inner corner, flared tip, inner corner.
    for (const [ax, ay] of [[-1.5, -1.5], [-2.5, -9], [2.5, -9], [1.5, -1.5]] as const) {
      cross.push([ax * cos - ay * sin, cy + ax * sin + ay * cos]);
    }
  }
  setFill(g, goldGradient(g, cy - 9, cy + 9));
  polyPath(g, cross, true);
  g.fill();

  // The scroll of the law, half unrolled.
  const sy = 11;
  setFill(g, PAL.night0);
  g.fillRect(-10.5, sy - 4, 21, 8);
  setFill(g, fade(g, PAL.ivory, sy - 4, sy + 4, 0.34, 0.12));
  g.fillRect(-10.5, sy - 4, 21, 8);
  setStroke(g, PAL.gold, 0.6);
  line(g, -10.5, sy - 4, 10.5, sy - 4);
  line(g, -10.5, sy + 4, 10.5, sy + 4);
  setStroke(g, PAL.goldHi, 0.35, 0.7);
  line(g, -6.5, sy - 1.3, 6.5, sy - 1.3);
  line(g, -6.5, sy + 1.3, 3.5, sy + 1.3);
  g.globalAlpha = 1;
  mirrorX(g, 0, () => {
    const roll = new Path2D();
    roll.roundRect(-13.8, sy - 5.6, 3.8, 11.2, 1.9);
    solid(g, roll, fade(g, PAL.gold, sy - 5.6, sy + 5.6, 0.5, 0.15));
    setStroke(g, PAL.gold, 0.7);
    g.stroke(roll);
  });

  // The crescent at her feet, resting on still water.
  for (let i = 0; i < 4; i++) {
    setStroke(g, accent, 0.5, 0.85 - i * 0.17);
    g.beginPath();
    g.ellipse(0, 57.5 + i * 1.8, 11 + i * 9, 1.3 + i, 0, 0, Math.PI * 2);
    g.stroke();
  }
  g.globalAlpha = 1;
  glow(g, 0, 50, 16, PAL.goldHi, 0.22);
  crescentPath(g, 0, 43, 12.5, 0.3, -Math.PI / 2);
  setFill(g, goldGradient(g, 38, 56));
  g.fill();
};

// ───────────────────────────── III · The Empress ─────────────────────────────

const theEmpress: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -46, -68, 92, 60, 60);

  // Crown of twelve stars: the zodiac, the turning year.
  setStroke(g, PAL.gold, 0.35, 0.5);
  g.beginPath();
  g.arc(0, -18, 41, -Math.PI / 2 - 1.18, -Math.PI / 2 + 1.18);
  g.stroke();
  g.globalAlpha = 1;
  for (let i = 0; i < 12; i++) {
    const a = ((-66 + i * 12) * Math.PI) / 180;
    const x = 41 * Math.sin(a);
    const y = -18 - 41 * Math.cos(a);
    const r = 3.3 - Math.abs(a) * 0.5;
    glow(g, x, y, r * 2.4, PAL.goldHi, 0.28);
    setFill(g, PAL.goldHi);
    starPath(g, x, y, r, r * 0.5, 6);
    g.fill();
  }

  // Sheaves of ripe wheat on either side.
  mirrorX(g, 0, () => {
    const tips: Pt[] = [[-43, 1], [-38, -8], [-32, -12], [-26, -9], [-21, -1]];
    tips.forEach(([tx, ty], i) => {
      wheat(g, -30, 40, tx, ty, (i - 2) * -1.2);
      setStroke(g, PAL.gold, 0.5);
      line(g, -30, 40, -38 + i * 4, 62);
    });
    setStroke(g, PAL.goldHi, 0.9);
    line(g, -33, 39, -27, 39);
    line(g, -32.6, 41.2, -27.4, 41.2);
  });

  // The heart-shaped shield bearing the sign of Venus.
  const heart = new Path2D('M 0 -31 C -4 -42 -24 -43 -24 -27 C -24 -12 -8 -2 0 10 C 8 -2 24 -12 24 -27 C 24 -43 4 -42 0 -31 Z');
  glow(g, 0, -18, 34, PAL.goldHi, 0.2);
  solid(g, heart, fade(g, PAL.gold, -40, 10, 0.24, 0.03));
  setStroke(g, goldGradient(g, -40, 10), 1.4);
  g.stroke(heart);
  g.save();
  g.translate(0, -19);
  g.scale(0.84, 0.84);
  g.translate(0, 19);
  setStroke(g, PAL.gold, 0.5, 0.8);
  g.stroke(heart);
  g.restore();
  setStroke(g, PAL.goldHi, 1.5);
  circle(g, 0, -25.5, 5.6);
  g.stroke();
  line(g, 0, -19.9, 0, -5);
  line(g, -4.6, -11.5, 4.6, -11.5);

  // The stream of living water falling from the heart into a pool.
  setStroke(g, PAL.gold, 0.6);
  line(g, -6, 34.5, 6, 34.5);
  for (let i = -2; i <= 2; i++) {
    setStroke(g, accent, 0.55, 0.95);
    g.beginPath();
    g.moveTo(i * 1.1, 13);
    g.bezierCurveTo(i * 1.6, 20, i * 1.5, 28, i * 1.9, 34);
    g.moveTo(i * 2.2, 35.5);
    g.bezierCurveTo(i * 3.2, 42, i * 3.2, 50, i * 3.6, 56);
    g.stroke();
  }
  for (let i = 0; i < 4; i++) {
    setStroke(g, accent, 0.5, 0.9 - i * 0.17);
    g.beginPath();
    g.ellipse(0, 58 + i * 1.9, 6 + i * 4.4, 1.2 + i * 0.9, 0, 0, Math.PI * 2);
    g.stroke();
  }
  g.globalAlpha = 1;
  sparkle(g, 0, 57.5, 1.7, PAL.white, 0.9);

  // Pomegranates: fruitfulness.
  mirrorX(g, 0, () => {
    leaf(g, -15.5, 18.6, 5, -2.5, accent);
    leaf(g, -14.5, 18.6, 5, -0.64, accent);
    pomegranate(g, -15, 25.5, 5.2);
  });
};

// ───────────────────────────── IV · The Emperor ─────────────────────────────

const theEmperor: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -46, -68, 92, 60, 50);

  // Bare peaks behind the throne: an unyielding realm.
  mirrorX(g, 0, () => ridge(g, [[-46, 26], [-43, 6], [-40, 12], [-34, -27], [-29, -9], [-25, -17], [-18, -2]], 46, accent));

  // The cubic stone throne.
  const stone = new Path2D();
  stone.rect(-22, -45, 44, 4);
  stone.rect(-19, -41, 38, 57);
  stone.rect(-19, 16, 38, 28);
  for (const s of [-1, 1]) {
    stone.rect(s * 25 - 6, 2, 12, 42);
    stone.rect(s * 25.5 - 7.5, -1, 15, 3);
  }
  stone.rect(-38, 44, 76, 7);
  stone.rect(-44, 51, 88, 7);
  solid(g, stone, fade(g, PAL.gold, -45, 58, 0.03, 0.14));
  setStroke(g, goldGradient(g, -45, 58), 0.9);
  g.stroke(stone);
  setStroke(g, PAL.gold, 0.4, 0.65);
  g.strokeRect(-15, -36.5, 30, 48.5);
  g.strokeRect(-12.5, 23, 25, 17);
  polyPath(g, [[0, 26], [5.5, 31.5], [0, 37], [-5.5, 31.5]], true);
  g.stroke();
  line(g, -19, 20, 19, 20);
  line(g, -44, 61.5, 44, 61.5);
  g.globalAlpha = 0.35;
  line(g, -36, 64.5, 36, 64.5);
  g.globalAlpha = 1;

  // Ram's heads: Aries, the will that leads.
  ramHead(g, -21.5, -50, 3.7);
  ramHead(g, 21.5, -50, 3.7);
  ramHead(g, -25, 12, 2.5);
  ramHead(g, 25, 12, 2.5);

  // The severe crown.
  const crown: Pt[] = [
    [-10, -52], [-10, -62.5], [-6.6, -58], [-5, -65], [-2.3, -58.6], [0, -68], [2.3, -58.6], [5, -65], [6.6, -58], [10, -62.5], [10, -52],
  ];
  glow(g, 0, -58, 16, PAL.goldHi, 0.25);
  polyPath(g, crown, true);
  setFill(g, fade(g, PAL.gold, -68, -52, 0.15, 0.5));
  g.fill();
  setStroke(g, goldGradient(g, -68, -52), 0.9);
  g.stroke();
  line(g, -10, -56.2, 10, -56.2);
  setFill(g, accent);
  polyPath(g, [[0, -55.6], [1.5, -54.1], [0, -52.6], [-1.5, -54.1]], true);
  g.fill();

  // The ankh sceptre (life) and the orb (dominion) resting on the seat.
  setStroke(g, goldGradient(g, -32, 16), 1.5);
  g.beginPath();
  g.ellipse(-7.5, -26.5, 3.3, 4.7, 0, 0, Math.PI * 2);
  g.stroke();
  line(g, -13.5, -20.2, -1.5, -20.2);
  line(g, -7.5, -21.8, -7.5, 15);
  const ox = 8;
  const oy = 8.4;
  glow(g, ox, oy, 12, PAL.goldHi, 0.2);
  circle(g, ox, oy, 7);
  setFill(g, fade(g, PAL.gold, oy - 7, oy + 7, 0.1, 0.4));
  g.fill();
  setStroke(g, goldGradient(g, oy - 16, oy + 7), 0.9);
  g.stroke();
  g.beginPath();
  g.ellipse(ox, oy, 7, 1.9, 0, 0, Math.PI);
  g.moveTo(ox, oy - 7);
  g.lineTo(ox, oy + 1.9);
  g.stroke();
  g.lineWidth = 1.2;
  line(g, ox, oy - 7, ox, oy - 15.5);
  line(g, ox - 3, oy - 12, ox + 3, oy - 12);
};

// ───────────────────────────── V · The Hierophant ─────────────────────────────

/** One of the keys of the kingdom, drawn along +x: bow at the left end, toothed bit at the right. */
function key(g: Art, len: number): void {
  const h = len / 2;
  setStroke(g, PAL.gold, 1.5);
  line(g, -h + 4.6, 0, h, 0);
  circle(g, -h, 0, 4.6);
  g.stroke();
  setStroke(g, PAL.goldHi, 0.5);
  circle(g, -h, 0, 2.3);
  g.stroke();
  setStroke(g, PAL.goldHi, 0.9);
  line(g, -h + 7.4, -1.8, -h + 7.4, 1.8);
  line(g, -h + 9.6, -1.5, -h + 9.6, 1.5);
  const bit: Pt[] = [[h - 9, 0], [h - 9, 6.4], [h - 6.4, 6.4], [h - 6.4, 3.6], [h - 4.4, 3.6], [h - 4.4, 6.4], [h - 1.6, 6.4], [h - 1.6, 0]];
  polyPath(g, bit, true);
  setFill(g, PAL.gold, 0.35);
  g.fill();
  setStroke(g, PAL.gold, 0.8);
  g.stroke();
}

const theHierophant: EmblemPainter = (g, { rng, accent }) => {
  starDust(g, rng, -46, -68, 92, 70, 50);

  // Two pillars of the temple: law and liberty.
  pillar(g, -37, -46, 52, 4.6, 'stone');
  pillar(g, 37, -46, 52, 4.6, 'stone');

  // Blessing radiating from the triple cross.
  glow(g, 0, -20, 28, PAL.goldHi, 0.28);
  setStroke(g, accent, 0.4, 0.75);
  g.beginPath();
  for (const side of [0, Math.PI]) {
    for (let i = -4; i <= 4; i++) {
      const a = side + i * 0.17;
      const r1 = i % 2 === 0 ? 27 : 22;
      g.moveTo(Math.cos(a) * 15, -20 + Math.sin(a) * 15);
      g.lineTo(Math.cos(a) * r1, -20 + Math.sin(a) * r1);
    }
  }
  g.stroke();
  g.globalAlpha = 1;

  // The triple (papal) cross.
  const cross = new Path2D();
  cross.moveTo(-1.3, -35);
  cross.lineTo(1.3, -35);
  cross.lineTo(1.3, 27);
  cross.lineTo(0, 31);
  cross.lineTo(-1.3, 27);
  cross.closePath();
  for (const [by, hw] of [[-29, 5.5], [-20, 8.5], [-11, 11.5]] as const) {
    cross.roundRect(-hw, by - 1.3, hw * 2, 2.6, 1.3);
  }
  setFill(g, goldGradient(g, -36, 31));
  g.fill(cross);
  circle(g, 0, -36, 1.8);
  g.fill();

  // The triple crown with its lappets.
  const ty = -43;
  mirrorX(g, 0, () => {
    const lappet = new Path2D(`M -5.5 ${ty} C -8 ${ty + 3} -9.5 ${ty + 5} -11.5 ${ty + 8.5} L -8.4 ${ty + 9.6} C -7 ${ty + 6} -5 ${ty + 3} -3 ${ty} Z`);
    setFill(g, PAL.gold, 0.3);
    g.fill(lappet);
    setStroke(g, PAL.gold, 0.5, 1);
    g.stroke(lappet);
  });
  const dome = new Path2D(`M -8.6 ${ty} C -9.2 ${ty - 10} -5 ${ty - 18} 0 ${ty - 19.5} C 5 ${ty - 18} 9.2 ${ty - 10} 8.6 ${ty} Z`);
  solid(g, dome, fade(g, PAL.gold, ty - 20, ty, 0.35, 0.1));
  setStroke(g, goldGradient(g, ty - 20, ty), 0.8);
  g.stroke(dome);
  setFill(g, goldGradient(g, ty - 20, ty + 2));
  for (const [by, hw, teeth] of [[ty - 1, 9.4, 5], [ty - 7.4, 8, 4], [ty - 13.6, 5.6, 3]] as const) {
    g.fillRect(-hw, by - 1, hw * 2, 2.2);
    g.beginPath();
    for (let i = 0; i < teeth; i++) {
      const x = -hw + ((i + 0.5) * hw * 2) / teeth;
      g.moveTo(x - 1.2, by - 0.9);
      g.lineTo(x, by - 3.2);
      g.lineTo(x + 1.2, by - 0.9);
    }
    g.fill();
  }
  circle(g, 0, ty - 20.6, 1.5);
  g.fill();
  setStroke(g, PAL.goldHi, 0.8);
  line(g, 0, ty - 22, 0, ty - 25.4);
  line(g, -1.7, ty - 23.8, 1.7, ty - 23.8);

  // The crossed keys, bound by a cord.
  mirrorX(g, 0, () => {
    g.save();
    g.translate(0, 45);
    g.rotate(-Math.PI / 4);
    key(g, 40);
    g.restore();
  });
  setStroke(g, accent, 0.7);
  g.beginPath();
  g.ellipse(0, 45, 3.4, 1.5, 0, 0, Math.PI * 2);
  g.moveTo(-1.5, 46.3);
  g.quadraticCurveTo(-3.5, 52, -2.4, 58);
  g.moveTo(1.5, 46.3);
  g.quadraticCurveTo(3.5, 52, 2.4, 58);
  g.stroke();
  setFill(g, accent);
  for (const s of [-1, 1]) {
    polyPath(g, [[s * 2.4, 57.5], [s * 2.4 - 1.3, 62], [s * 2.4 + 1.3, 62]], true);
    g.fill();
  }
};

export const M00_05: Record<string, EmblemPainter> = {
  'major-00': theFool,
  'major-01': theMagician,
  'major-02': theHighPriestess,
  'major-03': theEmpress,
  'major-04': theEmperor,
  'major-05': theHierophant,
};
