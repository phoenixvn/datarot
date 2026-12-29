/** Library: all 78 cards with their upright and reversed meanings. */
import { signal } from '@preact/signals';
import { locale } from '@/core/state';
import type { CardId } from '@/core/types';
import { POINT_NAME, getSign } from '@/data/astro/meta';
import { DECK, SUIT_NAME, getCard, getCardText } from '@/data/tarot';
import { Glyph } from '../components/Glyph';
import { CardArt, L, Panel } from '../ui';

const group = signal<'major' | 'wands' | 'cups' | 'swords' | 'pentacles'>('major');
const open = signal<CardId | null>(null);
const rev = signal(false);

export default function LibraryScreen() {
  const loc = locale.value;
  if (open.value) {
    const card = getCard(open.value);
    const t = getCardText(card.id, loc);
    const o = rev.value ? 'rev' : 'up';
    return (
      <Panel>
        <div class="spread">
          <button class="chip" onClick={() => (open.value = null)}>‹ {L('Thư viện', 'Library')}</button>
          <div class="row">
            <button class={`chip ${!rev.value ? 'on' : ''}`} onClick={() => (rev.value = false)}>{L('Xuôi', 'Upright')}</button>
            <button class={`chip ${rev.value ? 'on' : ''}`} onClick={() => (rev.value = true)}>{L('Ngược', 'Reversed')}</button>
          </div>
        </div>
        <CardArt id={card.id} width={420} reversed={rev.value} />
        <h1 class="title" style="text-align:center">{card.name[loc]}</h1>
        <p class="subtitle" style="text-align:center">{t.essence}</p>
        <div class="row" style="justify-content:center">
          {t.keywords[o].map((k) => <span class="chip">{k}</span>)}
          {card.astro.planet && <span class="chip on"><Glyph id={card.astro.planet} size={14} />{POINT_NAME[card.astro.planet][loc]}</span>}
          {card.astro.sign && <span class="chip on"><Glyph id={card.astro.sign} size={14} />{getSign(card.astro.sign).name[loc]}</span>}
        </div>
        <p class="body">{t.general[o]}</p>
        <div class="eyebrow">{L('Tình yêu', 'Love')}</div>
        <p class="body">{t.love[o]}</p>
        <div class="eyebrow">{L('Công việc', 'Work')}</div>
        <p class="body">{t.career[o]}</p>
        <p class="subtitle">{t.advice[o]}</p>
      </Panel>
    );
  }
  const groups = [['major', L('Ẩn Chính', 'Major')], ...(['wands', 'cups', 'swords', 'pentacles'] as const).map((s) => [s, SUIT_NAME[s][loc]])] as Array<[typeof group.value, string]>;
  return (
    <Panel>
      <div class="eyebrow">{L('Thư viện 78 lá bài', 'The 78 cards')}</div>
      <div class="row">
        {groups.map(([id, name]) => <button class={`chip ${group.value === id ? 'on' : ''}`} onClick={() => (group.value = id)}>{name}</button>)}
      </div>
      <div class="card-grid">
        {DECK.filter((c) => c.id.startsWith(group.value)).map((c) => (
          <button class="card-thumb" key={c.id} onClick={() => { rev.value = false; open.value = c.id; }} aria-label={c.name[loc]}>
            <CardArt id={c.id} width={180} class="" />
          </button>
        ))}
      </div>
    </Panel>
  );
}
