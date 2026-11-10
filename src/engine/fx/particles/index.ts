/** Particle service. PLACEHOLDER (no-op) — replaced by the WebGPU/WebGL stardust implementation. */
import type { EngineContext, ParticleApi } from '../../api';

export function createParticles(_ctx: EngineContext): ParticleApi {
  return {
    backend: 'webgl',
    count: 0,
    setAmbient() {},
    burst() {},
    form: () => Promise.resolve(),
    release() {},
    update() {},
    resize() {},
    dispose() {},
  };
}
