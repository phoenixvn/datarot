/**
 * Suit of Wands — locale-independent reading metadata, keyed by card id.
 * `yesNo` answers a yes/no question; `tone` is the emotional valence (-1 heavy … +1 bright).
 * Reversed wands are mostly "maybe": the fire is delayed or misdirected rather than gone. A reversed card
 * is a plain "no" only where the energy has tipped into overreach or collapse (6, 7, 9, Knight, King).
 */
import type { CardId, CardMeta } from '@/core/types';

const meta: Record<CardId, CardMeta> = {
  // Ace of Wands
  'wands-01': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // Two of Wands
  'wands-02': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Three of Wands
  'wands-03': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Four of Wands
  'wands-04': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: 0 } },
  // Five of Wands
  'wands-05': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -0.5, rev: 0 } },
  // Six of Wands
  'wands-06': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 1, rev: -0.5 } },
  // Seven of Wands
  'wands-07': { yesNo: { up: 'maybe', rev: 'no' }, tone: { up: 0, rev: -0.5 } },
  // Eight of Wands
  'wands-08': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Nine of Wands
  'wands-09': { yesNo: { up: 'maybe', rev: 'no' }, tone: { up: 0, rev: -0.5 } },
  // Ten of Wands
  'wands-10': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -0.5, rev: 0 } },
  // Page of Wands
  'wands-11': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // Knight of Wands
  'wands-12': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 0.5, rev: -0.5 } },
  // Queen of Wands
  'wands-13': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // King of Wands
  'wands-14': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 0.5, rev: -0.5 } },
};

export default meta;
