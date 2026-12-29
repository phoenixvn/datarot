/** Journal: past readings saved on this device. */
import { signal } from '@preact/signals';
import { journal, locale } from '@/core/state';
import type { ReadingRecord } from '@/core/types';
import { getCard } from '@/data/tarot';
import { SPREADS } from '@/data/tarot/spreads';
import { positionReading, summarize } from '@/features/reading/synthesis';
import { link } from '../router';
import { CardArt, L, Panel } from '../ui';

const open = signal<string | null>(null);

function Detail({ record }: { record: ReadingRecord }) {
  const loc = locale.value;
  const spread = SPREADS.find((s) => s.id === record.spreadId);
  if (!spread) return null;
  const sum = summarize(spread, record.cards, loc, record.question);
  return (
    <Panel>
      <div class="spread">
        <button class="chip" onClick={() => (open.value = null)}>‹ {L('Nhật ký', 'Journal')}</button>
        <button class="chip" onClick={() => { journal.value = journal.value.filter((r) => r.id !== record.id); open.value = null; }}>{L('Xóa', 'Delete')}</button>
      </div>
      <div class="eyebrow">{spread.name[loc]}</div>
      {record.question && <p class="subtitle">“{record.question}”</p>}
      <h1 class="title">{sum.headline}</h1>
      {sum.paragraphs.map((p) => <p class="body">{p}</p>)}
      <hr class="rule" />
      {record.cards.map((d, i) => {
        const r = positionReading(spread, i, d, loc);
        return (
          <div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:12px">
            <div style="width:72px;flex:none"><CardArt id={d.cardId} width={180} reversed={d.reversed} class="" /></div>
            <div class="stack" style="gap:4px">
              <div class="dim">{i + 1}. {r.positionLabel}</div>
              <b>{r.cardName}{d.reversed ? ` (${L('ngược', 'reversed')})` : ''}</b>
              <p class="body">{r.text}</p>
            </div>
          </div>
        );
      })}
    </Panel>
  );
}

export default function JournalScreen() {
  const loc = locale.value;
  const record = journal.value.find((r) => r.id === open.value);
  if (record) return <Detail record={record} />;
  const fmt = new Intl.DateTimeFormat(loc === 'vi' ? 'vi-VN' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <Panel>
      <div class="eyebrow">{L('Nhật ký trải bài', 'Reading journal')}</div>
      {journal.value.length === 0 && (
        <>
          <p class="body">{L('Chưa có lần trải bài nào được lưu.', 'No readings saved yet.')}</p>
          <a class="btn full" href={link('/tarot')}>{L('Trải bài ngay', 'Start a reading')}</a>
        </>
      )}
      {journal.value.map((r) => {
        const spread = SPREADS.find((s) => s.id === r.spreadId);
        return (
          <button class="list-item" onClick={() => (open.value = r.id)}>
            <div>
              <div class="t">{spread?.name[loc] ?? r.spreadId}</div>
              <div class="dim">{fmt.format(new Date(r.at))} · {r.cards.map((d) => getCard(d.cardId).name[loc]).slice(0, 3).join(', ')}{r.cards.length > 3 ? '…' : ''}</div>
            </div>
          </button>
        );
      })}
    </Panel>
  );
}
