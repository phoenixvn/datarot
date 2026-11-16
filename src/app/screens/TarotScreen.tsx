/** Tarot: the spread menu and the reading session (shuffle → fan → pick → reveal → summary). */
import { signal } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { randomSeed, dayKey } from '@/core/rng';
import { addToJournal, locale, persisted, profile } from '@/core/state';
import type { DrawnCard, SpreadDef } from '@/core/types';
import { ELEMENT_NAME, POINT_NAME, getSign } from '@/data/astro/meta';
import { getCard, getCardText } from '@/data/tarot';
import { SPREADS, getSpread } from '@/data/tarot/spreads';
import { getEngine } from '@/engine/boot';
import type ReadingStage from '@/engine/stages/reading/ReadingStage';
import { dailyDraw, newReadingId, shuffleDeck, type ShuffledDeck } from '@/features/reading/draw';
import { positionReading, summarize, type Facet } from '@/features/reading/synthesis';
import { Glyph } from '../components/Glyph';
import { link, navigate, route } from '../router';
import { Icon, L, Panel, chromeHidden, sheetOpen, toast } from '../ui';

type Phase = 'ask' | 'pick' | 'reveal';
const phase = signal<Phase>('ask');
const shuffles = signal(0);
const picked = signal(0);
const cards = signal<Array<DrawnCard | null>>([]);
const revealed = signal<boolean[]>([]);
const current = signal<number | null>(null);
const showSummary = signal(false);
const question = signal('');
const facet = signal<Facet | null>(null);
const busy = signal(false);
const anonId = persisted('anon', randomSeed());
const dailyDone = persisted<string>('daily-drawn', '');

let deck: ShuffledDeck = shuffleDeck();
let savedId: string | null = null;

function resetSession(): void {
  phase.value = 'ask';
  shuffles.value = 0;
  picked.value = 0;
  cards.value = [];
  revealed.value = [];
  current.value = null;
  showSummary.value = false;
  facet.value = null;
  busy.value = false;
  savedId = null;
  deck = shuffleDeck();
}

function Menu() {
  return (
    <Panel>
      <div class="eyebrow">Tarot</div>
      <h1 class="title">{L('Bạn muốn hỏi điều gì hôm nay?', 'What would you like to ask today?')}</h1>
      <div class="stack">
        {SPREADS.map((s) => (
          <a class="list-item" href={link(`/tarot/read/${s.id}`)}>
            <div>
              <div class="t">{s.name[locale.value]}</div>
              <div class="dim">{s.tagline[locale.value]}</div>
            </div>
            <span class="n">{s.positions.length} {L('lá', s.positions.length > 1 ? 'cards' : 'card')}</span>
          </a>
        ))}
      </div>
      <div class="row">
        <a class="btn ghost" style="flex:1" href={link('/library')}>{L('Thư viện bài', 'Card library')}</a>
        <a class="btn ghost" style="flex:1" href={link('/journal')}>{L('Nhật ký', 'Journal')}</a>
      </div>
    </Panel>
  );
}

