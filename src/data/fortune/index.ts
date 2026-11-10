/** Accessors for fortune content: the 64 xin xăm lots and the crystal-ball answers. */
import type { L10n, Locale } from '@/core/types';
import lotsAEn from './lots-a.en';
import lotsAVi from './lots-a.vi';
import lotsBEn from './lots-b.en';
import lotsBVi from './lots-b.vi';
import { ORACLE } from './oracle';
import type { FortuneLot, LotGrade, OracleAnswer } from './types';

export type * from './types';

export const LOT_COUNT = 64;

const LOTS: Record<Locale, FortuneLot[]> = {
  vi: [...lotsAVi, ...lotsBVi],
  en: [...lotsAEn, ...lotsBEn],
};

export const GRADE_NAME: Record<LotGrade, L10n> = {
  supreme: { vi: 'Thượng Thượng', en: 'Supreme Fortune' },
  great: { vi: 'Thượng Cát', en: 'Great Fortune' },
  good: { vi: 'Trung Cát', en: 'Good Fortune' },
  fair: { vi: 'Trung Bình', en: 'Even Fortune' },
  caution: { vi: 'Hạ Hạ', en: 'Tread Carefully' },
};

/** Lot by number (1..64); null if not authored yet. */
export function getLot(number: number, locale: Locale): FortuneLot | null {
  return LOTS[locale].find((l) => l.number === number) ?? LOTS.vi.find((l) => l.number === number) ?? null;
}

export function oracleAnswers(locale: Locale): OracleAnswer[] {
  return ORACLE[locale];
}
