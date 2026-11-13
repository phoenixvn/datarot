/** Home: the hero wordmark over the floating trumps, today's sky in one line, and the five doors. */
import { lunarInfo, moonInfo } from '@/astro';
import { MOON_PHASE_NAME, getSign } from '@/data/astro/meta';
import { link } from '../router';
import { Icon, L, Panel } from '../ui';
import { locale } from '@/core/state';

export default function HomeScreen() {
  const now = new Date();
  const moon = moonInfo(now);
  const lunar = lunarInfo(now);
  const loc = locale.value;
  const tiles: Array<[string, string, string, string, string, string]> = [
    ['/tarot/read/daily', 'tarot', 'Lá bài hôm nay', 'Card of the day', 'Một thông điệp cho ngày mới', 'One message for today'],
    ['/tarot', 'tarot', 'Trải bài', 'Spreads', 'Ba lá, tình yêu, Thập tự Celtic…', 'Three cards, love, Celtic Cross…'],
    ['/horoscope', 'horoscope', 'Tử vi', 'Horoscope', 'Theo vị trí thật của các hành tinh', 'From the real positions of the planets'],
    ['/natal', 'natal', 'Bản đồ sao', 'Natal chart', 'Bầu trời lúc bạn chào đời', 'The sky at your birth'],
    ['/sky', 'sky', 'Bầu trời AR', 'Sky AR', 'Giơ máy lên, gọi tên từng vì sao', 'Raise your phone, name every star'],
    ['/fortune', 'fortune', 'Xin xăm', 'Fortune sticks', 'Lắc ống xăm, nhận một quẻ thơ', 'Shake the cup, receive a verse'],
  ];
  return (
    <>
      <div class="hero">
        <h1>DATAROT</h1>
        <p>{L('Tarot · Tử vi · Bản đồ sao', 'Tarot · Horoscope · Natal chart')}</p>
      </div>
      <Panel>
        <div class="eyebrow">{L('Hôm nay', 'Today')}</div>
        <p class="subtitle">
          {loc === 'vi'
            ? `${lunar.leap ? 'Nhuận ' : ''}Ngày ${lunar.day} tháng ${lunar.month} năm ${lunar.yearName.vi} · ${MOON_PHASE_NAME[moon.phase].vi}, Trăng ở ${getSign(moon.sign).name.vi}`
            : `Lunar day ${lunar.day}, month ${lunar.month}, year of the ${lunar.animal.en} · ${MOON_PHASE_NAME[moon.phase].en}, Moon in ${getSign(moon.sign).name.en}`}
        </p>
        <a class="btn full" href={link('/tarot/read/daily')}>{L('Rút lá bài hôm nay', 'Draw today’s card')}</a>
        <div class="tiles">
          {tiles.slice(1).map(([href, icon, vi, en, dvi, den]) => (
            <a class="tile" href={link(href)}>
              <Icon name={icon} />
              <b>{L(vi, en)}</b>
              <span>{L(dvi, den)}</span>
            </a>
          ))}
          <a class="tile" href={link('/library')}>
            <Icon name="tarot" />
            <b>{L('Thư viện 78 lá', 'The 78 cards')}</b>
            <span>{L('Ý nghĩa xuôi và ngược', 'Upright and reversed meanings')}</span>
          </a>
        </div>
        <p class="dim">{L('Để chiêm nghiệm và giải trí — không thay cho lời khuyên chuyên môn.', 'For reflection and fun — not a substitute for professional advice.')}</p>
      </Panel>
    </>
  );
}
