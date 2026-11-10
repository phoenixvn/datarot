/** Card back. PLACEHOLDER implementation — replaced by the art pass. */
import { PAL, goldGradient, roundRectPath, starPath, type Art } from './kit';

export function paintBack(g: Art, w: number, h: number): void {
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, PAL.night2);
  bg.addColorStop(1, PAL.night0);
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  const m = w * 0.055;
  g.strokeStyle = goldGradient(g, 0, h);
  g.lineWidth = w * 0.006;
  roundRectPath(g, m, m, w - m * 2, h - m * 2, w * 0.04);
  g.stroke();
  g.fillStyle = PAL.gold;
  starPath(g, w / 2, h / 2, w * 0.16, w * 0.06, 8);
  g.fill();
}
