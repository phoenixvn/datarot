/** Spread layouts. Positions are in card units (x: card-widths, y: card-heights, +y away from the reader). */
import type { L10n, SpreadDef, SpreadPosition } from '@/core/types';
import { HOUSE_THEME } from '@/data/astro/meta';

const pos = (
  key: string, vi: string, en: string, pvi: string, pen: string, x: number, y: number,
  extra: Partial<SpreadPosition> = {},
): SpreadPosition => ({ key, label: { vi, en }, prompt: { vi: pvi, en: pen }, x, y, ...extra });

const l = (vi: string, en: string): L10n => ({ vi, en });

// Twelve houses on an ellipse, house 1 at 9 o'clock, counter-clockwise like a chart wheel.
const zodiacPositions: SpreadPosition[] = Array.from({ length: 12 }, (_, i) => {
  const a = Math.PI + (i * Math.PI * 2) / 12;
  return {
    key: `house${i + 1}`,
    label: { vi: `Nhà ${i + 1}`, en: `House ${i + 1}` },
    prompt: {
      vi: `${HOUSE_THEME[i + 1].vi} — năng lượng nào đang chờ bạn ở đây?`,
      en: `${HOUSE_THEME[i + 1].en} — what energy is waiting for you here?`,
    },
    x: Math.round(Math.cos(a) * 3.25 * 100) / 100,
    y: Math.round(-Math.sin(a) * 1.9 * 100) / 100,
  };
});

