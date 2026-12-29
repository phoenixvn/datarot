/**
 * The 78-card deck: structure, bilingual names and Golden Dawn astrological attributions.
 * Interpretive copy lives in `./content/*` and is merged in `./index.ts`.
 */
import type { CardId, Element, L10n, PlanetId, SignId, Suit, TarotCard } from '@/core/types';

const ROMAN = [
  '0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI',
];

interface MajorSeed {
  en: string;
  vi: string;
  element: Element;
  planet?: PlanetId;
  sign?: SignId;
}

const MAJORS: MajorSeed[] = [
  { en: 'The Fool', vi: 'Chàng Khờ', element: 'air', planet: 'uranus' },
  { en: 'The Magician', vi: 'Nhà Ảo Thuật', element: 'air', planet: 'mercury' },
  { en: 'The High Priestess', vi: 'Nữ Tư Tế', element: 'water', planet: 'moon' },
  { en: 'The Empress', vi: 'Nữ Hoàng', element: 'earth', planet: 'venus' },
  { en: 'The Emperor', vi: 'Hoàng Đế', element: 'fire', sign: 'aries' },
  { en: 'The Hierophant', vi: 'Giáo Hoàng', element: 'earth', sign: 'taurus' },
  { en: 'The Lovers', vi: 'Đôi Tình Nhân', element: 'air', sign: 'gemini' },
  { en: 'The Chariot', vi: 'Cỗ Xe', element: 'water', sign: 'cancer' },
  { en: 'Strength', vi: 'Sức Mạnh', element: 'fire', sign: 'leo' },
  { en: 'The Hermit', vi: 'Ẩn Sĩ', element: 'earth', sign: 'virgo' },
  { en: 'Wheel of Fortune', vi: 'Bánh Xe Số Phận', element: 'fire', planet: 'jupiter' },
  { en: 'Justice', vi: 'Công Lý', element: 'air', sign: 'libra' },
  { en: 'The Hanged Man', vi: 'Người Treo Ngược', element: 'water', planet: 'neptune' },
  { en: 'Death', vi: 'Cái Chết', element: 'water', sign: 'scorpio' },
  { en: 'Temperance', vi: 'Tiết Chế', element: 'fire', sign: 'sagittarius' },
  { en: 'The Devil', vi: 'Ác Quỷ', element: 'earth', sign: 'capricorn' },
  { en: 'The Tower', vi: 'Tòa Tháp', element: 'fire', planet: 'mars' },
  { en: 'The Star', vi: 'Ngôi Sao', element: 'air', sign: 'aquarius' },
  { en: 'The Moon', vi: 'Mặt Trăng', element: 'water', sign: 'pisces' },
  { en: 'The Sun', vi: 'Mặt Trời', element: 'fire', planet: 'sun' },
  { en: 'Judgement', vi: 'Phán Xét', element: 'fire', planet: 'pluto' },
  { en: 'The World', vi: 'Thế Giới', element: 'earth', planet: 'saturn' },
];

export const SUITS: readonly Suit[] = ['wands', 'cups', 'swords', 'pentacles'];

export const SUIT_NAME: Record<Suit, L10n> = {
  wands: { vi: 'Gậy', en: 'Wands' },
  cups: { vi: 'Cốc', en: 'Cups' },
  swords: { vi: 'Kiếm', en: 'Swords' },
  pentacles: { vi: 'Tiền', en: 'Pentacles' },
};

export const SUIT_ELEMENT: Record<Suit, Element> = {
  wands: 'fire',
  cups: 'water',
  swords: 'air',
  pentacles: 'earth',
};

/** index 1..14 */
export const RANK_NAME: L10n[] = [
  { vi: '', en: '' },
  { vi: 'Át', en: 'Ace' },
  { vi: 'Hai', en: 'Two' },
  { vi: 'Ba', en: 'Three' },
  { vi: 'Bốn', en: 'Four' },
  { vi: 'Năm', en: 'Five' },
  { vi: 'Sáu', en: 'Six' },
  { vi: 'Bảy', en: 'Seven' },
  { vi: 'Tám', en: 'Eight' },
  { vi: 'Chín', en: 'Nine' },
  { vi: 'Mười', en: 'Ten' },
  { vi: 'Tiểu Đồng', en: 'Page' },
  { vi: 'Kỵ Sĩ', en: 'Knight' },
  { vi: 'Hoàng Hậu', en: 'Queen' },
  { vi: 'Vua', en: 'King' },
];

