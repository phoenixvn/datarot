/**
 * Daily horoscope built from the REAL sky: for a sun sign, the Moon, Venus and Mars are placed in
 * whole-sign "solar houses" counted from that sign, and the text follows where they fall today.
 */
import { chartPointsAt, moonInfo, type MoonInfo } from '@/astro';
import { createRng, dayKey } from '@/core/rng';
import type { ChartPoint, DrawnCard, Locale, PlanetId, SignId } from '@/core/types';
import { SIGNS, getSign } from '@/data/astro/meta';
import { dailyDraw } from '@/features/reading/draw';

type Lines = Record<Locale, string[]>;

/** index 0 unused; 1..12 = solar house of the Moon */
const MOON: Lines = {
  vi: ['',
    'Trăng đi qua chính cung của bạn: cảm xúc lên tiếng rõ ràng, và bạn có quyền đặt mình lên trước hôm nay.',
    'Trăng soi vào chuyện tiền bạc và giá trị: một ngày tốt để xem lại điều gì thực sự đáng với bạn.',
    'Trăng khuấy động trí tò mò: những cuộc trò chuyện ngắn, tin nhắn và ý tưởng nhỏ lại mở ra điều thú vị.',
    'Trăng kéo bạn về với tổ ấm: hãy dành thời gian cho gia đình hoặc chỉ đơn giản là ở nhà cho lòng lắng lại.',
    'Trăng thắp lên niềm vui: sáng tạo, hẹn hò, chơi đùa — hôm nay hãy cho phép mình tận hưởng.',
    'Trăng nhắc bạn chăm chút những việc nhỏ: sắp xếp lại lịch, thói quen và cách bạn chăm sóc cơ thể.',
    'Trăng chiếu vào các mối quan hệ một-một: lắng nghe người đối diện sẽ cho bạn nhiều hơn là cố thuyết phục.',
    'Trăng chạm vào tầng sâu: một cảm xúc cũ có thể trồi lên — đừng né, nó đến để được buông.',
    'Trăng mở rộng tầm nhìn: học một điều mới, lên kế hoạch cho một chuyến đi, hoặc nhìn chuyện cũ bằng góc khác.',
    'Trăng đưa bạn ra ánh sáng: việc bạn làm hôm nay dễ được nhìn thấy, nên hãy làm cho tử tế.',
    'Trăng hướng về bạn bè và những ước mơ chung: một lời rủ rê tưởng vu vơ có thể thành cơ hội.',
    'Trăng lui vào hậu trường: hôm nay hợp để nghỉ ngơi, khép lại việc dang dở và nghe trực giác của mình.',
  ],
  en: ['',
    'The Moon crosses your own sign: feelings speak plainly, and you are allowed to put yourself first today.',
    'The Moon lights up money and values: a good day to ask what is truly worth it to you.',
    'The Moon stirs your curiosity: short talks, messages and small ideas open something interesting.',
    'The Moon draws you home: give time to family, or simply stay in and let your heart settle.',
    'The Moon kindles joy: create, flirt, play — let yourself enjoy today.',
    'The Moon asks you to tend the small things: your schedule, your habits, how you look after your body.',
    'The Moon shines on one-to-one bonds: listening will give you more than persuading.',
    'The Moon touches the deep layer: an old feeling may surface — it has come to be released, not avoided.',
    'The Moon widens the horizon: learn something, plan a trip, or look at an old matter from a new angle.',
    'The Moon puts you in the light: what you do today is easily seen, so do it well.',
    'The Moon turns toward friends and shared dreams: a casual invitation may become an opening.',
    'The Moon retreats backstage: a day to rest, close loose ends and hear your intuition.',
  ],
};

