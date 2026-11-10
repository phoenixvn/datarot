/**
 * Route table. The first path segment selects the section; each section owns its sub-routes
 * (read `route.value.segments` inside the screen). `stage` is the 3D stage shown behind the screen.
 */
import type { ComponentType } from 'preact';
import type { StageId } from '@/engine/api';

export interface SectionDef {
  /** First path segment ('' = home) */
  segment: string;
  stage: StageId;
  load: () => Promise<{ default: ComponentType }>;
}

export const SECTIONS: readonly SectionDef[] = [
  { segment: '', stage: 'home', load: () => import('./screens/HomeScreen') },
  { segment: 'tarot', stage: 'reading', load: () => import('./screens/TarotScreen') },
  { segment: 'horoscope', stage: 'zodiac', load: () => import('./screens/HoroscopeScreen') },
  { segment: 'natal', stage: 'natal', load: () => import('./screens/NatalScreen') },
  { segment: 'sky', stage: 'sky', load: () => import('./screens/SkyScreen') },
  { segment: 'fortune', stage: 'fortune', load: () => import('./screens/FortuneScreen') },
  { segment: 'library', stage: 'home', load: () => import('./screens/LibraryScreen') },
  { segment: 'journal', stage: 'home', load: () => import('./screens/JournalScreen') },
  { segment: 'settings', stage: 'home', load: () => import('./screens/SettingsScreen') },
];

export function sectionFor(segment: string | undefined): SectionDef {
  return SECTIONS.find((s) => s.segment === (segment ?? '')) ?? SECTIONS[0];
}
