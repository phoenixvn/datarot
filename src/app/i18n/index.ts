/**
 * UI strings. Each feature owns ONE strings module next to this file (e.g. `reading.ts`) declared with
 * `defineStrings({ vi: {...}, en: {...} })` and consumed through `makeT`:
 *
 *   const S = defineStrings({ vi: { shuffle: 'Xào bài' }, en: { shuffle: 'Shuffle' } });
 *   const t = makeT(S);
 *   <button>{t('shuffle')}</button>          // re-renders automatically when the locale changes
 *   t('cardsLeft', { n: 3 })                 // "{n}" placeholders
 */
import { locale } from '@/core/state';
import type { L10n, Locale } from '@/core/types';

export function defineStrings<K extends string>(bundle: Record<Locale, Record<K, string>>): Record<Locale, Record<K, string>> {
  return bundle;
}

export function format(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export function makeT<K extends string>(bundle: Record<Locale, Record<K, string>>) {
  return (key: K, vars?: Record<string, string | number>): string =>
    format(bundle[locale.value][key] ?? bundle.vi[key] ?? key, vars);
}

/** Resolve a bilingual value in the current locale (subscribes the calling component to locale changes). */
export function tr<T>(value: L10n<T>): T {
  return value[locale.value];
}
