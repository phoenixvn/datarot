/** XR service. PLACEHOLDER (reports no support) — replaced by the WebXR / magic-window implementation. */
import { signal } from '@preact/signals';
import type { EngineContext, XrApi, XrMode, XrSupport } from '../api';

export function createXr(_ctx: EngineContext): XrApi {
  return {
    support: signal<XrSupport>({ immersiveAr: false, camera: false, orientation: false }),
    mode: signal<XrMode>('none'),
    placed: signal(false),
    startAR: () => Promise.reject(new Error('AR unavailable')),
    startMagicWindow: () => Promise.reject(new Error('AR unavailable')),
    setHeadingOffset() {},
    replace() {},
    stop: () => Promise.resolve(),
    update() {},
    dispose() {},
  };
}
