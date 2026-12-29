/**
 * Suit of Pentacles — locale-independent reading metadata, keyed by card id.
 * `yesNo` answers a yes/no question; `tone` is the emotional valence (-1 heavy … +1 bright).
 * Reversed pentacles are mostly "maybe": the ground is still there but the growth is slow, neglected or
 * overworked. A reversed card is a plain "no" only where the effort itself has come unstuck (2, 7).
 */
import type { CardId, CardMeta } from '@/core/types';

const meta: Record<CardId, CardMeta> = {
  // Ace of Pentacles
  'pentacles-01': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Two of Pentacles
  'pentacles-02': { yesNo: { up: 'maybe', rev: 'no' }, tone: { up: 0, rev: -0.5 } },
  // Three of Pentacles
  'pentacles-03': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Four of Pentacles
  'pentacles-04': { yesNo: { up: 'maybe', rev: 'maybe' }, tone: { up: 0, rev: 0 } },
  // Five of Pentacles
  'pentacles-05': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -1, rev: 0 } },
  // Six of Pentacles
  'pentacles-06': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Seven of Pentacles
  'pentacles-07': { yesNo: { up: 'maybe', rev: 'no' }, tone: { up: 0, rev: -0.5 } },
  // Eight of Pentacles
  'pentacles-08': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Nine of Pentacles
  'pentacles-09': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Ten of Pentacles
  'pentacles-10': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Page of Pentacles
  'pentacles-11': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Knight of Pentacles
  'pentacles-12': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Queen of Pentacles
  'pentacles-13': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // King of Pentacles
  'pentacles-14': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
};

export default meta;
