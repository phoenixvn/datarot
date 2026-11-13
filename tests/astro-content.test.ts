/**
 * Completeness + shape checks for the authored astrology copy.
 * Run one part with e.g. `npx vitest run tests/astro-content.test.ts -t "placements-core"`.
 */
import { describe, expect, it } from 'vitest';
import type { Locale, PointId } from '@/core/types';
import { PLANET_IDS, SIGN_IDS, getHouseProfile, getHouseText, getPlacementText, getSignProfile } from '@/data/astro';
import aspectsEn from '@/data/astro/aspects.en';
import aspectsVi from '@/data/astro/aspects.vi';
import { expectText, expectVietnamese } from './helpers';

const LOCALES: Locale[] = ['vi', 'en'];
const CORE: PointId[] = ['sun', 'moon', 'asc'];
const REST: PointId[] = ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'northNode', 'mc'];

describe('astro content: profiles', () => {
  for (const locale of LOCALES) {
    it(`profiles ${locale}`, () => {
      const taglines = new Set<string>();
      for (const sign of SIGN_IDS) {
        const at = `profiles.${locale}.${sign}`;
        const p = getSignProfile(sign, locale);
        expect(p, `${at}: missing`).not.toBeNull();
        if (!p) continue;
        expectText(p.tagline, `${at}.tagline`, 3, 12);
        expect(p.tagline.length).toBeLessThanOrEqual(60);
        taglines.add(p.tagline);
        expectText(p.summary, `${at}.summary`, 35, 80);
        expect(p.strengths, `${at}.strengths`).toHaveLength(4);
        expect(p.challenges, `${at}.challenges`).toHaveLength(4);
        for (const s of [...p.strengths, ...p.challenges]) expectText(s, `${at}.traits`, 1, 6);
        expectText(p.love, `${at}.love`, 16, 50);
        expectText(p.work, `${at}.work`, 16, 50);
        expectText(p.mantra, `${at}.mantra`, 3, 16);
        if (locale === 'vi') for (const s of [p.tagline, p.summary, p.love, p.work, p.mantra]) expectVietnamese(s, at);
      }
      expect(taglines.size).toBe(12);
    });
  }
});

function checkPlacements(name: string, points: PointId[], min: number, max: number): void {
  describe(`astro content: ${name}`, () => {
    for (const locale of LOCALES) {
      it(`${name} ${locale}`, () => {
        const seen = new Set<string>();
        for (const point of points) {
          for (const sign of SIGN_IDS) {
            const at = `${name}.${locale}.${point}.${sign}`;
            const text = getPlacementText(point, sign, locale);
            expectText(text, at, min, max);
            expect(seen.has(text), `${at}: duplicate text`).toBe(false);
            seen.add(text);
            if (locale === 'vi') expectVietnamese(text, at);
          }
        }
      });
    }
  });
}

checkPlacements('placements-core', CORE, 30, 75);
// Not authored yet: the UI simply omits missing readings.
// checkPlacements('placements-rest', REST, 18, 55);
void REST;

describe.skip('astro content: houses (not authored yet)', () => {
  for (const locale of LOCALES) {
    it(`houses ${locale}`, () => {
      const seen = new Set<string>();
      for (let h = 1; h <= 12; h++) {
        expectText(getHouseProfile(h, locale), `houseProfile.${locale}.${h}`, 18, 55);
        for (const planet of PLANET_IDS) {
          const at = `houses.${locale}.${planet}.${h}`;
          const text = getHouseText(planet, h, locale);
          expectText(text, at, 12, 40);
          expect(seen.has(text), `${at}: duplicate text`).toBe(false);
          seen.add(text);
          if (locale === 'vi') expectVietnamese(text, at);
        }
      }
    });
  }
});

describe.skip('astro content: aspects (not authored yet)', () => {
  const bundles = { vi: aspectsVi, en: aspectsEn };
  for (const locale of LOCALES) {
    it(`aspects ${locale}`, () => {
      const seen = new Set<string>();
      for (let i = 0; i < PLANET_IDS.length; i++) {
        for (let j = i + 1; j < PLANET_IDS.length; j++) {
          const key = `${PLANET_IDS[i]}-${PLANET_IDS[j]}`;
          const entry = bundles[locale][key];
          expect(entry, `aspects.${locale}.${key}: missing`).toBeDefined();
          if (!entry) continue;
          for (const nature of ['fusion', 'harmony', 'tension'] as const) {
            const at = `aspects.${locale}.${key}.${nature}`;
            expectText(entry[nature], at, 12, 40);
            expect(seen.has(entry[nature]), `${at}: duplicate text`).toBe(false);
            seen.add(entry[nature]);
            if (locale === 'vi') expectVietnamese(entry[nature], at);
          }
        }
      }
      expect(Object.keys(bundles[locale])).toHaveLength(45);
    });
  }
});