function Session({ spread }: { spread: SpreadDef }) {
  const loc = locale.value;
  const n = spread.positions.length;
  const isDaily = spread.id === 'daily';

  useEffect(() => {
    resetSession();
    let stage: ReadingStage | null = null;
    const offs: Array<() => void> = [];
    void getEngine().stage<ReadingStage>('reading').then(async (s) => {
      stage = s;
      await s.reset();
      offs.push(
        s.events.on('pick', ({ fanIndex, slot }) => {
          const who = profile.value.name || anonId.value;
          const drawn: DrawnCard = isDaily ? dailyDraw(who) : { cardId: deck.order[fanIndex], reversed: deck.reversed[fanIndex] };
          s.setSlotCard(slot, drawn);
          const next = cards.value.slice();
          next[slot] = drawn;
          cards.value = next;
          picked.value = slot + 1;
        }),
        s.events.on('picksComplete', () => {
          phase.value = 'reveal';
          revealed.value = new Array(n).fill(false);
        }),
        s.events.on('slotTap', ({ slot }) => {
          if (slot < 0) return void select(null);
          if (!revealed.value[slot]) void s.reveal(slot);
          else void select(slot);
        }),
        s.events.on('revealed', ({ slot }) => {
          const r = revealed.value.slice();
          r[slot] = true;
          revealed.value = r;
          if (n === 1 || !busy.value) void select(slot);
          if (r.every(Boolean)) finish();
        }),
      );
    });
    return () => {
      offs.forEach((off) => off());
      void stage?.reset();
    };
  }, [spread.id]);

  const stageP = () => getEngine().stage<ReadingStage>('reading');
  const select = async (slot: number | null) => {
    current.value = slot;
    showSummary.value = false;
    facet.value = null;
    sheetOpen.value = true;
    void (await stageP()).focus(slot);
  };
  const finish = () => {
    if (savedId) return;
    savedId = newReadingId();
    addToJournal({ id: savedId, at: new Date().toISOString(), spreadId: spread.id, question: question.value || undefined, cards: cards.value as DrawnCard[], locale: loc });
    if (isDaily) dailyDone.value = dayKey();
    if (n > 1) setTimeout(() => (showSummary.value = true), 1200);
  };

  const xr = getEngine().xr;
  const inAR = xr.mode.value === 'webxr';
  useEffect(() => {
    chromeHidden.value = inAR;
  }, [inAR]);
  const toggleAR = async () => {
    if (inAR) return void xr.stop();
    try {
      await xr.startAR({ content: (await stageP()).root, footprint: 0.9, domOverlay: document.getElementById('app') ?? undefined });
      toast(L('Hướng máy xuống mặt bàn, chạm để đặt bàn bài', 'Point at a table and tap to place the cards'));
    } catch {
      toast(L('Không mở được AR trên thiết bị này', 'AR could not start on this device'));
    }
  };
  const header = (
    <div class="spread">
      <a class="pill" href={link('/tarot')} aria-label={L('Quay lại', 'Back')}><Icon name="back" size={16} /></a>
      <div class="eyebrow" style="flex:1">{spread.name[loc]}</div>
      {xr.support.value.immersiveAr && (
        <button class={`pill ${inAR ? 'on' : ''}`} onClick={toggleAR}><Icon name="ar" size={16} /> {inAR ? L('Thoát', 'Exit') : 'AR'}</button>
      )}
      {inAR && xr.placed.value && <button class="pill" onClick={() => xr.replace()}>{L('Đặt lại', 'Re-place')}</button>}
    </div>
  );

  if (phase.value === 'ask') {
    return (
      <Panel>
        {header}
        <p class="subtitle">{spread.description[loc]}</p>
        {!isDaily && (
          <label class="field">
            {L('Điều bạn muốn hỏi (không bắt buộc)', 'Your question (optional)')}
            <textarea class="input" rows={2} value={question.value} onInput={(e) => (question.value = (e.target as HTMLTextAreaElement).value)}
              placeholder={spread.id === 'yesno' ? L('Một câu hỏi có/không…', 'A yes/no question…') : L('Hãy nghĩ về nó khi xào bài…', 'Hold it in mind as you shuffle…')} />
          </label>
        )}
        <button class="btn full" disabled={busy.value} onClick={async () => {
          busy.value = true;
          deck = shuffleDeck();
          await (await stageP()).shuffle();
          shuffles.value++;
          busy.value = false;
        }}>{shuffles.value ? L('Xào thêm lần nữa', 'Shuffle again') : L('Xào bài', 'Shuffle')}</button>
        {shuffles.value > 0 && (
          <button class="btn ghost full" disabled={busy.value} onClick={async () => {
            phase.value = 'pick';
            sheetOpen.value = false;
            await (await stageP()).beginPicking(spread);
          }}>{L('Trải bài để chọn', 'Fan the deck')}</button>
        )}
        {isDaily && dailyDone.value === dayKey() && <p class="dim">{L('Bạn đã rút lá bài hôm nay — rút lại vẫn sẽ là lá ấy.', 'You have already drawn today — drawing again gives the same card.')}</p>}
      </Panel>
    );
  }

  if (phase.value === 'pick') {
    return (
      <Panel>
        {header}
        <div class="spread">
          <p class="body">{L(`Lướt trên bộ bài rồi chạm để rút — ${picked.value}/${n}`, `Glide over the deck and tap to draw — ${picked.value}/${n}`)}</p>
        </div>
        <div class="meter"><i style={`width:${(picked.value / n) * 100}%`} /></div>
        <button class="btn ghost full" onClick={async () => void (await stageP()).autoPick()}>{L('Chọn giúp tôi', 'Pick for me')}</button>
      </Panel>
    );
  }

  // reveal / reading
  const allRevealed = revealed.value.length > 0 && revealed.value.every(Boolean);
  const drawn = cards.value as DrawnCard[];
  const slot = current.value;

  if (showSummary.value && allRevealed) {
    const sum = summarize(spread, drawn, loc, question.value);
    return (
      <Panel>
        {header}
        <h1 class="title">{sum.headline}</h1>
        {sum.verdict && <div class="verdict">{sum.verdict === 'yes' ? L('CÓ', 'YES') : sum.verdict === 'no' ? L('KHÔNG', 'NO') : L('CHƯA RÕ', 'UNCLEAR')}</div>}
        <div class="row">
          <span class="chip">{L(`${sum.stats.majors} Ẩn Chính`, `${sum.stats.majors} Major`)}</span>
          <span class="chip">{L(`${sum.stats.reversed} lá ngược`, `${sum.stats.reversed} reversed`)}</span>
          {sum.stats.dominantElement && <span class="chip on"><Glyph id={sum.stats.dominantElement} size={14} />{ELEMENT_NAME[sum.stats.dominantElement][loc]}</span>}
        </div>
        {sum.paragraphs.map((p) => <p class="body">{p}</p>)}
        <hr class="rule" />
        <p class="subtitle">{sum.advice}</p>
        <div class="row">
          {drawn.map((d, i) => (
            <button class="chip" onClick={() => void select(i)}>{i + 1}. {getCard(d.cardId).name[loc]}</button>
          ))}
        </div>
        <button class="btn full" onClick={async () => { await (await stageP()).reset(); resetSession(); }}>{L('Trải bài mới', 'New reading')}</button>
      </Panel>
    );
  }

  if (slot !== null && drawn[slot] && revealed.value[slot]) {
    const d = drawn[slot];
    const card = getCard(d.cardId);
    const r = positionReading(spread, slot, d, loc, facet.value ?? undefined);
    const text = getCardText(d.cardId, loc);
    const f = facet.value ?? spread.positions[slot].facet ?? 'general';
    const facets: Array<[Facet, string, string]> = [['general', 'Tổng quan', 'Overview'], ['love', 'Tình yêu', 'Love'], ['career', 'Công việc', 'Work'], ['advice', 'Lời khuyên', 'Advice']];
    const others = revealed.value.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    const at = others.indexOf(slot);
    return (
      <Panel>
        {header}
        {n > 1 && <div class="dim">{slot + 1}. {r.positionLabel} — {r.prompt}</div>}
        <div class="spread">
          <h1 class="title">{r.cardName}</h1>
          {d.reversed && <span class="badge">{L('Ngược', 'Reversed')}</span>}
        </div>
        <p class="subtitle">{text.essence}</p>
        <div class="row">
          {r.keywords.map((k) => <span class="chip">{k}</span>)}
          {card.astro.planet && <span class="chip on"><Glyph id={card.astro.planet} size={14} />{POINT_NAME[card.astro.planet][loc]}</span>}
          {card.astro.sign && <span class="chip on"><Glyph id={card.astro.sign} size={14} />{getSign(card.astro.sign).name[loc]}</span>}
        </div>
        <div class="row">
          {facets.map(([id, vi, en]) => <button class={`chip ${f === id ? 'on' : ''}`} onClick={() => (facet.value = id)}>{L(vi, en)}</button>)}
        </div>
        <p class="body">{r.text}</p>
        {f !== 'advice' && <p class="subtitle">{r.advice}</p>}
        <div class="row">
          {others.length > 1 && <button class="btn ghost" onClick={() => void select(others[(at + others.length - 1) % others.length])}>‹</button>}
          <button class="btn ghost" style="flex:1" onClick={() => void select(null)}>{L('Về bàn bài', 'Back to the table')}</button>
          {others.length > 1 && <button class="btn ghost" onClick={() => void select(others[(at + 1) % others.length])}>›</button>}
        </div>
        {allRevealed && n > 1 && <button class="btn full" onClick={() => { showSummary.value = true; void select(null).then(() => (showSummary.value = true)); }}>{L('Xem tổng kết', 'See the summary')}</button>}
        {allRevealed && n === 1 && (
          <>
            {spread.id === 'yesno' && <div class="verdict">{(() => { const v = summarize(spread, drawn, loc).verdict; return v === 'yes' ? L('CÓ', 'YES') : v === 'no' ? L('KHÔNG', 'NO') : L('CHƯA RÕ', 'UNCLEAR'); })()}</div>}
            <button class="btn full" onClick={async () => { await (await stageP()).reset(); resetSession(); }}>{L('Rút lần nữa', 'Draw again')}</button>
          </>
        )}
      </Panel>
    );
  }

  return (
    <Panel>
      {header}
      <p class="body">{allRevealed ? L('Chạm vào một lá để đọc lại.', 'Tap a card to read it again.') : L('Chạm từng lá để lật.', 'Tap each card to turn it over.')}</p>
      {!allRevealed && n > 1 && (
        <button class="btn ghost full" disabled={busy.value} onClick={async () => {
          busy.value = true;
          await (await stageP()).revealAll();
          busy.value = false;
        }}>{L('Lật tất cả', 'Reveal all')}</button>
      )}
      {allRevealed && n > 1 && <button class="btn full" onClick={() => (showSummary.value = true)}>{L('Xem tổng kết', 'See the summary')}</button>}
    </Panel>
  );
}

export default function TarotScreen() {
  const seg = route.value.segments;
  if (seg[1] === 'read' && seg[2]) {
    let spread: SpreadDef | null = null;
    try {
      spread = getSpread(seg[2]);
    } catch {
      toast(L('Không tìm thấy kiểu trải bài', 'Unknown spread'));
      navigate('/tarot', { replace: true });
    }
    if (spread) return <Session key={spread.id} spread={spread} />;
  }
  return <Menu />;
}
