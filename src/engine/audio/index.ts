/** Fully synthesised audio (Web Audio): a slow ambient pad plus short effects. No sample files. */
import type { AmbienceId, AudioApi, SfxId } from '../api';

const ROOT: Record<AmbienceId, number> = { none: 0, cosmos: 146.83, ritual: 110, sky: 196, temple: 98 };
const PENTA = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2];

export function createAudio(): AudioApi {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let enabled = true;
  let wanted: AmbienceId = 'none';
  let pad: { gain: GainNode; stop: () => void } | null = null;
  let bellTimer: ReturnType<typeof setInterval> | undefined;

  const noise = (seconds: number): AudioBufferSourceNode => {
    const c = ctx!;
    const buf = c.createBuffer(1, Math.ceil(c.sampleRate * seconds), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    return src;
  };

  /** A decaying sine/triangle "ping". */
  const tone = (freq: number, at: number, dur: number, vol: number, type: OscillatorType = 'sine'): void => {
    const c = ctx!;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g).connect(master!);
    o.start(at);
    o.stop(at + dur + 0.05);
  };

  /** A burst of filtered noise. */
  const hiss = (at: number, dur: number, vol: number, f0: number, f1: number, q = 1): void => {
    const c = ctx!;
    const src = noise(dur + 0.05);
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = q;
    filter.frequency.setValueAtTime(f0, at);
    filter.frequency.exponentialRampToValueAtTime(f1, at + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + Math.min(0.02, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(filter).connect(g).connect(master!);
    src.start(at);
  };

  const startPad = (id: AmbienceId, fade: number): void => {
    const c = ctx!;
    if (pad) {
      const old = pad;
      old.gain.gain.setTargetAtTime(0, c.currentTime, fade / 3);
      setTimeout(old.stop, fade * 1000 + 500);
      pad = null;
    }
    clearInterval(bellTimer);
    if (id === 'none') return;
    const root = ROOT[id];
    const gain = c.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(id === 'sky' ? 0.035 : 0.06, c.currentTime, fade / 3);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 520;
    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    lfo.frequency.value = 0.07;
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain).connect(lp.frequency);
    lfo.start();
    const oscs = [1, 1.5, 2, 2.01, 3].map((m, i) => {
      const o = c.createOscillator();
      o.type = i % 2 ? 'triangle' : 'sine';
      o.frequency.value = root * m;
      o.detune.value = (i - 2) * 4;
      o.connect(lp);
      o.start();
      return o;
    });
    lp.connect(gain).connect(master!);
    pad = { gain, stop: () => { oscs.forEach((o) => o.stop()); lfo.stop(); gain.disconnect(); } };
    // Sparse bells on a pentatonic scale so the pad never feels like a loop.
    bellTimer = setInterval(() => {
      if (!ctx || ctx.state !== 'running' || Math.random() > 0.45) return;
      const f = root * 4 * PENTA[Math.floor(Math.random() * PENTA.length)];
      tone(f, ctx.currentTime, id === 'temple' ? 5 : 3, 0.03);
    }, 4200);
  };

  const SFX: Record<SfxId, (t: number, v: number, p: number) => void> = {
    tap: (t, v, p) => tone(880 * p, t, 0.08, 0.05 * v, 'triangle'),
    hover: (t, v) => hiss(t, 0.08, 0.012 * v, 2500, 3500),
    whoosh: (t, v) => hiss(t, 0.6, 0.07 * v, 300, 2400, 0.7),
    shuffle: (t, v) => { for (let i = 0; i < 26; i++) hiss(t + i * 0.045 + Math.random() * 0.01, 0.04, 0.05 * v, 1800 + Math.random() * 2500, 900, 2); },
    deal: (t, v) => { hiss(t, 0.16, 0.06 * v, 3000, 700, 1); tone(140, t + 0.14, 0.08, 0.04 * v); },
    flip: (t, v) => { hiss(t, 0.2, 0.07 * v, 900, 4200, 1); tone(220, t + 0.2, 0.07, 0.04 * v); },
    reveal: (t, v, p) => [0, 2, 4].forEach((n, i) => tone(587.33 * p * PENTA[n], t + i * 0.11, 1.6, 0.045 * v)),
    chime: (t, v, p) => { tone(1174.66 * p, t, 2.2, 0.05 * v); tone(1760 * p, t, 1.4, 0.02 * v); },
    gong: (t, v) => [1, 2.01, 2.76, 5.4].forEach((m, i) => tone(73.4 * m, t, 5 - i, 0.07 * v / (i + 1))),
    sparkle: (t, v) => { for (let i = 0; i < 6; i++) tone(2000 + Math.random() * 3000, t + i * 0.05, 0.3, 0.02 * v); },
    rattle: (t, v, p) => { for (let i = 0; i < 7; i++) hiss(t + i * 0.035 + Math.random() * 0.015, 0.03, 0.09 * v, (2200 + Math.random() * 1800) * p, 1500, 6); },
    stick: (t, v) => { tone(1250, t, 0.09, 0.09 * v, 'triangle'); tone(990, t + 0.13, 0.06, 0.05 * v, 'triangle'); hiss(t, 0.05, 0.06 * v, 3000, 1500, 3); },
    success: (t, v) => [0, 2, 3, 5].forEach((n, i) => tone(293.66 * PENTA[n], t + i * 0.09, 1.2, 0.05 * v)),
    error: (t, v) => { tone(160, t, 0.25, 0.06 * v); tone(150, t + 0.18, 0.3, 0.06 * v); },
  };

  const sync = (): void => {
    if (!ctx) return;
    if (enabled && !document.hidden) void ctx.resume();
    else void ctx.suspend();
  };
  const onVisibility = (): void => sync();
  document.addEventListener('visibilitychange', onVisibility);

  return {
    unlock() {
      if (ctx || !enabled) return sync();
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(comp).connect(ctx.destination);
      startPad(wanted, 2);
      sync();
    },
    setEnabled(on) {
      enabled = on;
      sync();
    },
    setAmbience(id, fade = 2) {
      if (id === wanted && pad) return;
      wanted = id;
      if (ctx) startPad(id, fade);
    },
    play(id, opts) {
      if (!ctx || !enabled || ctx.state !== 'running') return;
      SFX[id](ctx.currentTime + (opts?.delay ?? 0) + 0.01, opts?.volume ?? 1, opts?.pitch ?? 1);
    },
    dispose() {
      document.removeEventListener('visibilitychange', onVisibility);
      clearInterval(bellTimer);
      pad?.stop();
      void ctx?.close();
      ctx = null;
    },
  };
}
