/**
 * Completeness + shape checks for the fortune content.
 * Run one half with `npx vitest run tests/fortune-content.test.ts -t "lots 1-32"`.
 */
import { describe, expect, it } from 'vitest';
import type { Locale } from '@/core/types';
import { getLot, oracleAnswers } from '@/data/fortune';
import lotsAEn from '@/data/fortune/lots-a.en';
import lotsAVi from '@/data/fortune/lots-a.vi';
import lotsBEn from '@/data/fortune/lots-b.en';
import lotsBVi from '@/data/fortune/lots-b.vi';
import type { FortuneLot } from '@/data/fortune/types';
import { expectText, expectVietnamese } from './helpers';

const GRADES = ['supreme', 'great', 'good', 'fair', 'caution'];

function checkHalf(name: string, from: number, to: number, files: Record<Locale, FortuneLot[]>): void {
  describe(`fortune content: ${name}`, () => {
    for (const locale of ['vi', 'en'] as Locale[]) {
      it(`${name} ${locale}`, () => {
        const lots = files[locale];
        expect(lots.map((l) => l.number)).toEqual(Array.from({ length: to - from + 1 }, (_, i) => from + i));
        const titles = new Set<string>();
        for (const lot of lots) {
          const at = `lot ${lot.number}.${locale}`;
          expect(GRADES, `${at}.grade`).toContain(lot.grade);
          expectText(lot.title, `${at}.title`, 2, 6);
          titles.add(lot.title);
          expect(lot.verse, `${at}.verse`).toHaveLength(4);
          for (const line of lot.verse) expectText(line, `${at}.verse`, 4, 14);
          expectText(lot.meaning, `${at}.meaning`, 20, 60);
          for (const k of ['career', 'wealth', 'love', 'family', 'health', 'advice'] as const) {
            expectText(lot[k], `${at}.${k}`, 8, 34);
          }
          if (locale === 'vi') {
            for (const s of [lot.title, ...lot.verse, lot.meaning, lot.career, lot.wealth, lot.love, lot.family, lot.health, lot.advice]) {
              expectVietnamese(s, at);
            }
            // Thất ngôn: each Vietnamese verse line has exactly seven syllables.
            for (const line of lot.verse) {
              expect(line.replace(/[.,;:!?…]/g, '').trim().split(/\s+/), `${at}: verse line must have 7 syllables: "${line}"`).toHaveLength(7);
            }
          }
        }
        expect(titles.size, 'titles must be unique').toBe(lots.length);
      });
    }

    it(`${name}: grades match across locales and are well distributed`, () => {
      expect(files.vi.map((l) => l.grade)).toEqual(files.en.map((l) => l.grade));
      const count = (g: string) => files.vi.filter((l) => l.grade === g).length;
      expect(count('supreme')).toBeGreaterThanOrEqual(2);
      expect(count('supreme')).toBeLessThanOrEqual(5);
      expect(count('caution')).toBeGreaterThanOrEqual(2);
      expect(count('caution')).toBeLessThanOrEqual(5);
      expect(count('great') + count('good')).toBeGreaterThanOrEqual(14);
    });
  });
}

checkHalf('lots 1-32', 1, 32, { vi: lotsAVi, en: lotsAEn });
checkHalf('lots 33-64', 33, 64, { vi: lotsBVi, en: lotsBEn });

describe('fortune content: oracle', () => {
  for (const locale of ['vi', 'en'] as Locale[]) {
    it(`oracle ${locale}`, () => {
      const answers = oracleAnswers(locale);
      expect(answers.length).toBeGreaterThanOrEqual(30);
      for (const tone of ['yes', 'no', 'maybe'] as const) {
        expect(answers.filter((a) => a.tone === tone).length, `oracle.${locale}.${tone}`).toBeGreaterThanOrEqual(9);
      }
      expect(new Set(answers.map((a) => a.text)).size).toBe(answers.length);
      for (const a of answers) {
        expectText(a.text, `oracle.${locale}`, 2, 12);
        expect(a.text.length).toBeLessThanOrEqual(60);
      }
    });
  }
  it('all lots resolve', () => {
    for (let n = 1; n <= 64; n++) expect(getLot(n, 'vi'), `lot ${n}`).not.toBeNull();
  });
});
