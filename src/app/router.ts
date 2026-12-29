/** Hash router: `#/tarot/spread/celtic?q=…` → { path: '/tarot/spread/celtic', segments: [...], query }. */
import { computed, signal } from '@preact/signals';

export interface Route {
  path: string;
  segments: string[];
  query: URLSearchParams;
}

function parse(hash: string): Route {
  const raw = hash.replace(/^#/, '') || '/';
  const [p, q = ''] = raw.split('?');
  const path = ('/' + p.replace(/^\/+|\/+$/g, '')).replace(/\/+/g, '/');
  return { path, segments: path.split('/').filter(Boolean), query: new URLSearchParams(q) };
}

const hash = signal(typeof location === 'undefined' ? '' : location.hash);
if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    hash.value = location.hash;
  });
}

export const route = computed<Route>(() => parse(hash.value));

export function navigate(path: string, opts: { replace?: boolean } = {}): void {
  const target = '#' + (path.startsWith('/') ? path : '/' + path);
  if (opts.replace) {
    history.replaceState(null, '', target);
    hash.value = target;
  } else if (location.hash !== target) {
    location.hash = target;
  }
}

/** `href` for anchors: `<a href={link('/tarot')}>` */
export const link = (path: string): string => '#' + (path.startsWith('/') ? path : '/' + path);
