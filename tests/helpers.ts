/** Shared assertions for authored-content tests. */
import { expect } from 'vitest';

const VI_DIACRITICS = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;

export const words = (s: string): number => s.trim().split(/\s+/).filter(Boolean).length;
export const sentences = (s: string): number => (s.match(/[.!?…](\s|$)/g) ?? []).length;

/** Vietnamese copy must actually be Vietnamese (accented), not ASCII transliteration. */
export function expectVietnamese(s: string, where: string): void {
  expect(VI_DIACRITICS.test(s), `${where}: expected accented Vietnamese, got "${s}"`).toBe(true);
}

export function expectText(s: unknown, where: string, minWords: number, maxWords: number): void {
  expect(typeof s, `${where}: must be a string`).toBe('string');
  const str = s as string;
  expect(str.trim(), `${where}: must not have leading/trailing whitespace`).toBe(str);
  const n = words(str);
  expect(n, `${where}: ${n} words, expected ${minWords}–${maxWords}: "${str}"`).toBeGreaterThanOrEqual(minWords);
  expect(n, `${where}: ${n} words, expected ${minWords}–${maxWords}: "${str}"`).toBeLessThanOrEqual(maxWords);
  expect(/\s{2,}/.test(str), `${where}: double spaces`).toBe(false);
  expect(/TODO|PLACEHOLDER|lorem/i.test(str), `${where}: placeholder text`).toBe(false);
}