const VENUS: Lines = {
  vi: ['',
    'Sao Kim ở trong cung bạn khiến bạn cuốn hút tự nhiên — cứ là chính mình là đủ.',
    'Tình cảm lúc này cần sự vững vàng: những cử chỉ thiết thực nói nhiều hơn lời hoa mỹ.',
    'Một tin nhắn duyên dáng hay câu đùa đúng lúc có thể làm ấm lại một mối quan hệ.',
    'Tình yêu tìm thấy bạn ở những khoảnh khắc đời thường, trong căn bếp hay bữa cơm nhà.',
    'Đây là mùa lãng mạn của bạn: hãy hẹn hò, tán tỉnh và để trái tim được chơi.',
    'Yêu thương hôm nay nằm ở sự quan tâm nhỏ nhặt: nhớ điều người kia thích, giúp một tay.',
    'Sao Kim soi vào chuyện đôi lứa: mối quan hệ nghiêm túc được ưu ái, hãy nói điều bạn trân trọng.',
    'Cảm xúc sâu và mãnh liệt hơn thường lệ; sự chân thật sẽ gắn hai người lại gần hơn.',
    'Trái tim bạn muốn được phiêu lưu: người đến từ một thế giới khác bạn lại dễ làm bạn rung động.',
    'Chuyện tình cảm và công việc dễ đan vào nhau; giữ ranh giới rõ sẽ giúp cả hai cùng đẹp.',
    'Tình bạn có thể chớm thành điều gì hơn thế, hoặc bạn bè chính là người mang duyên đến.',
    'Có một tình cảm đang lặng lẽ lớn lên; chưa cần gọi tên, cứ để nó chín.',
  ],
  en: ['',
    'Venus in your sign makes you naturally magnetic — being yourself is enough.',
    'Love wants steadiness now: practical gestures say more than pretty words.',
    'A graceful message or a well-timed joke can warm a bond again.',
    'Love finds you in ordinary moments, in the kitchen or over a home-cooked meal.',
    'This is your romantic season: date, flirt and let your heart play.',
    'Affection lives in small attentions today: remember what they like, lend a hand.',
    'Venus lights up partnership: committed bonds are favoured — say what you treasure.',
    'Feelings run deeper and fiercer than usual; honesty will draw two people closer.',
    'Your heart wants adventure: someone from a different world may move you.',
    'Love and work easily intertwine; clear boundaries keep both beautiful.',
    'A friendship may tip into something more, or friends bring the introduction.',
    'An affection is quietly growing; no need to name it yet — let it ripen.',
  ],
};

const MARS: Lines = {
  vi: ['',
    'Sao Hỏa tiếp lửa cho bạn: năng lượng dồi dào, hợp để khởi động việc mình đã chần chừ.',
    'Động lực hôm nay hướng về thu nhập: chủ động đề xuất, nhưng đừng tiêu theo cơn hứng.',
    'Đầu óc bạn sắc và nhanh; chỉ cần cẩn thận lời nói kẻo thành tranh cãi.',
    'Năng lượng dồn về việc nhà cửa; dọn dẹp, sửa sang sẽ giúp giải tỏa bực bội.',
    'Bạn làm việc tốt nhất khi được sáng tạo theo cách riêng — hãy xin thêm khoảng tự do.',
    'Một ngày năng suất: chia việc lớn thành bước nhỏ và bạn sẽ đi rất xa.',
    'Hợp tác cần sự thẳng thắn; nói rõ kỳ vọng sẽ tránh được va chạm với đồng nghiệp.',
    'Bạn có sức tập trung hiếm thấy cho những việc cần đào sâu, nghiên cứu, giải quyết tận gốc.',
    'Tham vọng vươn xa: học thêm kỹ năng hoặc nhận việc vượt ngoài vùng quen thuộc.',
    'Sao Hỏa ở đỉnh sự nghiệp: bạn được nhìn thấy khi dám nhận trách nhiệm.',
    'Việc nhóm cần người cầm trịch — có thể chính là bạn, miễn là biết lắng nghe.',
    'Đừng ép mình chạy nước rút; làm lặng lẽ sau hậu trường hôm nay hiệu quả hơn.',
  ],
  en: ['',
    'Mars fuels you: plenty of energy to start what you have been putting off.',
    'Your drive points at income: make the proposal, but do not spend on impulse.',
    'Your mind is sharp and quick; just watch that words do not turn into quarrels.',
    'Energy gathers around the home; tidying and fixing things will release frustration.',
    'You work best when you can create in your own way — ask for more room.',
    'A productive day: break the big task into small steps and you will go far.',
    'Collaboration needs candour; stating expectations avoids friction with colleagues.',
    'You have rare focus for work that needs digging, research and getting to the root.',
    'Ambition reaches far: learn a new skill or take on work beyond the familiar.',
    'Mars sits at your career peak: you are seen when you dare to take responsibility.',
    'The group needs someone to steer — it may be you, as long as you listen.',
    'Do not force a sprint; quiet work behind the scenes is more effective today.',
  ],
};