export const SPREADS: readonly SpreadDef[] = [
  {
    id: 'daily',
    name: l('Lá bài hôm nay', 'Card of the day'),
    tagline: l('Một thông điệp cho ngày mới', 'One message for today'),
    description: l('Rút một lá để lắng nghe năng lượng đang đồng hành cùng bạn hôm nay.', 'Draw a single card to hear the energy walking with you today.'),
    positions: [pos('today', 'Hôm nay', 'Today', 'Điều gì đang muốn được bạn chú ý hôm nay?', 'What wants your attention today?', 0, 0)],
  },
  {
    id: 'yesno',
    name: l('Có hay Không', 'Yes or No'),
    tagline: l('Câu hỏi nhanh, câu trả lời gọn', 'A quick question, a clear answer'),
    description: l('Nghĩ về một câu hỏi có thể trả lời bằng có hoặc không, rồi rút một lá.', 'Hold a question that can be answered yes or no, then draw one card.'),
    positions: [pos('answer', 'Câu trả lời', 'Answer', 'Lá bài nghiêng về phía nào?', 'Which way does the card lean?', 0, 0, { facet: 'advice' })],
  },
  {
    id: 'three',
    name: l('Quá khứ · Hiện tại · Tương lai', 'Past · Present · Future'),
    tagline: l('Nhìn rõ dòng chảy của một câu chuyện', 'See the flow of a story'),
    description: l('Ba lá bài kể lại điều đã dẫn bạn tới đây, điều đang diễn ra và hướng câu chuyện đang đi.', 'Three cards for what led here, what is unfolding, and where the story is heading.'),
    positions: [
      pos('past', 'Quá khứ', 'Past', 'Điều gì đã dẫn bạn tới hiện tại?', 'What led you here?', -1.2, 0),
      pos('present', 'Hiện tại', 'Present', 'Điều gì đang thực sự diễn ra?', 'What is really happening now?', 0, 0),
      pos('future', 'Tương lai', 'Future', 'Câu chuyện đang đi về đâu nếu bạn giữ hướng này?', 'Where is this heading if you stay the course?', 1.2, 0),
    ],
  },
  {
    id: 'love',
    name: l('Tình yêu', 'Love'),
    tagline: l('Bạn, người ấy và sợi dây ở giữa', 'You, them, and the thread between'),
    description: l('Năm lá bài soi vào hai trái tim, điều gắn kết, thử thách và hướng đi của mối quan hệ.', 'Five cards on two hearts, what binds them, the challenge, and where it leads.'),
    positions: [
      pos('you', 'Bạn', 'You', 'Bạn đang mang điều gì vào mối quan hệ này?', 'What are you bringing to this bond?', -1.3, 0, { facet: 'love' }),
      pos('them', 'Người ấy', 'Them', 'Người ấy đang ở đâu trong lòng mình?', 'Where are they in their own heart?', 1.3, 0, { facet: 'love' }),
      pos('bond', 'Sợi dây', 'The bond', 'Điều gì đang gắn hai bạn lại?', 'What holds you two together?', 0, 0, { facet: 'love' }),
      pos('challenge', 'Thử thách', 'Challenge', 'Điều gì cần được nhìn thẳng?', 'What needs to be faced honestly?', 0, -1.12),
      pos('path', 'Hướng đi', 'Path', 'Mối quan hệ này đang muốn lớn lên theo hướng nào?', 'Which way does this bond want to grow?', 0, 1.12, { facet: 'advice' }),
    ],
  },
  {
    id: 'career',
    name: l('Sự nghiệp', 'Career'),
    tagline: l('Từ hiện trạng tới bước đi tiếp theo', 'From where you stand to the next step'),
    description: l('Năm lá bài cho công việc: bạn đang ở đâu, có gì trong tay, điều gì cản lối và nên làm gì.', 'Five cards for work: where you stand, what you hold, what blocks you, and what to do.'),
    positions: [
      pos('now', 'Hiện trạng', 'Now', 'Công việc của bạn đang thực sự ở đâu?', 'Where does your work truly stand?', -2.4, 0, { facet: 'career' }),
      pos('strength', 'Thế mạnh', 'Strength', 'Bạn đang có gì trong tay?', 'What do you have going for you?', -1.2, 0.5, { facet: 'career' }),
      pos('block', 'Trở ngại', 'Obstacle', 'Điều gì đang cản bước?', 'What stands in the way?', 0, 0, { facet: 'career' }),
      pos('action', 'Hành động', 'Action', 'Bước đi nào đáng làm nhất lúc này?', 'Which step is most worth taking now?', 1.2, 0.5, { facet: 'advice' }),
      pos('outcome', 'Kết quả', 'Outcome', 'Con đường này dẫn tới đâu?', 'Where does this road lead?', 2.4, 0, { facet: 'career' }),
    ],
  },
  {
    id: 'celtic',
    name: l('Thập tự Celtic', 'Celtic Cross'),
    tagline: l('Bức tranh toàn cảnh cho câu hỏi lớn', 'The full picture for a big question'),
    description: l('Mười lá bài kinh điển: cốt lõi vấn đề, gốc rễ, điều sắp tới, chính bạn, hoàn cảnh và kết quả.', 'The classic ten cards: the heart of the matter, its roots, what is coming, you, your surroundings and the outcome.'),
    positions: [
      pos('present', 'Hiện tại', 'Present', 'Cốt lõi của vấn đề là gì?', 'What is the heart of the matter?', -1, 0),
      pos('cross', 'Thử thách', 'Challenge', 'Điều gì đang chắn ngang?', 'What crosses you?', -1, 0, { rot: 90 }),
      pos('root', 'Gốc rễ', 'Foundation', 'Nền móng sâu xa của chuyện này?', 'What lies at the root?', -1, -1.15),
      pos('past', 'Vừa qua', 'Recent past', 'Điều gì đang lùi lại phía sau?', 'What is passing behind you?', -2.3, 0),
      pos('crown', 'Tiềm năng', 'Potential', 'Điều tốt nhất có thể đạt tới?', 'What is the best that can be reached?', -1, 1.15),
      pos('near', 'Sắp tới', 'Near future', 'Điều gì đang đến gần?', 'What is approaching?', 0.3, 0),
      pos('self', 'Bản thân', 'Yourself', 'Bạn đang nhìn mình thế nào?', 'How do you see yourself in this?', 2.2, -1.65),
      pos('around', 'Hoàn cảnh', 'Surroundings', 'Người và việc quanh bạn tác động ra sao?', 'How do people and events around you weigh in?', 2.2, -0.55),
      pos('hopes', 'Hy vọng & nỗi sợ', 'Hopes & fears', 'Bạn mong và ngại điều gì?', 'What do you hope for, and fear?', 2.2, 0.55),
      pos('outcome', 'Kết quả', 'Outcome', 'Mọi thứ đang hướng tới đâu?', 'Where is it all heading?', 2.2, 1.65, { facet: 'advice' }),
    ],
  },
  {
    id: 'zodiac',
    name: l('Vòng hoàng đạo', 'Zodiac wheel'),
    tagline: l('Mười hai lĩnh vực đời sống trong năm tới', 'Twelve areas of life for the year ahead'),
    description: l('Mười hai lá bài xếp như một bản đồ sao, mỗi lá cho một cung nhà.', 'Twelve cards laid like a chart wheel, one for each house.'),
    positions: zodiacPositions,
  },
];

export function getSpread(id: string): SpreadDef {
  const s = SPREADS.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown spread: ${id}`);
  return s;
}
