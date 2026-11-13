/** Horoscope: pick a sign; the reading follows today's real Moon, Venus and Mars. */
import { useEffect } from 'preact/hooks';
import { sunSignOn } from '@/astro';
import { locale, persisted, profile } from '@/core/state';
import type { SignId } from '@/core/types';
import { ELEMENT_NAME, MOON_PHASE_NAME, POINT_NAME, SIGNS, getSign } from '@/data/astro/meta';
import { getSignProfile } from '@/data/astro';
import { getCard } from '@/data/tarot';
import { getEngine } from '@/engine/boot';
import type ZodiacStage from '@/engine/stages/zodiac/ZodiacStage';
import { horoscope } from '@/features/horoscope';
import { Glyph } from '../components/Glyph';
import { link } from '../router';
import { CardArt, L, Panel, Stars } from '../ui';

const chosen = persisted<SignId | ''>('horoscope-sign', '');
const dayOffset = persisted<number>('horoscope-offset', 0);

export default function HoroscopeScreen() {
  const loc = locale.value;
  const birth = profile.value.birth;
  const mine = birth ? sunSignOn(birth.date, birth.place.tz) : null;
  const sign = (chosen.value || mine || 'aries') as SignId;
  const date = new Date(Date.now() + dayOffset.value * 86400000);
  const h = horoscope(sign, date, loc);
  const meta = getSign(sign);
  const prof = getSignProfile(sign, loc);

  useEffect(() => {
    void getEngine().stage<ZodiacStage>('zodiac').then((s) => {
      s.setMoonPhase(h.moon.phaseAngle);
      void s.setSign(sign);
    });
  }, [sign, dayOffset.value]);

  const fmt = new Intl.DateTimeFormat(loc === 'vi' ? 'vi-VN' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  return (
    <Panel>
      <div class="eyebrow">{L('Tử vi theo thiên văn thật', 'Horoscope from the real sky')}</div>
      <div class="sign-grid">
        {SIGNS.map((s) => (
          <button class={s.id === sign ? 'on' : ''} onClick={() => (chosen.value = s.id)} aria-label={s.name[loc]} title={s.name[loc]}>
            <Glyph id={s.id} size={22} />
          </button>
        ))}
      </div>
      <div class="spread">
        <h1 class="title">{meta.name[loc]}</h1>
        {mine === sign && <span class="badge">{L('Cung của bạn', 'Your sign')}</span>}
      </div>
      <div class="row">
        <span class="chip"><Glyph id={meta.element} size={14} />{ELEMENT_NAME[meta.element][loc]}</span>
        <span class="chip"><Glyph id={meta.ruler} size={14} />{POINT_NAME[meta.ruler][loc]}</span>
        <span class="chip">{meta.from[1]}/{meta.from[0]} – {meta.to[1]}/{meta.to[0]}</span>
      </div>
      <div class="row">
        {[[-1, 'Hôm qua', 'Yesterday'], [0, 'Hôm nay', 'Today'], [1, 'Ngày mai', 'Tomorrow']].map(([o, vi, en]) => (
          <button class={`chip ${dayOffset.value === o ? 'on' : ''}`} onClick={() => (dayOffset.value = o as number)}>{L(vi as string, en as string)}</button>
        ))}
        <span class="dim">{fmt.format(date)}</span>
      </div>
      <p class="body">{h.overview}</p>
      <table class="table">
        <tbody>
          <tr><td>{L('Tình yêu', 'Love')}</td><td><Stars value={h.scores.love} /></td></tr>
          <tr><td>{L('Công việc', 'Work')}</td><td><Stars value={h.scores.work} /></td></tr>
          <tr><td>{L('Năng lượng', 'Energy')}</td><td><Stars value={h.scores.energy} /></td></tr>
          <tr><td>{L('May mắn', 'Luck')}</td><td><Stars value={h.scores.luck} /></td></tr>
        </tbody>
      </table>
      <div class="eyebrow">{L('Tình yêu', 'Love')}</div>
      <p class="body">{h.love}</p>
      <div class="eyebrow">{L('Công việc', 'Work')}</div>
      <p class="body">{h.work}</p>
      {h.notes.map((n) => <p class="subtitle">{n}</p>)}
      <hr class="rule" />
      <div class="eyebrow">{L('Bầu trời lúc này', 'The sky right now')}</div>
      <div class="row">
        <span class="chip on"><Glyph id="moon" size={14} />{MOON_PHASE_NAME[h.moon.phase][loc]} · {getSign(h.moon.sign).name[loc]} · {Math.round(h.moon.illumination * 100)}%</span>
        {h.points.slice(0, 7).filter((p) => p.id !== 'moon').map((p) => (
          <span class="chip"><Glyph id={p.id} size={14} /><Glyph id={p.sign} size={14} />{p.retrograde ? ' ℞' : ''}</span>
        ))}
      </div>
      <div class="row">
        <span class="chip">{L('Số may mắn', 'Lucky number')}: {h.luckyNumber}</span>
        <span class="chip"><i style={`width:12px;height:12px;border-radius:50%;background:${h.luckyColor.hex};display:inline-block`} />{h.luckyColor.name[loc]}</span>
      </div>
      <hr class="rule" />
      <div class="eyebrow">{L('Lá bài của cung hôm nay', 'Today’s card for the sign')}</div>
      <a href={link('/library')}><CardArt id={h.card.cardId} width={300} reversed={h.card.reversed} /></a>
      <p class="subtitle" style="text-align:center">{getCard(h.card.cardId).name[loc]}{h.card.reversed ? ` (${L('ngược', 'reversed')})` : ''}</p>
      {prof && (
        <>
          <hr class="rule" />
          <div class="eyebrow">{L('Chân dung', 'Portrait')}</div>
          <p class="subtitle">{prof.tagline}</p>
          <p class="body">{prof.summary}</p>
          <div class="row">{prof.strengths.map((s) => <span class="chip on">{s}</span>)}{prof.challenges.map((s) => <span class="chip">{s}</span>)}</div>
          <p class="verse">“{prof.mantra}”</p>
        </>
      )}
    </Panel>
  );
}
