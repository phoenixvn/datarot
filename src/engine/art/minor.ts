/** Minor Arcana emblem dispatch: pips and courts are painted in their own modules. */
import { COURTS } from './courts';
import { FONT, PAL, label, type EmblemPainter } from './kit';
import { PIPS_SP } from './pips-sp';
import { PIPS_WC } from './pips-wc';
import { drawSuitSymbol } from './suits';

const MINORS: Record<string, EmblemPainter> = { ...PIPS_WC, ...PIPS_SP, ...COURTS };

/** Neutral fallback: one large suit symbol with the rank numeral (used only if a painter is missing). */
const fallback: EmblemPainter = (g, { card, accent }) => {
  if (card.suit) drawSuitSymbol(g, card.suit, 0, -8, 70, { accent });
  label(g, card.numeral, 0, 52, `600 14px ${FONT.caps}`, PAL.gold);
};

export const paintMinorEmblem: EmblemPainter = (g, opts) => {
  (MINORS[opts.card.id] ?? fallback)(g, opts);
};
