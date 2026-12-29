/**
 * Card art contact sheet (2D canvases, no WebGL).
 *   /dev/cards.html                      → all 78 faces + the back, 280 px wide
 *   /dev/cards.html?ids=major-00,cups-07 → only these
 *   /dev/cards.html?group=major|wands|cups|swords|pentacles|back
 *   &w=560 (pixel width per card)  &locale=en
 * Sets `window.ready = true` when painting is done.
 */
import '@/app/styles/fonts.css';
import type { Locale } from '@/core/types';
import { ensureFonts, paintCardBack, paintCardFace } from '@/engine/art';
import { CARD_IDS } from '@/data/tarot/cards';

const params = new URLSearchParams(location.search);
const width = Number(params.get('w') ?? 280);
const locale = (params.get('locale') ?? 'vi') as Locale;
const group = params.get('group');
let ids = params.get('ids')?.split(',') ?? [...CARD_IDS, 'back'];
if (group) ids = group === 'back' ? ['back'] : CARD_IDS.filter((id) => id.startsWith(group));

const grid = document.getElementById('grid')!;
void ensureFonts().then(() => {
  for (const id of ids) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = Math.round((width * 12) / 7);
    const g = canvas.getContext('2d')!;
    try {
      if (id === 'back') paintCardBack(g, canvas.width, canvas.height);
      else paintCardFace(g, id, canvas.width, canvas.height, locale);
    } catch (err) {
      console.error(`paint failed for ${id}`, err);
    }
    const fig = document.createElement('figure');
    const cap = document.createElement('figcaption');
    cap.textContent = id;
    fig.append(canvas, cap);
    grid.append(fig);
  }
  (window as unknown as { ready: boolean }).ready = true;
});
