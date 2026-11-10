/** Audio service. PLACEHOLDER (silent) — replaced by the Web Audio synth. */
import type { AudioApi } from '../api';

export function createAudio(): AudioApi {
  return {
    unlock() {},
    setEnabled() {},
    setAmbience() {},
    play() {},
    dispose() {},
  };
}
