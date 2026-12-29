/** Natal chart: birth form → the wheel in 3D + placements, big three and aspects. */
import { signal } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { computeChart, lunarInfo, zonedToUtc } from '@/astro';
import { locale, profile, settings } from '@/core/state';
import type { NatalChart, Place, PointId } from '@/core/types';
import { ELEMENT_NAME, POINT_NAME, getAspect, getPlacementText, getSign, getAspectText } from '@/data/astro';
import { DEFAULT_PLACE, searchCities } from '@/data/geo/cities';
import { getEngine } from '@/engine/boot';
import type NatalStage from '@/engine/stages/natal/NatalStage';
import { Glyph } from '../components/Glyph';
import { L, Panel } from '../ui';

const editing = signal(false);
const focused = signal<PointId | null>(null);
const query = signal('');
const draft = signal<{ name: string; date: string; time: string; unknown: boolean; place: Place }>({ name: '', date: '', time: '12:00', unknown: false, place: DEFAULT_PLACE });

function Form() {
  const d = draft.value;
  const set = (patch: Partial<typeof d>) => (draft.value = { ...d, ...patch });
  const matches = query.value ? searchCities(query.value, 5) : [];
  return (
    <Panel>
      <div class="eyebrow">{L('Bản đồ sao', 'Natal chart')}</div>
      <h1 class="title">{L('Bầu trời lúc bạn chào đời', 'The sky at your birth')}</h1>
      <label class="field">{L('Tên (không bắt buộc)', 'Name (optional)')}
        <input class="input" value={d.name} onInput={(e) => set({ name: (e.target as HTMLInputElement).value })} />
      </label>
      <label class="field">{L('Ngày sinh (dương lịch)', 'Date of birth')}
        <input class="input" type="date" value={d.date} min="1900-01-01" max="2100-12-31" onInput={(e) => set({ date: (e.target as HTMLInputElement).value })} />
      </label>
      <label class="field">{L('Giờ sinh', 'Time of birth')}
        <input class="input" type="time" value={d.time} disabled={d.unknown} onInput={(e) => set({ time: (e.target as HTMLInputElement).value })} />
      </label>
      <button class={`chip ${d.unknown ? 'on' : ''}`} onClick={() => set({ unknown: !d.unknown })}>{L('Tôi không rõ giờ sinh', 'I don’t know my birth time')}</button>
      <label class="field">{L('Nơi sinh', 'Place of birth')}
        <input class="input" value={query.value || d.place.name} onFocus={() => (query.value = ' ')} onInput={(e) => (query.value = (e.target as HTMLInputElement).value)} placeholder={L('Gõ tên thành phố…', 'Type a city…')} />
      </label>
      {query.value && (
        <div class="suggest">
          {(matches.length ? matches : searchCities('', 6)).map((p) => (
            <button onClick={() => { set({ place: p }); query.value = ''; }}>{p.name} <span class="dim">· {p.country}</span></button>
          ))}
        </div>
      )}
      <button class="btn full" disabled={!d.date} onClick={() => {
        profile.value = { name: d.name, birth: { date: d.date, time: d.unknown ? null : d.time, place: d.place } };
        editing.value = false;
      }}>{L('Lập bản đồ sao', 'Cast my chart')}</button>
      <p class="dim">{L('Dữ liệu chỉ lưu trên máy của bạn.', 'Your data stays on this device.')}</p>
    </Panel>
  );
}

const deg = (d: number): string => `${Math.floor(d)}°${String(Math.floor((d % 1) * 60)).padStart(2, '0')}′`;

