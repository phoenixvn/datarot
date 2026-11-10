import { effect } from '@preact/signals';
import { settings } from '@/core/state';
import { createAudio } from './audio';
import { createCardKit } from './cards';
import { Engine } from './Engine';
import { createParticles } from './fx/particles';
import { createSky } from './sky';
import { createXr } from './xr';

let instance: Engine | null = null;

/** Create the engine singleton, attach shared services and register every stage (lazy-loaded). */
export function bootEngine(canvas: HTMLCanvasElement, overlay: HTMLElement): Engine {
  if (instance) return instance;
  const engine = new Engine(canvas, overlay);
  engine.attachServices({
    audio: createAudio(),
    sky: createSky(engine),
    cards: createCardKit(engine),
    particles: createParticles(engine),
    xr: createXr(engine),
  });

  engine.registerStage('home', () => import('./stages/home/HomeStage'));
  engine.registerStage('reading', () => import('./stages/reading/ReadingStage'));
  engine.registerStage('zodiac', () => import('./stages/zodiac/ZodiacStage'));
  engine.registerStage('natal', () => import('./stages/natal/NatalStage'));
  engine.registerStage('sky', () => import('./stages/sky/SkyStage'));
  engine.registerStage('fortune', () => import('./stages/fortune/FortuneStage'));

  effect(() => engine.audio.setEnabled(settings.value.sound));

  engine.start();
  instance = engine;
  return engine;
}

/** The running engine. Throws if `bootEngine` has not been called yet. */
export function getEngine(): Engine {
  if (!instance) throw new Error('Engine not booted');
  return instance;
}
