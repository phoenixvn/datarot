/** Home stage: a slow carousel of Major Arcana drifting in front of the real sky. */
import * as THREE from 'three';
import { createRng, dayKey } from '@/core/rng';
import { damp } from '@/core/tween';
import { MAJOR_IDS } from '@/data/tarot/cards';
import type { CardObject, EngineContext, FrameInfo, Stage } from '../../api';

const COUNT = 7;

export default class HomeStage implements Stage {
  readonly id = 'home' as const;
  readonly root = new THREE.Group();
  private cards: CardObject[] = [];
  private appear = 0;
  private active = false;

  constructor(private readonly ctx: EngineContext) {}

  init(): void {
    // A different hand of trumps each day.
    const ids = createRng(`home:${dayKey()}`).shuffle(MAJOR_IDS).slice(0, COUNT);
    this.cards = ids.map((id) => {
      const card = this.ctx.cards.create();
      void this.ctx.cards.setFace(card, id);
      this.root.add(card);
      return card;
    });
  }

  enter(): void {
    this.active = true;
    const { ctx } = this;
    ctx.sky.setMode('ambient');
    ctx.sky.setLayers({ lines: 'zodiac', labels: false, horizon: false, ecliptic: false, backdrop: true });
    ctx.sky.setIntensity(0.9, 1.2);
    ctx.audio.setAmbience('cosmos');
    ctx.rig.enabled = true;
    ctx.rig.parallax = 0.03;
    const dist = Math.max(0.62, ctx.rig.fitDistance(ctx.viewport.portrait ? 0.2 : 0.3, 40));
    void ctx.rig.flyTo({ position: { x: 0, y: 0.04, z: dist }, target: { x: 0, y: 0, z: 0 }, fov: 40 }, { duration: 1.6 });
  }

  exit(): void {
    this.active = false;
  }

  update(f: FrameInfo): void {
    this.appear = damp(this.appear, this.active ? 1 : 0, 2.2, f.dt);
    const radius = 0.3;
    this.cards.forEach((card, i) => {
      const a = (i / COUNT) * Math.PI * 2 + f.time * 0.12;
      const depth = Math.cos(a);
      card.position.set(Math.sin(a) * radius, Math.sin(f.time * 0.5 + i * 1.7) * 0.012 - (1 - this.appear) * 0.25, depth * radius * 0.55 - 0.12);
      card.rotation.set(Math.sin(f.time * 0.4 + i) * 0.06, Math.sin(a) * 0.55, Math.sin(f.time * 0.3 + i * 2.1) * 0.04);
      card.dim = (1 - this.appear) + Math.max(0, -depth) * 0.75;
      card.scale.setScalar(0.8 + 0.5 * Math.max(0, depth) * this.appear);
    });
  }
}
