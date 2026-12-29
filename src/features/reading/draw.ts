/** Seeded draws: which card sits where in the shuffled deck, and whether it is reversed. */
import { createRng, dailySeed, randomSeed } from '@/core/rng';
import type { CardId, DrawnCard, SpreadDef } from '@/core/types';
import { CARD_IDS } from '@/data/tarot/cards';

export const REVERSAL_CHANCE = 0.3;

export interface ShuffledDeck {
  seed: string;
  order: CardId[];
  reversed: boolean[];
}

export function shuffleDeck(seed: string = randomSeed()): ShuffledDeck {
  const rng = createRng(`deck:${seed}`);
  const order = rng.shuffle(CARD_IDS);
  const flips = rng.fork('reversed');
  return { seed, order, reversed: order.map(() => flips.chance(REVERSAL_CHANCE)) };
}

export function drawForSpread(spread: SpreadDef, seed: string): DrawnCard[] {
  const deck = shuffleDeck(seed);
  return spread.positions.map((_, i) => ({ cardId: deck.order[i], reversed: deck.reversed[i] }));
}

/** Same person + same local day → same card. */
export function dailyDraw(who: string, date: Date = new Date()): DrawnCard {
  const deck = shuffleDeck(dailySeed('daily-card', who, date));
  return { cardId: deck.order[0], reversed: deck.reversed[0] };
}

export const newReadingId = (): string => `r_${Date.now().toString(36)}_${randomSeed().slice(0, 6)}`;
