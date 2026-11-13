/**
 * Card back — one design for all 78 cards, EXACTLY symmetric under a 180° turn so a reversed card cannot be
 * told apart face-down. Every element is mirror-symmetric on both axes or drawn as a pair through the centre,
 * and every gradient is centred on the card (no "lit from above" gold here).
 *
 * Reading, centre outward: an eight-pointed star in a zodiac dial that shines as a sun, cradled between two
 * crescent moons inside a mandorla (the almond gate between worlds), on a quilted lattice of fine stars.
 */
import { PAL, circle, crescentPath, glow, sparkle, starPath, withAlpha, type Art } from './kit';
import { FRAME, paintBorder, withFrameSpace, type FramePen } from './frame';

const { W } = FRAME;
const CX = W / 2;

// Mandorla: the lens shared by two circles of radius LENS_R whose centres sit LENS_D either side of the axis.
const LENS_HALF_W = 388;
const LENS_HALF_H = 736;
const LENS_R = (LENS_HALF_W ** 2 + LENS_HALF_H ** 2) / (2 * LENS_HALF_W);
const LENS_D = LENS_R - LENS_HALF_W;

// Medallion radii
const DIAL_OUT = 300;
const DIAL_IN = 240;
const STAR_LONG = 216;
const STAR_SHORT = 150;
const STAR_VALLEY = 50;

/** Diagonal pitch of the star lattice (stars and seed dots alternate row by row). */
const LATTICE = 62;

/** Draw something and its image under a half-turn about the card centre. */
function halfTurnPair(g: Art, H: number, draw: () => void): void {
  draw();
  g.save();
  g.translate(W, H);
  g.rotate(Math.PI);
  draw();
  g.restore();
}

/** Gold that is brightest at the heart of the card and deepens toward the rim. */
function centredGold(g: Art, H: number): CanvasGradient {
  const gold = g.createRadialGradient(CX, H / 2, 0, CX, H / 2, Math.hypot(CX, H / 2));
  gold.addColorStop(0, PAL.goldHi);
  gold.addColorStop(0.42, PAL.gold);
  gold.addColorStop(1, PAL.goldLo);
  return gold;
}

function paintNight(g: Art, H: number): void {
  g.fillStyle = PAL.night0;
  g.fillRect(0, 0, W, H);
  const haze = g.createRadialGradient(CX, H / 2, 0, CX, H / 2, Math.hypot(CX, H / 2));
  haze.addColorStop(0, withAlpha(PAL.night2, 0.8));
  haze.addColorStop(0.5, withAlpha(PAL.night1, 0.85));
  haze.addColorStop(1, withAlpha(PAL.night1, 0));
  g.fillStyle = haze;
  g.fillRect(0, 0, W, H);
}

// ───────────────────────────── mandorla & lattice ─────────────────────────────

/** Lens outline, shrunk inward by `inset` (a true parallel curve: same centres, smaller radius). */
function lensPath(g: Art, cy: number, inset = 0): void {
  const r = LENS_R - inset;
  const sweep = Math.acos(LENS_D / r);
  g.beginPath();
  g.arc(CX + LENS_D, cy, r, Math.PI - sweep, Math.PI + sweep);
  g.arc(CX - LENS_D, cy, r, -sweep, sweep);
  g.closePath();
}

function insideLens(x: number, y: number, cy: number, margin: number): boolean {
  const r = LENS_R + margin;
  return Math.hypot(x - CX - LENS_D, y - cy) < r && Math.hypot(x - CX + LENS_D, y - cy) < r;
}

/** Quilted sky in the four spandrels: faint diagonals with a star or a seed at every crossing. */
function paintLattice(g: Art, H: number, pen: FramePen): void {
  const cy = H / 2;
  const pad = FRAME.inner + 34;

  g.save();
  // Clip to the panel minus the mandorla.
  g.beginPath();
  g.rect(pad, pad, W - pad * 2, H - pad * 2);
  const r = LENS_R + 26;
  const sweep = Math.acos(LENS_D / r);
  g.moveTo(CX, cy + Math.sin(sweep) * r);
  g.arc(CX + LENS_D, cy, r, Math.PI - sweep, Math.PI + sweep);
  g.arc(CX - LENS_D, cy, r, -sweep, sweep);
  g.closePath();
  g.clip('evenodd');

  const reach = Math.ceil((CX + cy) / (LATTICE * 2));
  g.lineWidth = pen.hair * 0.8;
  g.globalAlpha = 0.2;
  g.beginPath();
  for (let k = -reach; k <= reach; k++) {
    const off = k * LATTICE * 2;
    g.moveTo(CX + off - cy, 0);
    g.lineTo(CX + off + cy, H);
    g.moveTo(CX + off + cy, 0);
    g.lineTo(CX + off - cy, H);
  }
  g.stroke();
  g.globalAlpha = 1;
  g.restore();

  const cols = Math.ceil(CX / LATTICE);
  const rows = Math.ceil(cy / LATTICE);
  const keepOut = FRAME.notch + 78;
  for (let j = -rows; j <= rows; j++) {
    for (let i = -cols; i <= cols; i++) {
      if ((i + j) % 2 !== 0) continue;
      const x = CX + i * LATTICE;
      const y = cy + j * LATTICE;
      const ex = CX - Math.abs(x - CX);
      const ey = cy - Math.abs(y - cy);
      if (ex < pad + 22 || ey < pad + 22) continue;
      if (Math.hypot(ex - FRAME.inner, ey - FRAME.inner) < keepOut) continue;
      if (insideLens(x, y, cy, 44)) continue;
      if (j % 2 === 0) {
        starPath(g, x, y, 12, 3, 4);
        g.fill();
      } else {
        circle(g, x, y, 2.6);
        g.fill();
      }
    }
  }
}

