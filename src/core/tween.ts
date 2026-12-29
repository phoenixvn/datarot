/**
 * Minimal animation toolkit driven by the engine clock (`updateTweens(dt)` is called once per frame).
 * No external animation library is used anywhere in the project.
 *
 *   await tween({ duration: 0.6, ease: Ease.outCubic, onUpdate: (t) => (mesh.position.y = lerp(a, b, t)) });
 *   await wait(0.2);
 */

export type EaseFn = (t: number) => number;

const c1 = 1.70158;
const c3 = c1 + 1;

export const Ease = {
  linear: (t: number) => t,
  inQuad: (t: number) => t * t,
  outQuad: (t: number) => 1 - (1 - t) * (1 - t),
  inOutQuad: (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
  inCubic: (t: number) => t * t * t,
  outCubic: (t: number) => 1 - (1 - t) ** 3,
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  outQuart: (t: number) => 1 - (1 - t) ** 4,
  inOutQuart: (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
  inExpo: (t: number) => (t === 0 ? 0 : 2 ** (10 * t - 10)),
  outExpo: (t: number) => (t === 1 ? 1 : 1 - 2 ** (-10 * t)),
  inOutSine: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
  inBack: (t: number) => c3 * t * t * t - c1 * t * t,
  outBack: (t: number) => 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2,
  outElastic: (t: number) =>
    t === 0 ? 0 : t === 1 ? 1 : 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
} satisfies Record<string, EaseFn>;

export interface TweenOptions {
  /** Seconds */
  duration: number;
  /** Seconds before the tween starts */
  delay?: number;
  ease?: EaseFn;
  /** `t` is the eased progress 0..1, `raw` the linear progress */
  onUpdate: (t: number, raw: number) => void;
  onComplete?: () => void;
  /** Group key for `killTweensOf` (usually the object being animated) */
  tag?: unknown;
}

/** Awaitable handle. Resolves when the tween completes OR is cancelled (never rejects). */
export interface TweenHandle extends PromiseLike<void> {
  cancel(): void;
  readonly done: boolean;
}

interface Active {
  opts: TweenOptions;
  elapsed: number;
  resolve: () => void;
  dead: boolean;
}

const active = new Set<Active>();
let instant = false;

/** When true (reduced motion / tests), tweens jump straight to their end state on the next frame. */
export function setInstantTweens(value: boolean): void {
  instant = value;
}

export function tween(opts: TweenOptions): TweenHandle {
  let resolve!: () => void;
  const promise = new Promise<void>((r) => (resolve = r));
  const a: Active = { opts, elapsed: -(opts.delay ?? 0), resolve, dead: false };
  active.add(a);
  return {
    then: (onOk, onErr) => promise.then(onOk, onErr),
    cancel: () => {
      if (a.dead) return;
      a.dead = true;
      active.delete(a);
      resolve();
    },
    get done() {
      return a.dead;
    },
  };
}

/** Engine-time delay (pauses when the tab is hidden, unlike setTimeout). */
export function wait(seconds: number): TweenHandle {
  return tween({ duration: seconds, onUpdate: () => {} });
}

export function killTweensOf(tag: unknown): void {
  for (const a of [...active]) {
    if (a.opts.tag === tag) {
      a.dead = true;
      active.delete(a);
      a.resolve();
    }
  }
}

export function updateTweens(dt: number): void {
  for (const a of [...active]) {
    if (a.dead) continue;
    a.elapsed += dt;
    if (a.elapsed < 0 && !instant) continue;
    const d = a.opts.duration;
    const raw = instant || d <= 0 ? 1 : Math.min(1, a.elapsed / d);
    a.opts.onUpdate((a.opts.ease ?? Ease.inOutCubic)(raw), raw);
    if (raw >= 1) {
      a.dead = true;
      active.delete(a);
      a.opts.onComplete?.();
      a.resolve();
    }
  }
}

// ───────────────────────────── math helpers ─────────────────────────────

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const clamp = (v: number, min = 0, max = 1): number => Math.min(max, Math.max(min, v));
export const smoothstep = (e0: number, e1: number, x: number): number => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
export const remap = (v: number, a0: number, a1: number, b0: number, b1: number): number =>
  b0 + ((v - a0) / (a1 - a0)) * (b1 - b0);

/** Frame-rate independent exponential smoothing toward `target`. Larger lambda = snappier. */
export const damp = (current: number, target: number, lambda: number, dt: number): number =>
  lerp(current, target, 1 - Math.exp(-lambda * dt));

export const DEG = Math.PI / 180;
export const TAU = Math.PI * 2;

/** Wrap degrees to [0, 360) */
export const norm360 = (deg: number): number => ((deg % 360) + 360) % 360;
/** Signed shortest angular difference b - a in degrees, (-180, 180] */
export const angleDiff = (a: number, b: number): number => {
  const d = norm360(b - a);
  return d > 180 ? d - 360 : d;
};
