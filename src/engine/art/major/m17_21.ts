/**
 * Major Arcana emblems XVII–XXI. Keys are card ids.
 * `major-17` (The Star) is the STYLE EXEMPLAR for the whole deck: gold engraving, one accent colour,
 * a clear focal symbol in the upper two thirds, a quieter supporting motif below, fine star dust.
 */
import {
  PAL, circle, glow, goldGradient, mirrorX, rays, setFill, setStroke, sparkle, starDust, starPath,
  type EmblemPainter,
} from '../kit';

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

export const M17_21: Record<string, EmblemPainter> = {
  'major-17': theStar,
};