function paintMandorla(g: Art, H: number, pen: FramePen): void {
  const cy = H / 2;
  g.lineWidth = pen.line;
  lensPath(g, cy);
  g.stroke();
  g.lineWidth = pen.hair;
  lensPath(g, cy, 15);
  g.stroke();
}

/** In each tip of the mandorla: a crescent with its horns raised to a small star — the moon answering the sun. */
function paintMoons(g: Art, H: number, pen: FramePen): void {
  const cy = H / 2;
  halfTurnPair(g, H, () => {
    const my = cy - 452;
    crescentPath(g, CX, my, 56, 0.3, -Math.PI / 2);
    g.globalAlpha = 0.9;
    g.fill();
    g.globalAlpha = 1;

    starPath(g, CX, my - 112, 24, 6.5, 4);
    g.fill();
    starPath(g, CX, my - 112, 12, 4.5, 4, -Math.PI / 4);
    g.fill();
    circle(g, CX, my - 188, 4);
    g.fill();
    circle(g, CX, my - 222, 2.6);
    g.fill();

    // Attendant stars either side of the moon
    for (const side of [-1, 1]) {
      starPath(g, CX + side * 128, my + 34, 11, 3, 4);
      g.fill();
      circle(g, CX + side * 84, my - 78, 2.6);
      g.fill();
    }
    g.lineWidth = pen.hair;
  });
}

// ───────────────────────────── medallion ─────────────────────────────

/** Sun rays, then the zodiac dial: twelve house ticks with finer degree marks between them. */
function paintDial(g: Art, cy: number, pen: FramePen): void {
  const spoke = (a: number, r0: number, r1: number): void => {
    g.moveTo(CX + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    g.lineTo(CX + Math.cos(a) * r1, cy + Math.sin(a) * r1);
  };

  g.lineWidth = pen.hair;
  g.beginPath();
  for (let i = 0; i < 48; i++) spoke((i * Math.PI) / 24, DIAL_OUT + 12, DIAL_OUT + (i % 2 === 0 ? 40 : 24));
  g.stroke();

  g.lineWidth = pen.line;
  circle(g, CX, cy, DIAL_OUT);
  g.stroke();
  g.lineWidth = pen.hair;
  circle(g, CX, cy, DIAL_OUT - 15);
  g.stroke();
  circle(g, CX, cy, DIAL_IN);
  g.stroke();

  g.beginPath();
  for (let i = 0; i < 36; i++) if (i % 3 !== 0) spoke((i * Math.PI) / 18, DIAL_OUT - 33, DIAL_OUT - 15);
  g.stroke();
  g.lineWidth = pen.line;
  g.beginPath();
  for (let i = 0; i < 12; i++) spoke((i * Math.PI) / 6, DIAL_IN, DIAL_OUT - 15);
  g.stroke();
}

/** Eight-pointed star with engraved facets: the clockwise half of every point is gilded, the other left open. */
function paintStar(g: Art, cy: number, pen: FramePen): void {
  const vertex = (k: number): [number, number] => {
    const r = k % 2 === 1 ? STAR_VALLEY : k % 4 === 0 ? STAR_LONG : STAR_SHORT;
    const a = -Math.PI / 2 + (k * Math.PI) / 8;
    return [CX + Math.cos(a) * r, cy + Math.sin(a) * r];
  };

  g.beginPath();
  for (let k = 0; k < 16; k += 2) {
    g.moveTo(CX, cy);
    g.lineTo(...vertex(k));
    g.lineTo(...vertex(k + 1));
    g.closePath();
  }
  g.fill();

  g.lineWidth = pen.hair;
  g.beginPath();
  for (let k = 0; k < 16; k++) g.lineTo(...vertex(k));
  g.closePath();
  g.stroke();
}

function paintMedallion(g: Art, H: number, pen: FramePen): void {
  const cy = H / 2;
  glow(g, CX, cy, DIAL_OUT + 110, PAL.goldHi, 0.14);
  paintDial(g, cy, pen);
  paintStar(g, cy, pen);

  // Heart: a still point of night holding one bright spark.
  g.save();
  g.fillStyle = PAL.night1;
  circle(g, CX, cy, 34);
  g.fill();
  g.restore();
  g.lineWidth = pen.hair;
  circle(g, CX, cy, 34);
  g.stroke();
  sparkle(g, CX, cy, 24, PAL.white);
}

export function paintBack(g: Art, w: number, h: number): void {
  withFrameSpace(g, w, h, (H, pen) => {
    paintNight(g, H);
    const gold = centredGold(g, H);
    paintBorder(g, H, pen, { gold, rich: true });
    g.strokeStyle = gold;
    g.fillStyle = gold;
    paintLattice(g, H, pen);
    paintMandorla(g, H, pen);
    paintMoons(g, H, pen);
    paintMedallion(g, H, pen);
  });
}
