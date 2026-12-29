/** Turns drawn cards into words: per-position readings and an overall summary. */
import { createRng } from '@/core/rng';
import type { DrawnCard, Element, Locale, SpreadDef, Suit } from '@/core/types';
import { ELEMENT_NAME } from '@/data/astro/meta';
import { getCard, getCardMeta, getCardText } from '@/data/tarot';

export type Facet = 'general' | 'love' | 'career' | 'advice';

export interface PositionReading {
  positionLabel: string;
  prompt: string;
  cardName: string;
  orientation: 'up' | 'rev';
  essence: string;
  keywords: string[];
  text: string;
  advice: string;
}

export function positionReading(spread: SpreadDef, index: number, drawn: DrawnCard, locale: Locale, facet?: Facet): PositionReading {
  const p = spread.positions[index];
  const text = getCardText(drawn.cardId, locale);
  const o = drawn.reversed ? 'rev' : 'up';
  const f = facet ?? p.facet ?? 'general';
  return {
    positionLabel: p.label[locale],
    prompt: p.prompt[locale],
    cardName: getCard(drawn.cardId).name[locale],
    orientation: o,
    essence: text.essence,
    keywords: text.keywords[o],
    text: text[f][o],
    advice: text.advice[o],
  };
}

export interface ReadingStats {
  total: number;
  majors: number;
  reversed: number;
  elements: Record<Element, number>;
  suits: Record<Suit, number>;
  dominantElement: Element | null;
  /** −1 … 1 */
  tone: number;
}

export interface ReadingSummary {
  stats: ReadingStats;
  headline: string;
  paragraphs: string[];
  advice: string;
  verdict?: 'yes' | 'no' | 'maybe';
  verdictText?: string;
}

const T = {
  vi: {
    toneBright: ['Bầu không khí chung của trải bài này sáng và ấm: mọi thứ đang nghiêng về phía thuận lợi.', 'Nhìn tổng thể, các lá bài mang năng lượng nhẹ nhõm và nhiều hy vọng.'],
    toneMixed: ['Trải bài đan xen sáng tối, giống một ngày nắng có mây: có điều đáng mừng, có điều cần để tâm.', 'Năng lượng ở đây cân bằng giữa thuận và nghịch — một giai đoạn cần sự tỉnh táo hơn là vội vàng.'],
    toneHeavy: ['Trải bài này mang sức nặng, nhưng không phải để dọa bạn: nó chỉ ra đúng chỗ đang cần được chăm sóc.', 'Các lá bài nói thật về một giai đoạn không dễ — và cũng chỉ ra rằng bạn đủ sức đi qua nó.'],
    element: {
      fire: 'Lửa trội lên: câu chuyện xoay quanh khát khao, hành động và lòng can đảm dám bắt đầu.',
      water: 'Nước trội lên: cảm xúc, các mối quan hệ và trực giác đang là trung tâm.',
      air: 'Khí trội lên: suy nghĩ, lời nói và những quyết định cần sự rõ ràng đang chiếm phần lớn tâm trí bạn.',
      earth: 'Đất trội lên: công việc, tiền bạc, sức khỏe và những điều thiết thực đang cần được vun đắp.',
    },
    noElement: 'Không nguyên tố nào lấn át: đời sống của bạn lúc này đang được nhìn từ nhiều phía cùng lúc.',
    manyMajors: 'Nhiều lá Ẩn Chính xuất hiện, cho thấy đây là một chương lớn của cuộc đời chứ không chỉ là chuyện thường ngày.',
    noMajors: 'Không có lá Ẩn Chính nào: đây là chuyện đời thường, nằm trong tầm tay bạn điều chỉnh.',
    manyReversed: 'Khá nhiều lá ngược: phần lớn năng lượng đang quay vào bên trong hoặc bị nén lại, chờ được gỡ ra.',
    arc: 'Hành trình đi từ {a} ở vị trí “{pa}” tới {b} ở vị trí “{pb}”.',
    question: 'Với điều bạn hỏi — “{q}” —',
    headBright: 'Gió đang thuận chiều', headMixed: 'Một bức tranh nhiều sắc độ', headHeavy: 'Thời điểm để chậm lại và nhìn sâu',
    yes: 'Có', no: 'Không', maybe: 'Chưa rõ',
    yesText: 'Lá bài nghiêng về câu trả lời CÓ — hãy bước tới với sự tỉnh táo.',
    noText: 'Lá bài nghiêng về KHÔNG, ít nhất là vào lúc này hoặc theo cách này.',
    maybeText: 'Lá bài chưa nghiêng hẳn về phía nào: câu trả lời còn tùy vào lựa chọn sắp tới của bạn.',
  },
  en: {
    toneBright: ['The overall weather of this spread is bright and warm: things are leaning your way.', 'Taken together, these cards carry a light, hopeful energy.'],
    toneMixed: ['Light and shade are woven together here, like a sunny day with clouds: some things to welcome, some to watch.', 'The energy balances ease and friction — a time for clear eyes rather than haste.'],
    toneHeavy: ['This spread has weight, but not to frighten you: it points to exactly where care is needed.', 'The cards speak honestly about a hard stretch — and show you have what it takes to move through it.'],
    element: {
      fire: 'Fire leads: the story turns on desire, action and the courage to begin.',
      water: 'Water leads: feelings, relationships and intuition are at the centre.',
      air: 'Air leads: thoughts, words and decisions that need clarity are taking up most of your mind.',
      earth: 'Earth leads: work, money, the body and practical matters are asking to be tended.',
    },
    noElement: 'No single element dominates: your life is being seen from several sides at once.',
    manyMajors: 'Several Major Arcana appear, marking this as a major chapter rather than everyday business.',
    noMajors: 'There are no Major Arcana here: this is everyday life, well within your power to adjust.',
    manyReversed: 'Many cards are reversed: much of the energy is turned inward or held back, waiting to be released.',
    arc: 'The journey runs from {a} in “{pa}” to {b} in “{pb}”.',
    question: 'On what you asked — “{q}” —',
    headBright: 'The wind is at your back', headMixed: 'A picture in many shades', headHeavy: 'A time to slow down and look deeper',
    yes: 'Yes', no: 'No', maybe: 'Unclear',
    yesText: 'The card leans toward YES — step forward with clear eyes.',
    noText: 'The card leans toward NO, at least for now or in this form.',
    maybeText: 'The card does not lean either way yet: the answer depends on the choice you make next.',
  },
} as const;