const RETRO: Record<Locale, Partial<Record<PlanetId, string>>> = {
  vi: {
    mercury: 'Sao Thủy đang nghịch hành: đọc kỹ trước khi gửi, sao lưu dữ liệu và kiên nhẫn với những hiểu lầm.',
    venus: 'Sao Kim đang nghịch hành: chuyện cũ, người cũ có thể quay lại để bạn nhìn cho rõ lòng mình.',
    mars: 'Sao Hỏa đang nghịch hành: đừng ép tiến độ; xem lại chiến lược sẽ có ích hơn là lao tới.',
  },
  en: {
    mercury: 'Mercury is retrograde: reread before sending, back things up and be patient with misunderstandings.',
    venus: 'Venus is retrograde: old stories and old flames may return so you can see your heart clearly.',
    mars: 'Mars is retrograde: do not force the pace; revisiting strategy helps more than charging ahead.',
  },
};

export interface Horoscope {
  sign: SignId;
  date: Date;
  overview: string;
  love: string;
  work: string;
  notes: string[];
  /** 1..5 */
  scores: { love: number; work: number; energy: number; luck: number };
  luckyNumber: number;
  luckyColor: { name: Record<Locale, string>; hex: string };
  moon: MoonInfo;
  moonHouse: number;
  retrogrades: PlanetId[];
  points: ChartPoint[];
  card: DrawnCard;
}

const COLORS = [
  { name: { vi: 'Vàng kim', en: 'Gold' }, hex: '#d8b05a' }, { name: { vi: 'Xanh ngọc', en: 'Teal' }, hex: '#49c2dc' },
  { name: { vi: 'Đỏ san hô', en: 'Coral' }, hex: '#ff7a45' }, { name: { vi: 'Tím oải hương', en: 'Lavender' }, hex: '#9b7bff' },
  { name: { vi: 'Xanh lá', en: 'Green' }, hex: '#7cc47a' }, { name: { vi: 'Hồng phấn', en: 'Rose' }, hex: '#ec6f92' },
  { name: { vi: 'Trắng ngà', en: 'Ivory' }, hex: '#f1e8d2' }, { name: { vi: 'Xanh thiên thanh', en: 'Sky blue' }, hex: '#b6c4ff' },
];

const houseFrom = (sign: SignId, other: SignId): number => ((getSign(other).index - getSign(sign).index + 12) % 12) + 1;

export function horoscope(sign: SignId, date: Date, locale: Locale): Horoscope {
  const points = chartPointsAt(date);
  const by = (id: PlanetId): ChartPoint => points.find((p) => p.id === id)!;
  const moon = moonInfo(date);
  const moonHouse = houseFrom(sign, moon.sign);
  const venusHouse = houseFrom(sign, by('venus').sign);
  const marsHouse = houseFrom(sign, by('mars').sign);
  const retrogrades = (['mercury', 'venus', 'mars', 'jupiter', 'saturn'] as PlanetId[]).filter((id) => by(id).retrograde);
  const rng = createRng(`horo:${sign}:${dayKey(date)}`);

  // Trines (houses 1, 5, 9) flow, squares/oppositions (4, 7, 10) take effort.
  const flow = (h: number): number => ([1, 5, 9].includes(h) ? 1 : [3, 11].includes(h) ? 0.5 : [4, 7, 10].includes(h) ? -0.6 : 0);
  const score = (base: number): number => Math.max(1, Math.min(5, Math.round(3 + base * 1.4 + (rng.next() - 0.5) * 1.6)));
  const notes: string[] = [];
  for (const id of retrogrades) {
    const t = RETRO[locale][id];
    if (t) notes.push(t);
  }
  const ruler = by(getSign(sign).ruler);
  if (ruler.sign === sign && ruler.id !== 'moon') {
    notes.push(locale === 'vi' ? 'Hành tinh chủ quản đang ở chính cung của bạn — đây là mùa bạn mạnh nhất.' : 'Your ruling planet is in your own sign — this is your strongest season.');
  }
  return {
    sign,
    date,
    overview: MOON[locale][moonHouse],
    love: VENUS[locale][venusHouse],
    work: MARS[locale][marsHouse],
    notes,
    scores: {
      love: score(flow(venusHouse) - (by('venus').retrograde ? 0.4 : 0)),
      work: score(flow(marsHouse) - (by('mercury').retrograde ? 0.3 : 0)),
      energy: score(flow(moonHouse) + (moon.illumination - 0.5) * 0.6),
      luck: score(flow(houseFrom(sign, by('jupiter').sign))),
    },
    luckyNumber: 1 + rng.int(99),
    luckyColor: rng.pick(COLORS),
    moon,
    moonHouse,
    retrogrades,
    points,
    card: dailyDraw(`sign:${sign}`, date),
  };
}

export const ALL_SIGNS = SIGNS;
