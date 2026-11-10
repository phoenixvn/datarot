/**
 * Tarot data access: deck structure + localised interpretive copy + metadata.
 * Copy is authored per group in `./content/<group>.<locale>.ts`; metadata in `./content/<group>.meta.ts`.
 */
import type { CardId, CardMeta, CardText, Locale } from '@/core/types';
import { getCard } from './cards';
import cupsEn from './content/cups.en';
import cupsMeta from './content/cups.meta';
import cupsVi from './content/cups.vi';
import majorEn from './content/major.en';
import majorMeta from './content/major.meta';
import majorVi from './content/major.vi';
import pentaclesEn from './content/pentacles.en';
import pentaclesMeta from './content/pentacles.meta';
import pentaclesVi from './content/pentacles.vi';
import swordsEn from './content/swords.en';
import swordsMeta from './content/swords.meta';
import swordsVi from './content/swords.vi';
import wandsEn from './content/wands.en';
import wandsMeta from './content/wands.meta';
import wandsVi from './content/wands.vi';

export * from './cards';

const TEXT: Record<Locale, Record<CardId, CardText>> = {
  vi: { ...majorVi, ...wandsVi, ...cupsVi, ...swordsVi, ...pentaclesVi },
  en: { ...majorEn, ...wandsEn, ...cupsEn, ...swordsEn, ...pentaclesEn },
};

const META: Record<CardId, CardMeta> = {
  ...majorMeta, ...wandsMeta, ...cupsMeta, ...swordsMeta, ...pentaclesMeta,
};

const NEUTRAL_META: CardMeta = { yesNo: { up: 'maybe', rev: 'maybe' }, tone: { up: 0, rev: 0 } };

/** Interpretive copy for a card in a locale. Missing entries yield a neutral stub (never throws). */
export function getCardText(id: CardId, locale: Locale): CardText {
  const text = TEXT[locale][id] ?? TEXT.vi[id];
  if (text) return text;
  const name = getCard(id).name[locale];
  return {
    essence: name,
    keywords: { up: [], rev: [] },
    general: { up: name, rev: name },
    love: { up: '', rev: '' },
    career: { up: '', rev: '' },
    advice: { up: '', rev: '' },
  };
}

export function getCardMeta(id: CardId): CardMeta {
  return META[id] ?? NEUTRAL_META;
}

/** True when a card has authored copy in the given locale (used by tests). */
export const hasCardText = (id: CardId, locale: Locale): boolean => Boolean(TEXT[locale][id]);
export const hasCardMeta = (id: CardId): boolean => Boolean(META[id]);