export function readingStats(cards: DrawnCard[]): ReadingStats {
  const elements: Record<Element, number> = { fire: 0, water: 0, air: 0, earth: 0 };
  const suits: Record<Suit, number> = { wands: 0, cups: 0, swords: 0, pentacles: 0 };
  let majors = 0;
  let reversed = 0;
  let tone = 0;
  for (const d of cards) {
    const c = getCard(d.cardId);
    elements[c.element]++;
    if (c.suit) suits[c.suit]++;
    if (c.arcana === 'major') majors++;
    if (d.reversed) reversed++;
    tone += getCardMeta(d.cardId).tone[d.reversed ? 'rev' : 'up'];
  }
  const sorted = (Object.entries(elements) as [Element, number][]).sort((a, b) => b[1] - a[1]);
  const dominantElement = cards.length >= 3 && sorted[0][1] > sorted[1][1] && sorted[0][1] >= cards.length * 0.4 ? sorted[0][0] : null;
  return { total: cards.length, majors, reversed, elements, suits, dominantElement, tone: cards.length ? tone / cards.length : 0 };
}

export function summarize(spread: SpreadDef, cards: DrawnCard[], locale: Locale, question?: string): ReadingSummary {
  const t = T[locale];
  const stats = readingStats(cards);
  const rng = createRng(`summary:${cards.map((c) => c.cardId + (c.reversed ? 'r' : '')).join(',')}`);
  const mood = stats.tone > 0.25 ? 'Bright' : stats.tone < -0.25 ? 'Heavy' : 'Mixed';
  const first = cards[0];
  const firstText = getCardText(first.cardId, locale);
  const o = first.reversed ? 'rev' : 'up';
  const q = question?.trim();

  if (cards.length === 1) {
    const out: ReadingSummary = {
      stats,
      headline: firstText.essence,
      paragraphs: [(q ? `${t.question.replace('{q}', q)} ` : '') + firstText.general[o]],
      advice: firstText.advice[o],
    };
    if (spread.id === 'yesno') {
      const v = getCardMeta(first.cardId).yesNo[o];
      out.verdict = v;
      out.verdictText = t[`${v}Text`];
    }
    return out;
  }

  const paragraphs: string[] = [];
  const opening = rng.pick(t[`tone${mood}`]);
  paragraphs.push(q ? `${t.question.replace('{q}', q)} ${opening.charAt(0).toLowerCase()}${opening.slice(1)}` : opening);

  const second: string[] = [stats.dominantElement ? t.element[stats.dominantElement] : t.noElement];
  if (stats.majors >= Math.max(2, Math.ceil(cards.length * 0.4))) second.push(t.manyMajors);
  else if (stats.majors === 0) second.push(t.noMajors);
  if (stats.reversed >= Math.ceil(cards.length * 0.5)) second.push(t.manyReversed);
  paragraphs.push(second.join(' '));

  const last = cards[cards.length - 1];
  paragraphs.push(
    t.arc
      .replace('{a}', getCard(first.cardId).name[locale])
      .replace('{pa}', spread.positions[0].label[locale])
      .replace('{b}', getCard(last.cardId).name[locale])
      .replace('{pb}', spread.positions[cards.length - 1].label[locale]) +
      ' ' +
      getCardText(last.cardId, locale).general[last.reversed ? 'rev' : 'up'],
  );

  return {
    stats,
    headline: t[`head${mood}`],
    paragraphs,
    advice: getCardText(last.cardId, locale).advice[last.reversed ? 'rev' : 'up'],
  };
}

export const elementLabel = (e: Element, locale: Locale): string => ELEMENT_NAME[e][locale];
