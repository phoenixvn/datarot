/** Sky: the live star map for a place and time, with AR (gyroscope + camera) on phones. */
import { signal } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { chartPointsAt, moonInfo } from '@/astro';
import { locale, persisted } from '@/core/state';
import type { Place, SignId } from '@/core/types';
import { MOON_PHASE_NAME, PLANET_IDS, POINT_NAME, SIGNS, getSign } from '@/data/astro/meta';
import { DEFAULT_PLACE, nearestCity, searchCities } from '@/data/geo/cities';
import type { SkyPick } from '@/engine/api';
import { getEngine } from '@/engine/boot';
import type SkyStage from '@/engine/stages/sky/SkyStage';
import { Glyph } from '../components/Glyph';
import { Icon, L, Panel, chromeHidden, sheetOpen, toast } from '../ui';

const place = persisted<Place>('sky-place', DEFAULT_PLACE);
const picked = signal<SkyPick | null>(null);
const now = signal(new Date());
const rate = signal(1);
const ar = signal(false);
const lines = signal<'none' | 'zodiac' | 'all'>('all');
const labels = signal(true);
const query = signal('');

export default function SkyScreen() {
  const loc = locale.value;
  const stageP = () => getEngine().stage<SkyStage>('sky');

  useEffect(() => {
    const offs: Array<() => void> = [];
    void stageP().then((s) => {
      s.setPlace(place.value.lat, place.value.lon);
      s.timeRate = rate.value;
      offs.push(
        s.events.on('select', ({ pick }) => {
          picked.value = pick;
          if (pick) sheetOpen.value = true;
        }),
        s.events.on('time', ({ date }) => (now.value = date)),
        s.events.on('ar', ({ on }) => {
          ar.value = on;
          chromeHidden.value = on;
        }),
      );
    });
    return () => {
      offs.forEach((off) => off());
      chromeHidden.value = false;
      ar.value = false;
    };
  }, []);

  const setRate = (r: number) => {
    rate.value = r;
    void stageP().then((s) => (s.timeRate = r));
  };
  const jump = (date: Date) => void stageP().then((s) => s.setTime(date));
  const choose = (p: Place) => {
    place.value = p;
    query.value = '';
    void stageP().then((s) => s.setPlace(p.lat, p.lon));
  };
  const toggleAR = async () => {
    const s = await stageP();
    if (ar.value) return s.stopAR();
    const ok = await s.startAR(true);
    if (!ok) toast(L('Thiết bị này không có cảm biến hướng — hãy mở trên điện thoại.', 'No orientation sensors here — open this on a phone.'));
    else sheetOpen.value = false;
  };
  const find = (target: Parameters<SkyStage['lookAt']>[0]) =>
    void stageP().then((s) => {
      if (!s.lookAt(target)) toast(L('Đang ở dưới đường chân trời', 'Currently below the horizon'));
    });

  const fmt = new Intl.DateTimeFormat(loc === 'vi' ? 'vi-VN' : 'en-GB', { timeZone: place.value.tz, dateStyle: 'medium', timeStyle: 'short' });
  const moon = moonInfo(now.value);
  const p = picked.value;
  const planet = p?.kind === 'planet' ? chartPointsAt(now.value).find((x) => x.id === p.id) : null;

  if (ar.value) {
    return (
      <div class="float">
        <button class="pill on" onClick={toggleAR}><Icon name="ar" size={18} /> {L('Thoát AR', 'Exit AR')}</button>
        <span class="pill">{L('Kéo ngang để chỉnh la bàn', 'Drag sideways to calibrate')}</span>
        {p && <span class="pill on">{p.name}</span>}
      </div>
    );
  }

  return (
    <>
      <div class="float">
        <button class="pill" onClick={toggleAR}><Icon name="ar" size={18} /> AR</button>
      </div>
      <Panel>
        <div class="eyebrow">{L('Bầu trời', 'The sky')} · {place.value.name}</div>
        <div class="spread">
          <h1 class="title" style="font-size:22px">{fmt.format(now.value)}</h1>
          <button class="chip" onClick={() => { setRate(1); jump(new Date()); }}>{L('Bây giờ', 'Now')}</button>
        </div>
        <div class="row">
          {[[0, '❚❚'], [1, '1×'], [600, '10′/s'], [3600, '1h/s'], [-3600, '−1h/s']].map(([r, label]) => (
            <button class={`chip ${rate.value === r ? 'on' : ''}`} onClick={() => setRate(r as number)}>{label}</button>
          ))}
        </div>
        {p ? (
          <div class="stack" style="gap:8px">
            <hr class="rule" />
            <div class="spread"><h2 class="title">{p.name}</h2><button class="chip" onClick={() => (picked.value = null)}>✕</button></div>
            <div class="row">
              <span class="chip on">{p.kind === 'planet' ? L('Thiên thể', 'Body') : p.kind === 'star' ? L('Ngôi sao', 'Star') : L('Chòm sao', 'Constellation')}</span>
              {p.mag !== undefined && <span class="chip">{L('Cấp sao', 'Mag')} {p.mag.toFixed(1)}</span>}
              {p.alt !== undefined && <span class="chip">{L('Cao', 'Alt')} {p.alt.toFixed(0)}° · {L('Phương vị', 'Az')} {p.az!.toFixed(0)}°</span>}
              {planet && <span class="chip"><Glyph id={planet.sign} size={14} />{getSign(planet.sign).name[loc]}{planet.retrograde ? ' ℞' : ''}</span>}
            </div>
          </div>
        ) : (
          <p class="dim">{L('Kéo để nhìn quanh, chụm để phóng to, chạm vào sao hay chòm sao để gọi tên.', 'Drag to look around, pinch to zoom, tap a star or constellation to name it.')}</p>
        )}
        <hr class="rule" />
        <div class="eyebrow">{L('Tìm trên trời', 'Find in the sky')}</div>
        <div class="row">
          {PLANET_IDS.slice(0, 7).map((id) => <button class="chip" onClick={() => find({ kind: 'planet', id })}><Glyph id={id} size={14} />{POINT_NAME[id][loc]}</button>)}
        </div>
        <div class="sign-grid">
          {SIGNS.map((s) => <button onClick={() => find({ kind: 'sign', id: s.id as SignId })} title={s.name[loc]} aria-label={s.name[loc]}><Glyph id={s.id} size={20} /></button>)}
        </div>
        <div class="row">
          <span class="chip on"><Glyph id="moon" size={14} />{MOON_PHASE_NAME[moon.phase][loc]} · {Math.round(moon.illumination * 100)}%</span>
        </div>
        <hr class="rule" />
        <div class="eyebrow">{L('Hiển thị', 'Layers')}</div>
        <div class="row">
          {(['none', 'zodiac', 'all'] as const).map((m) => (
            <button class={`chip ${lines.value === m ? 'on' : ''}`} onClick={() => { lines.value = m; void stageP().then((s) => s.setLayers({ lines: m })); }}>
              {m === 'none' ? L('Ẩn hình', 'No figures') : m === 'zodiac' ? L('Hoàng đạo', 'Zodiac') : L('88 chòm sao', 'All 88')}
            </button>
          ))}
          <button class={`chip ${labels.value ? 'on' : ''}`} onClick={() => { labels.value = !labels.value; void stageP().then((s) => s.setLayers({ labels: labels.value })); }}>{L('Tên', 'Names')}</button>
        </div>
        <label class="field">{L('Nơi quan sát', 'Observing from')}
          <input class="input" value={query.value} placeholder={place.value.name} onInput={(e) => (query.value = (e.target as HTMLInputElement).value)} />
        </label>
        {query.value && <div class="suggest">{searchCities(query.value, 5).map((c) => <button onClick={() => choose(c)}>{c.name} <span class="dim">· {c.country}</span></button>)}</div>}
        <button class="btn ghost full" onClick={() => navigator.geolocation?.getCurrentPosition(
          (g) => choose({ ...nearestCity(g.coords.latitude, g.coords.longitude), lat: g.coords.latitude, lon: g.coords.longitude }),
          () => toast(L('Không lấy được vị trí', 'Could not get your location')),
        )}>{L('Dùng vị trí của tôi', 'Use my location')}</button>
      </Panel>
    </>
  );
}