const RANK_NUMERAL = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'P', 'Kn', 'Q', 'K'];

/** Signs for pips 2–4, 5–7, 8–10 of each suit (cardinal, fixed, mutable of the suit's element). */
const SUIT_SIGNS: Record<Suit, [SignId, SignId, SignId]> = {
  wands: ['aries', 'leo', 'sagittarius'],
  cups: ['cancer', 'scorpio', 'pisces'],
  swords: ['libra', 'aquarius', 'gemini'],
  pentacles: ['capricorn', 'taurus', 'virgo'],
};

/** Decan rulers in Chaldean order, starting with Mars at 0° Aries. */
const DECAN_RULERS: Record<SignId, [PlanetId, PlanetId, PlanetId]> = {
  aries: ['mars', 'sun', 'venus'],
  taurus: ['mercury', 'moon', 'saturn'],
  gemini: ['jupiter', 'mars', 'sun'],
  cancer: ['venus', 'mercury', 'moon'],
  leo: ['saturn', 'jupiter', 'mars'],
  virgo: ['sun', 'venus', 'mercury'],
  libra: ['moon', 'saturn', 'jupiter'],
  scorpio: ['mars', 'sun', 'venus'],
  sagittarius: ['mercury', 'moon', 'saturn'],
  capricorn: ['jupiter', 'mars', 'sun'],
  aquarius: ['venus', 'mercury', 'moon'],
  pisces: ['saturn', 'jupiter', 'mars'],
};

function buildDeck(): TarotCard[] {
  const deck: TarotCard[] = [];
  MAJORS.forEach((m, n) => {
    deck.push({
      id: `major-${String(n).padStart(2, '0')}`,
      index: deck.length,
      arcana: 'major',
      number: n,
      name: { vi: m.vi, en: m.en },
      numeral: ROMAN[n],
      element: m.element,
      astro: { planet: m.planet, sign: m.sign },
    });
  });
  for (const suit of SUITS) {
    for (let n = 1; n <= 14; n++) {
      const astro: TarotCard['astro'] = {};
      if (n >= 2 && n <= 10) {
        const sign = SUIT_SIGNS[suit][Math.floor((n - 2) / 3)];
        astro.sign = sign;
        astro.planet = DECAN_RULERS[sign][(n - 2) % 3];
      }
      deck.push({
        id: `${suit}-${String(n).padStart(2, '0')}`,
        index: deck.length,
        arcana: 'minor',
        number: n,
        suit,
        name: {
          vi: `${RANK_NAME[n].vi} ${SUIT_NAME[suit].vi}`,
          en: `${RANK_NAME[n].en} of ${SUIT_NAME[suit].en}`,
        },
        numeral: RANK_NUMERAL[n],
        element: SUIT_ELEMENT[suit],
        astro,
      });
    }
  }
  return deck;
}

/** All 78 cards in canonical order. */
export const DECK: readonly TarotCard[] = buildDeck();

const BY_ID = new Map<CardId, TarotCard>(DECK.map((c) => [c.id, c]));

export function getCard(id: CardId): TarotCard {
  const card = BY_ID.get(id);
  if (!card) throw new Error(`Unknown tarot card: ${id}`);
  return card;
}

export const CARD_IDS: readonly CardId[] = DECK.map((c) => c.id);
export const MAJOR_IDS: readonly CardId[] = DECK.filter((c) => c.arcana === 'major').map((c) => c.id);

export const isCourt = (card: TarotCard): boolean => card.arcana === 'minor' && card.number >= 11;
export const isPip = (card: TarotCard): boolean => card.arcana === 'minor' && card.number <= 10;
