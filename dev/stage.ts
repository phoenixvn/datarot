/**
 * Stage harness: boots the engine with no UI and activates one stage.
 *   /dev/stage.html?stage=fortune&q=high
 * Exposes `window.engine`, `window.stage` (the active Stage instance) and `window.THREE`;
 * sets `window.ready = true` once the stage has entered.
 */
import * as THREE from 'three';
import '@/app/styles/fonts.css';
import '@/app/styles/tokens.css';
import '@/app/styles/base.css';
import type { StageId } from '@/engine/api';
import { bootEngine } from '@/engine/boot';

const params = new URLSearchParams(location.search);
const id = (params.get('stage') ?? 'home') as StageId;
const engine = bootEngine(document.getElementById('gl') as HTMLCanvasElement, document.getElementById('overlay')!);
const w = window as unknown as Record<string, unknown>;
w.engine = engine;
w.THREE = THREE;
void engine.go(id).then(() => {
  w.stage = engine.active;
  w.ready = true;
});
