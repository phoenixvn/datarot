/**
 * Global app state as Preact signals, shared by the UI and the engine.
 * Persisted values live in localStorage under the `datarot:` prefix.
 */
import { computed, effect, signal, type Signal } from '@preact/signals';
import type { Locale, Profile, ReadingRecord, Settings } from './types';

const PREFIX = 'datarot:';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = globalThis.localStorage?.getItem(PREFIX + key);
    if (raw == null) return fallback;
    const parsed = JSON.parse(raw) as T;
    // Shallow-merge objects so newly added fields get their defaults.
    if (fallback && typeof fallback === 'object' && !Array.isArray(fallback)) {
      return { ...fallback, ...(parsed as object) } as T;
    }
    return parsed;
  } catch {
    return fallback;
  }
}

/** A signal mirrored to localStorage. Storage failures (private mode, quota) are ignored. */
export function persisted<T>(key: string, initial: T): Signal<T> {
  const s = signal<T>(read(key, initial));
  effect(() => {
    const value = s.value;
    try {
      globalThis.localStorage?.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  });
  return s;
}

function detectLocale(): Locale {
  const langs = globalThis.navigator?.languages ?? [globalThis.navigator?.language ?? 'vi'];
  for (const l of langs) {
    if (l.toLowerCase().startsWith('vi')) return 'vi';
    if (l.toLowerCase().startsWith('en')) return 'en';
  }
  return 'vi';
}

export const locale = persisted<Locale>('locale', detectLocale());

export const settings = persisted<Settings>('settings', {
  sound: true,
  haptics: true,
  quality: 'auto',
  reducedMotion: null,
  houseSystem: 'placidus',
});

export const profile = persisted<Profile>('profile', { name: '', birth: null });

/** Newest first, capped at 200 entries. */
export const journal = persisted<ReadingRecord[]>('journal', []);

export function addToJournal(record: ReadingRecord): void {
  journal.value = [record, ...journal.value.filter((r) => r.id !== record.id)].slice(0, 200);
}

const osReducedMotion = signal(
  typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)').matches : false,
);
if (typeof matchMedia === 'function') {
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (e) => {
    osReducedMotion.value = e.matches;
  });
}

export const reducedMotion = computed(() => settings.value.reducedMotion ?? osReducedMotion.value);

export function updateSettings(patch: Partial<Settings>): void {
  settings.value = { ...settings.value, ...patch };
}

if (typeof document !== 'undefined') {
  effect(() => {
    document.documentElement.lang = locale.value;
  });
}
