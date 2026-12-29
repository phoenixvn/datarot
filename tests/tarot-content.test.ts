/**
 * Completeness + shape checks for the authored tarot copy.
 * Run one group with e.g. `npx vitest run tests/tarot-content.test.ts -t wands`.
 */
import { describe, expect, it } from 'vitest';
import type { Locale } from '@/core/types';
import { DECK, getCardMeta, getCardText, hasCardMeta, hasCardText } from '@/data/tarot';
import { expectText, expectVietnamese } from './helpers';

const GROUPS = ['major', 'wands', 'cups', 'swords', 'pentacles'] as const;
const LOCALES: Locale[] = ['vi', 'en'];
const TONES = [-1, -0.5, 0, 0.5, 1];

describe('deck structure', () => {
  it('has 78 unique cards', () => {
    expect(DECK).toHaveLength(78);
    expect(new Set(DECK.map((c) => c.id)).size).toBe(78);
    expect(DECK.filter((c) => c.arcana === 'major')).toHaveLength(22);
  });
});

for (const group of GROUPS) {
  const cards = DECK.filter((c) => c.id.startsWith(group));

  describe(`tarot content: ${group}`, () => {
    for (const locale of LOCALES) {
      it(`${group} ${locale}: every card has complete, well-formed copy`, () => {
        for (const card of cards) {
          const at = `${card.id}.${locale}`;
          expect(hasCardText(card.id, locale), `${at}: missing`).toBe(true);
          const t = getCardText(card.id, locale);
          expectText(t.essence, `${at}.essence`, 3, 14);
          expect(t.essence.length, `${at}.essence too long: "${t.essence}"`).toBeLessThanOrEqual(70);
          expect(/[.!]$/.test(t.essence), `${at}.essence must not end with a period`).toBe(false);
          for (const o of ['up', 'rev'] as const) {
            expect(t.keywords[o], `${at}.keywords.${o}`).toHaveLength(4);
            for (const k of t.keywords[o]) expectText(k, `${at}.keywords.${o}`, 1, 4);
            expect(new Set(t.keywords[o]).size, `${at}.keywords.${o} duplicates`).toBe(4);
            expectText(t.general[o], `${at}.general.${o}`, 28, 70);
            expectText(t.love[o], `${at}.love.${o}`, 14, 48);
            expectText(t.career[o], `${at}.career.${o}`, 14, 48);
            expectText(t.advice[o], `${at}.advice.${o}`, 6, 30);
          }
          expect(t.general.up, `${at}: upright and reversed must differ`).not.toBe(t.general.rev);
          if (locale === 'vi') {
            for (const s of [t.essence, t.general.up, t.general.rev, t.love.up, t.love.rev, t.career.up, t.career.rev, t.advice.up, t.advice.rev]) {
              expectVietnamese(s, at);
            }
          }
        }
      });

      it(`${group} ${locale}: no copy-pasted paragraphs`, () => {
        const seen = new Map<string, string>();
        for (const card of cards) {
          const t = getCardText(card.id, locale);
          for (const s of [t.essence, t.general.up, t.general.rev, t.love.up, t.love.rev, t.career.up, t.career.rev, t.advice.up, t.advice.rev]) {
            expect(seen.get(s), `duplicate text in ${card.id} and ${seen.get(s)}: "${s}"`).toBeUndefined();
            seen.set(s, card.id);
          }
        }
      });
    }

    it(`${group}: metadata`, () => {
      for (const card of cards) {
        expect(hasCardMeta(card.id), `${card.id}: missing meta`).toBe(true);
        const m = getCardMeta(card.id);
        for (const o of ['up', 'rev'] as const) {
          expect(['yes', 'no', 'maybe']).toContain(m.yesNo[o]);
          expect(TONES, `${card.id}.tone.${o}`).toContain(m.tone[o]);
        }
      }
    });
  });
}
