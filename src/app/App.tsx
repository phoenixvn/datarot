/** App shell. PLACEHOLDER — replaced by the real shell (top bar, navigation, panels). */
import type { ComponentType } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { getEngine } from '@/engine/boot';
import { tc } from './i18n/common';
import { link, route } from './router';
import { sectionFor } from './routes';

export function App() {
  const section = sectionFor(route.value.segments[0]);
  const [Screen, setScreen] = useState<ComponentType | null>(null);

  useEffect(() => {
    let alive = true;
    void getEngine().go(section.stage);
    void section.load().then((m) => alive && setScreen(() => m.default));
    return () => {
      alive = false;
    };
  }, [section]);

  return (
    <div style="position:absolute;inset:0;display:flex;flex-direction:column">
      <nav style="display:flex;gap:12px;padding:12px;flex-wrap:wrap">
        <a href={link('/')}>{tc('navHome')}</a>
        <a href={link('/tarot')}>{tc('navTarot')}</a>
        <a href={link('/horoscope')}>{tc('navHoroscope')}</a>
        <a href={link('/natal')}>{tc('navNatal')}</a>
        <a href={link('/sky')}>{tc('navSky')}</a>
        <a href={link('/fortune')}>{tc('navFortune')}</a>
      </nav>
      {Screen ? <Screen /> : null}
    </div>
  );
}
