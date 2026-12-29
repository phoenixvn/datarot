/** App shell: top bar, navigation, the routed screen, and the engine insets that keep 3D clear of the UI. */
import { effect, signal } from '@preact/signals';
import type { ComponentType } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { locale, settings, updateSettings } from '@/core/state';
import { getEngine } from '@/engine/boot';
import { link, route } from './router';
import { sectionFor } from './routes';
import { Icon, L, chromeHidden, sheetOpen, toastText } from './ui';

const width = signal(window.innerWidth);
const height = signal(window.innerHeight);
window.addEventListener('resize', () => {
  width.value = window.innerWidth;
  height.value = window.innerHeight;
});

/** Whether the current screen shows a Panel (the home hero and AR modes manage their own). */
export const panelShown = signal(true);
/** Set once the shell has mounted (the engine exists by then) so the insets effect re-runs. */
const mounted = signal(false);

effect(() => {
  if (!mounted.value) return;
  const desktop = width.value >= 900;
  const hidden = chromeHidden.value;
  const panel = panelShown.value && !hidden;
  let engine;
  try {
    engine = getEngine();
  } catch {
    return;
  }
  if (desktop) engine.setInsets({ top: 0, left: hidden ? 0 : 76, right: panel ? 452 : 0, bottom: 0 });
  else {
    const sheet = panel ? (sheetOpen.value ? Math.min(height.value * 0.58, 460) : 128) : 0;
    engine.setInsets({ top: hidden ? 0 : 56, left: 0, right: 0, bottom: (hidden ? 0 : 64) + sheet });
  }
});

const NAV: Array<[string, string, string, string]> = [
  ['tarot', 'tarot', 'Tarot', 'Tarot'],
  ['horoscope', 'horoscope', 'Tử vi', 'Horoscope'],
  ['natal', 'natal', 'Bản đồ sao', 'Chart'],
  ['sky', 'sky', 'Bầu trời', 'Sky'],
  ['fortune', 'fortune', 'Xin xăm', 'Fortune'],
];

export function App() {
  const seg = route.value.segments[0] ?? '';
  const section = sectionFor(seg);
  const [Screen, setScreen] = useState<ComponentType | null>(null);

  useEffect(() => {
    mounted.value = true;
  }, []);

  useEffect(() => {
    let alive = true;
    sheetOpen.value = true;
    panelShown.value = true;
    const engine = getEngine();
    engine.sky.warp(0.6);
    void engine.go(section.stage);
    void section.load().then((m) => alive && setScreen(() => m.default));
    return () => {
      alive = false;
    };
  }, [section]);

  const hidden = chromeHidden.value;
  return (
    <>
      {!hidden && (
        <header class="topbar">
          <a class="wordmark" href={link('/')}>DATAROT</a>
          <div class="topbar-actions">
            <button class="pill" onClick={() => (locale.value = locale.value === 'vi' ? 'en' : 'vi')} aria-label={L('Đổi ngôn ngữ', 'Switch language')}>
              {locale.value === 'vi' ? 'VI' : 'EN'}
            </button>
            <button class="pill" aria-pressed={settings.value.sound} onClick={() => updateSettings({ sound: !settings.value.sound })} aria-label={L('Âm thanh', 'Sound')}>
              <Icon name={settings.value.sound ? 'sound' : 'mute'} size={18} />
            </button>
          </div>
        </header>
      )}
      {Screen ? <Screen /> : null}
      {!hidden && (
        <nav class="nav">
          {NAV.map(([path, icon, vi, en]) => (
            <a href={link(`/${path}`)} class={seg === path ? 'active' : ''}>
              <Icon name={icon} />
              <span>{L(vi, en)}</span>
            </a>
          ))}
        </nav>
      )}
      {toastText.value && <div class="toast">{toastText.value}</div>}
    </>
  );
}
