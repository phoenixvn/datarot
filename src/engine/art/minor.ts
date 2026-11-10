/** Minor Arcana emblems (pips and courts). PLACEHOLDER implementation — replaced by the art pass. */
import { FONT, PAL, label, type EmblemPainter } from './kit';

export const paintMinorEmblem: EmblemPainter = (g, { card, accent }) => {
  g.strokeStyle = accent;
  g.lineWidth = 0.8;
  g.beginPath();
  g.arc(0, 0, 30, 0, Math.PI * 2);
  g.stroke();
  label(g, card.numeral, 0, -4, `600 26px ${FONT.caps}`, PAL.gold);
  label(g, card.suit ?? '', 0, 16, `500 8px ${FONT.body}`, accent);
};
