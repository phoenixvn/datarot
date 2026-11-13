/** Shared UI pieces: locale helper, the content panel, small controls. */
import { signal } from '@preact/signals';
import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { locale } from '@/core/state';
import type { CardId } from '@/core/types';
import { getEngine } from '@/engine/boot';

/** Inline bilingual string: `L('Xào bài', 'Shuffle')`. Subscribes the caller to locale changes. */
export const L = (vi: string, en: string): string => (locale.value === 'vi' ? vi : en);

/** Whether the mobile bottom sheet is expanded. */
export const sheetOpen = signal(true);
/** Hide the top bar and navigation (AR / camera modes). */
export const chromeHidden = signal(false);
export const toastText = signal<string | null>(null);

let toastTimer: ReturnType<typeof setTimeout> | undefined;
export function toast(text: string): void {
  toastText.value = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastText.value = null), 2600);
}

/** The content container: right-hand glass column on desktop, bottom sheet on phones. */
export function Panel({ children }: { children: ComponentChildren }) {
  return (
    <section class={`sheet ${sheetOpen.value ? '' : 'closed'}`}>
      <button class="sheet-handle" aria-label={L('Mở rộng / thu gọn', 'Expand / collapse')} onClick={() => (sheetOpen.value = !sheetOpen.value)} />
      <div class="sheet-body stack">{children}</div>
    </section>
  );
}

export function Stars({ value }: { value: number }) {
  return (
    <span class="stars" aria-label={`${value}/5`}>
      {'★'.repeat(value)}
      <i>{'★'.repeat(5 - value)}</i>
    </span>
  );
}

/** A painted card face from the engine's cache, as a DOM canvas. */
export function CardArt({ id, width = 300, reversed = false, class: cls = 'card-art' }: { id: CardId; width?: number; reversed?: boolean; class?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const loc = locale.value;
  useEffect(() => {
    let alive = true;
    void getEngine().cards.faceCanvas(id, width).then((canvas) => {
      if (!alive || !ref.current) return;
      // The cache owns its canvas; show a copy.
      const copy = document.createElement('canvas');
      copy.width = canvas.width;
      copy.height = canvas.height;
      copy.getContext('2d')!.drawImage(canvas, 0, 0);
      ref.current.replaceChildren(copy);
    });
    return () => {
      alive = false;
    };
  }, [id, width, loc]);
  return <div ref={ref} class={`${cls} ${reversed ? 'rev' : ''}`} />;
}

const ICONS: Record<string, string> = {
  tarot: 'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM12 8l1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2z',
  horoscope: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4',
  natal: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 3v5M12 16v5M3 12h5M16 12h5',
  sky: 'M4 18c2-6 5-9 8-9s6 3 8 9M12 3l.9 2.1L15 6l-2.1.9L12 9l-.9-2.1L9 6l2.1-.9zM18 9.5l.5 1 1 .5-1 .5-.5 1-.5-1-1-.5 1-.5zM5.5 10l.5 1 1 .5-1 .5-.5 1-.5-1-1-.5 1-.5z',
  fortune: 'M8 21V9M12 21V5M16 21V9M6 21h12M8 9l-1-4M12 5V2M16 9l1-4',
  settings: 'M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1',
  sound: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
  mute: 'M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6',
  back: 'M15 5l-7 7l7 7',
  ar: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M12 7l4.5 2.5v5L12 17l-4.5-2.5v-5zM12 12v5M12 12l4.5-2.5M12 12L7.5 9.5',
};

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d={ICONS[name] ?? ''} />
    </svg>
  );
}
