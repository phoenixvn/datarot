/**
 * Locale-independent metadata for the Major Arcana (major-00 … major-21).
 * `yesNo` follows the reversed reading written in the copy: 'maybe' where the energy is delayed or
 * depends on the reader's own next move, 'no' only where it is plainly blocked or misused.
 */
import type { CardId, CardMeta } from '@/core/types';

const meta: Record<CardId, CardMeta> = {
  // The Fool
  'major-00': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // The Magician
  'major-01': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 1, rev: -0.5 } },
  // The High Priestess
  'major-02': { yesNo: { up: 'maybe', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // The Empress
  'major-03': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // The Emperor
  'major-04': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 0.5, rev: -0.5 } },
  // The Hierophant
  'major-05': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: 0 } },
  // The Lovers
  'major-06': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 1, rev: -0.5 } },
  // The Chariot
  'major-07': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 1, rev: -0.5 } },
  // Strength
  'major-08': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // The Hermit
  'major-09': { yesNo: { up: 'maybe', rev: 'maybe' }, tone: { up: 0, rev: -0.5 } },
  // Wheel of Fortune
  'major-10': { yesNo: { up: 'yes', rev: 'no' }, tone: { up: 0.5, rev: -0.5 } },
  // Justice
  'major-11': { yesNo: { up: 'maybe', rev: 'no' }, tone: { up: 0, rev: -0.5 } },
  // The Hanged Man
  'major-12': { yesNo: { up: 'maybe', rev: 'no' }, tone: { up: 0, rev: -0.5 } },
  // Death
  'major-13': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -0.5, rev: -0.5 } },
  // Temperance
  'major-14': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // The Devil
  'major-15': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -1, rev: 0.5 } },
  // The Tower
  'major-16': { yesNo: { up: 'no', rev: 'maybe' }, tone: { up: -1, rev: -0.5 } },
  // The Star
  'major-17': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: -0.5 } },
  // The Moon
  'major-18': { yesNo: { up: 'maybe', rev: 'maybe' }, tone: { up: -0.5, rev: 0 } },
  // The Sun
  'major-19': { yesNo: { up: 'yes', rev: 'yes' }, tone: { up: 1, rev: 0 } },
  // Judgement
  'major-20': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 0.5, rev: -0.5 } },
  // The World
  'major-21': { yesNo: { up: 'yes', rev: 'maybe' }, tone: { up: 1, rev: 0 } },
};

export default meta;