function Result({ chart }: { chart: NatalChart }) {
  const loc = locale.value;
  const birth = profile.value.birth!;
  const big: PointId[] = chart.timeKnown ? ['sun', 'moon', 'asc'] : ['sun', 'moon'];
  const lunar = lunarInfo(zonedToUtc(birth.date, birth.time ?? '12:00', birth.place.tz));
  const focus = (id: PointId | null) => {
    focused.value = focused.value === id ? null : id;
    void getEngine().stage<NatalStage>('natal').then((s) => s.focus(focused.value));
  };
  const elMax = Math.max(...Object.values(chart.elements));
  const f = focused.value ? chart.points.find((p) => p.id === focused.value) : null;
  return (
    <Panel>
      <div class="spread">
        <div class="eyebrow">{profile.value.name || L('Bản đồ sao của bạn', 'Your natal chart')}</div>
        <button class="chip" onClick={() => { const b = birth; draft.value = { name: profile.value.name, date: b.date, time: b.time ?? '12:00', unknown: b.time === null, place: b.place }; editing.value = true; }}>{L('Sửa', 'Edit')}</button>
      </div>
      <p class="dim">{birth.date} · {birth.time ?? L('không rõ giờ', 'time unknown')} · {birth.place.name}</p>
      <p class="subtitle">
        {loc === 'vi' ? `Âm lịch: ${lunar.day}/${lunar.month}${lunar.leap ? ' nhuận' : ''} năm ${lunar.yearName.vi} — tuổi ${lunar.animal.vi}, mệnh ${lunar.napAm.vi} (${lunar.element.vi})`
          : `Lunar: ${lunar.day}/${lunar.month} of ${lunar.yearName.en} — year of the ${lunar.animal.en}, ${lunar.napAm.en} (${lunar.element.en})`}
      </p>
      {big.map((id) => {
        const p = chart.points.find((x) => x.id === id)!;
        return (
          <div class="stack" style="gap:6px">
            <div class="row"><span class="chip on"><Glyph id={id} size={15} />{POINT_NAME[id][loc]}</span><span class="chip"><Glyph id={p.sign} size={15} />{getSign(p.sign).name[loc]} {deg(p.signDeg)}</span></div>
            <p class="body">{getPlacementText(id, p.sign, loc)}</p>
          </div>
        );
      })}
      <hr class="rule" />
      <div class="eyebrow">{L('Cân bằng nguyên tố', 'Element balance')}</div>
      {(Object.keys(chart.elements) as Array<keyof typeof chart.elements>).map((e) => (
        <div class="row" style="flex-wrap:nowrap">
          <span style="width:64px" class="dim">{ELEMENT_NAME[e][loc]}</span>
          <div class="meter" style="flex:1"><i style={`width:${(chart.elements[e] / elMax) * 100}%`} /></div>
        </div>
      ))}
      <hr class="rule" />
      <div class="eyebrow">{L('Các hành tinh — chạm để soi', 'Planets — tap to highlight')}</div>
      <table class="table">
        <tbody>
          {chart.points.map((p) => (
            <tr class={focused.value === p.id ? 'on' : ''} onClick={() => focus(p.id)}>
              <td><Glyph id={p.id} size={16} /></td>
              <td>{POINT_NAME[p.id][loc]}{p.retrograde && p.id !== 'northNode' ? ' ℞' : ''}</td>
              <td><Glyph id={p.sign} size={15} /> {getSign(p.sign).name[loc]}</td>
              <td class="dim">{deg(p.signDeg)}</td>
              <td class="dim">{p.house ? `${L('Nhà', 'H')} ${p.house}` : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {f && getPlacementText(f.id, f.sign, loc) && <p class="body">{getPlacementText(f.id, f.sign, loc)}</p>}
      <hr class="rule" />
      <div class="eyebrow">{L('Góc chiếu nổi bật', 'Strongest aspects')}</div>
      {chart.aspects.slice(0, 8).map((a) => (
        <div class="stack" style="gap:4px">
          <div class="row">
            <span class="chip"><Glyph id={a.a} size={14} /><Glyph id={a.type} size={14} /><Glyph id={a.b} size={14} /></span>
            <span class="dim">{POINT_NAME[a.a][loc]} {getAspect(a.type).name[loc].toLowerCase()} {POINT_NAME[a.b][loc]} · {a.orb.toFixed(1)}°</span>
          </div>
          {getAspectText(a.a, a.b, a.type, loc) && <p class="body">{getAspectText(a.a, a.b, a.type, loc)}</p>}
        </div>
      ))}
    </Panel>
  );
}

export default function NatalScreen() {
  const birth = profile.value.birth;
  const system = settings.value.houseSystem;
  let chart: NatalChart | null = null;
  if (birth && !editing.value) {
    try {
      chart = computeChart(birth, { houseSystem: system });
    } catch {
      chart = null;
    }
  }
  useEffect(() => {
    focused.value = null;
    void getEngine().stage<NatalStage>('natal').then((s) => s.setChart(chart));
  }, [chart?.utc, chart?.place.name, chart?.timeKnown]);
  return chart ? <Result chart={chart} /> : <Form />;
}
