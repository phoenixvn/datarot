/**
 * Suit of Cups — locale-independent reading metadata, keyed by card id.
 * `yesNo` answers a yes/no question; `tone` is the emotional valence (-1 heavy … +1 bright).
 * Reversed cups are mostly "maybe": the feeling is blocked or turned inward rather than gone, and several
 * heavy cards (4, 5) actually brighten when reversed because the mood is lifting. A reversed card is a
 * plain "no" only where emotion has tipped into unreliability or suppression (Knight, King).
 */
import type { CardId, CardMeta } from '@/core/types';

const meta: Record<CardId, CardMeta> = {
  // Ace of Cups
  'cups-01': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Two of Cups
  'cups-02': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Three of Cups
  'cups-03': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Four of Cups
  'cups-04': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -0.5, rev: 0.5 } },
  // Five of Cups
  'cups-05': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -1, rev: 0.5 } },
  // Six of Cups
  'cups-06': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Seven of Cups
  'cups-07': { yesNo: { up: 'maybe', rev: 'maybe' }, tone: { up: 0, rev: 0.5 } },
  // Eight of Cups
  'cups-08': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -0.5, rev: -0.5 } },
  // Nine of Cups
  'cups-09': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Ten of Cups
  'cups-10': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Page of Cups
  'cups-11': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Knight of Cups
  'cups-12': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 0.5, rev: -0.5 } },
  // Queen of Cups
  'cups-13': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // King of Cups
  'cups-14': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 0.5, rev: -0.5 } },
};

export default meta;
