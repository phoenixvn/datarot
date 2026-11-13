/**
 * Suit of Swords — locale-independent reading metadata, keyed by card id.
 * `yesNo` answers a yes/no question; `tone` is the emotional valence (-1 heavy … +1 bright).
 * Swords is the heaviest suit: upright 3, 5, 7, 8, 9 and 10 answer "no". Their reversals are "maybe" and
 * lighter, because the reversed sword is mostly the grip loosening (healing, coming clean, getting free).
 * A reversed card is a plain "no" only where intellect has tipped into overreach (Knight, King).
 */
import type { CardId, CardMeta } from '@/core/types';

const meta: Record<CardId, CardMeta> = {
  // Ace of Swords
  'swords-01': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Two of Swords
  'swords-02': { yesNo: { up: 'maybe', rev: 'maybe' }, tone: { up: 0, rev: -0.5 } },
  // Three of Swords
  'swords-03': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -1, rev: -0.5 } },
  // Four of Swords
  'swords-04': { yesNo: { up: 'maybe', rev: 'maybe' }, tone: { up: 0, rev: -0.5 } },
  // Five of Swords
  'swords-05': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -0.5, rev: 0 } },
  // Six of Swords
  'swords-06': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Seven of Swords
  'swords-07': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -0.5, rev: 0 } },
  // Eight of Swords
  'swords-08': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -0.5, rev: 0.5 } },
  // Nine of Swords
  'swords-09': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -1, rev: -0.5 } },
  // Ten of Swords
  'swords-10': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -1, rev: 0 } },
  // Page of Swords
  'swords-11': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Knight of Swords
  'swords-12': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 0.5, rev: -0.5 } },
  // Queen of Swords
  'swords-13': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // King of Swords
  'swords-14': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 0.5, rev: -0.5 } },
};

export default meta;
