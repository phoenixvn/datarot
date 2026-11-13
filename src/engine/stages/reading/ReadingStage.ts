/**
 * Reading stage: the ritual table. 78 cards are shuffled, fanned, picked by scrubbing over the fan,
 * laid into a spread and revealed. All layout is in root-local space so AR can re-anchor the root.
 *
 * Cards are driven by per-card targets (position + quaternion) that are approached with exponential
 * damping every frame — every phase is therefore interruptible: `reset()` just assigns new targets.
 */
import * as THREE from 'three';
import { Emitter } from '@/core/emitter';
import { Ease, damp, killTweensOf, tween, wait } from '@/core/tween';
import type { DrawnCard, SpreadDef } from '@/core/types';
import { ELEMENT_COLOR } from '@/data/astro/meta';
import { getCard } from '@/data/tarot/cards';
import { CARD, type CardObject, type EngineContext, type FrameInfo, type PointerInfo, type Stage, type Viewport } from '../../api';

export type ReadingState = 'idle' | 'shuffling' | 'picking' | 'placed' | 'done';

interface ReadingEvents {
  state: { state: ReadingState };
  pick: { fanIndex: number; slot: number };
  picksComplete: Record<string, never>;
  slotTap: { slot: number };
  revealed: { slot: number };
  focus: { slot: number | null };
}

interface Item {
  card: CardObject;
  index: number;
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  /** extra height (flip hop), animated by tweens */
  hop: number;
  speed: number;
  slot: number;
  inFan: boolean;
}

interface Slot {
  item: Item | null;
  drawn: DrawnCard | null;
  revealed: boolean;
  outline: THREE.LineLoop;
  x: number;
  z: number;
  yaw: number;
  lift: number;
}

const X_AXIS = new THREE.Vector3(1, 0, 0);
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const FAN_RADIUS = 0.62;
const DECK_SIZE = 78;

/** Orientation of a card lying on the table. flip: 0 = face up, π = face down. yaw about the table normal. */
function lying(yaw: number, flip: number, out: THREE.Quaternion): THREE.Quaternion {
  const a = new THREE.Quaternion().setFromAxisAngle(Y_AXIS, yaw);
  const b = new THREE.Quaternion().setFromAxisAngle(X_AXIS, -Math.PI / 2);
  const c = new THREE.Quaternion().setFromAxisAngle(Y_AXIS, flip);
  return out.copy(a).multiply(b).multiply(c);
}

function makeCloth(): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(512, 512, 0, 512, 512, 512);
  grad.addColorStop(0, 'rgba(26,20,72,0.78)');
  grad.addColorStop(0.6, 'rgba(12,12,46,0.6)');
  grad.addColorStop(1, 'rgba(4,6,26,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = 'rgba(216,176,90,0.55)';
  g.lineWidth = 2;
  for (const r of [300, 312, 420]) {
    g.beginPath();
    g.arc(512, 512, r, 0, Math.PI * 2);
    g.stroke();
  }
  g.lineWidth = 1.5;
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const r0 = i % 6 === 0 ? 312 : 400;
    g.beginPath();
    g.moveTo(512 + Math.cos(a) * r0, 512 + Math.sin(a) * r0);
    g.lineTo(512 + Math.cos(a) * 420, 512 + Math.sin(a) * 420);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.56, 64),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -0.0006;
  mesh.renderOrder = -1;
  return mesh;
}

export default class ReadingStage implements Stage {
  readonly id = 'reading' as const;
  readonly root = new THREE.Group();
  readonly events = new Emitter<ReadingEvents>();
  state: ReadingState = 'idle';

  private readonly items: Item[] = [];
  private slots: Slot[] = [];
  private spread: SpreadDef | null = null;
  private cloth!: THREE.Mesh;
  private readonly slotGroup = new THREE.Group();
  private outlineGeo!: THREE.BufferGeometry;
  private outlineMat!: THREE.LineBasicMaterial;
  private hovered: Item | null = null;
  private focused: number | null = null;
  private fanHalf = 0.3;
  private fanZ = 0.17;
  private layoutScale = 1;
  private layoutZ = 0;
  private active = false;
  /** bumped by reset() so stale async flows stop */
  private epoch = 0;

  private readonly tmpRay = new THREE.Ray();
  private readonly tmpInv = new THREE.Matrix4();
  private readonly tmpV = new THREE.Vector3();
  private readonly tmpQ = new THREE.Quaternion();
  private readonly plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  constructor(private readonly ctx: EngineContext) {}

  init(): void {
    this.cloth = makeCloth();
    this.root.add(this.cloth, this.slotGroup);
    const w = CARD.width / 2 + 0.002;
    const h = CARD.height / 2 + 0.002;
    this.outlineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-w, 0, -h), new THREE.Vector3(w, 0, -h), new THREE.Vector3(w, 0, h), new THREE.Vector3(-w, 0, h),
    ]);
    this.outlineMat = new THREE.LineBasicMaterial({ color: 0xd8b05a, transparent: true, opacity: 0.55 });
    for (let i = 0; i < DECK_SIZE; i++) {
      const card = this.ctx.cards.create();
      const item: Item = {
        card, index: i, pos: new THREE.Vector3(), quat: new THREE.Quaternion(), hop: 0,
        speed: 7 + (i % 7) * 0.5, slot: -1, inFan: false,
      };
      card.userData.item = item;
      this.items.push(item);
      this.root.add(card);
    }
    this.stackDeck(true);
  }

  // ───────────────────────────── lifecycle ─────────────────────────────

  enter(): void {
    this.active = true;
    const { ctx } = this;
    ctx.sky.setMode('ambient');
    ctx.sky.setIntensity(0.6, 1);
    ctx.audio.setAmbience('ritual');
    ctx.particles.setAmbient({ density: 0.3, center: { x: 0, y: 0.15, z: 0 }, radius: 0.6 });
    ctx.rig.enabled = true;
    ctx.rig.parallax = 0.015;
    this.stackDeck(false);
    this.frame(0.9);
  }

  exit(): void {
    this.active = false;
    this.epoch++;
    killTweensOf(this);
    this.ctx.sky.highlight(null);
    this.ctx.particles.release();
    this.clearSlots();
    for (const it of this.items) this.ctx.cards.release(it.card);
    this.setState('idle');
  }

  dispose(): void {
    this.outlineGeo.dispose();
    this.outlineMat.dispose();
    const mat = this.cloth.material as THREE.MeshBasicMaterial;
    mat.map?.dispose();
    mat.dispose();
    this.cloth.geometry.dispose();
  }

  onResize(_vp: Viewport): void {
    if (!this.active) return;
    if (this.state === 'picking') this.layoutFan();
    this.layoutSlots();
    this.frame(0.6);
  }

  // ───────────────────────────── public API ─────────────────────────────

  get revealedCount(): number {
    return this.slots.filter((s) => s.revealed).length;
  }

  async reset(): Promise<void> {
    this.epoch++;
    killTweensOf(this);
    this.focused = null;
    this.hovered = null;
    this.clearSlots();
    this.spread = null;
    for (const it of this.items) {
      this.ctx.cards.release(it.card);
      it.hop = 0;
    }
    this.ctx.sky.highlight(null);
    this.stackDeck(false);
    this.setState('idle');
    this.frame(0.8);
    await wait(0.5);
  }

  async shuffle(): Promise<void> {
    if (this.state !== 'idle') return;
    const epoch = this.epoch;
    this.setState('shuffling');
    this.ctx.audio.play('shuffle');
    const fast = this.ctx.reducedMotion.value;
    // Split into two packets…
    this.items.forEach((it, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      it.pos.set(side * 0.062, 0.002 + Math.floor(i / 2) * CARD.thickness, (Math.random() - 0.5) * 0.006);
      lying(side * 0.22 + (Math.random() - 0.5) * 0.08, Math.PI, it.quat);
    });
    await wait(fast ? 0.1 : 0.45);
    if (epoch !== this.epoch) return;
    // …riffle them together in a new order with a loose, hand-shuffled look…
    const order = this.items.map((_, i) => i).sort(() => Math.random() - 0.5);
    order.forEach((idx, rank) => {
      const it = this.items[idx];
      it.pos.set((Math.random() - 0.5) * 0.016, 0.002 + rank * CARD.thickness, (Math.random() - 0.5) * 0.016);
      lying((Math.random() - 0.5) * 0.2, Math.PI, it.quat);
    });
    await wait(fast ? 0.1 : 0.55);
    if (epoch !== this.epoch) return;
    // …and square up.
    this.stackDeck(false);
    await wait(fast ? 0.1 : 0.4);
    if (epoch !== this.epoch) return;
    this.setState('idle');
  }

  async beginPicking(spread: SpreadDef): Promise<void> {
    const epoch = this.epoch;
    this.clearSlots();
    this.spread = spread;
    const w = CARD.width / 2;
    this.slots = spread.positions.map(() => {
      const outline = new THREE.LineLoop(this.outlineGeo, this.outlineMat);
      this.slotGroup.add(outline);
      return { item: null, drawn: null, revealed: false, outline, x: 0, z: 0, yaw: 0, lift: 0 };
    });
    void w;
    this.setState('picking');
    this.layoutFan();
    this.layoutSlots();
    this.frame(1.1);
    this.ctx.audio.play('whoosh');
    await wait(this.ctx.reducedMotion.value ? 0.1 : 0.9);
    if (epoch !== this.epoch) return;
  }

  async autoPick(): Promise<void> {
    const epoch = this.epoch;
    while (this.state === 'picking' && epoch === this.epoch) {
      const pool = this.items.filter((it) => it.inFan);
      if (!pool.length) break;
      this.pick(pool[Math.floor(Math.random() * pool.length)]);
      await wait(0.28);
    }
  }

  setSlotCard(slot: number, drawn: DrawnCard): void {
    const s = this.slots[slot];
    if (!s) return;
    s.drawn = drawn;
    if (s.item) void this.ctx.cards.setFace(s.item.card, drawn.cardId);
  }

  async reveal(slot: number): Promise<void> {
    const s = this.slots[slot];
    if (!s || !s.item || !s.drawn || s.revealed) return;
    const epoch = this.epoch;
    const item = s.item;
    s.revealed = true;
    await this.ctx.cards.setFace(item.card, s.drawn.cardId);
    if (epoch !== this.epoch) return;
    const { ctx } = this;
    ctx.audio.play('flip');
    ctx.haptic(10);
    const yaw = s.yaw + (s.drawn.reversed ? Math.PI : 0);
    const dur = ctx.reducedMotion.value ? 0.05 : 0.7;
    await tween({
      duration: dur,
      ease: Ease.inOutCubic,
      tag: this,
      onUpdate: (t) => {
        item.hop = Math.sin(t * Math.PI) * 0.075;
        lying(yaw, Math.PI * (1 - t), item.quat);
        item.card.glow = Math.sin(t * Math.PI) * 0.9;
      },
    });
    if (epoch !== this.epoch) return;
    item.hop = 0;
    item.card.glow = 0;
    const card = getCard(s.drawn.cardId);
    ctx.audio.play('reveal');
    ctx.particles.burst({
      origin: this.root.localToWorld(this.tmpV.set(s.x, 0.03, s.z).clone()),
      color: ELEMENT_COLOR[card.element],
      amount: 0.12,
      speed: 0.35,
      life: 1.4,
    });
    const target = card.astro.sign
      ? ({ kind: 'sign', id: card.astro.sign } as const)
      : card.astro.planet
        ? ({ kind: 'planet', id: card.astro.planet } as const)
        : null;
    ctx.sky.highlight(target);
    if (target) void ctx.sky.bring(target, { duration: 2.2 });
    this.events.emit('revealed', { slot });
    if (this.slots.every((x) => x.revealed)) this.setState('done');
  }

  async revealAll(): Promise<void> {
    const epoch = this.epoch;
    for (let i = 0; i < this.slots.length; i++) {
      if (epoch !== this.epoch) return;
      if (!this.slots[i].revealed) {
        await this.reveal(i);
        await wait(0.15);
      }
    }
  }

  async focus(slot: number | null): Promise<void> {
    if (slot !== null && !this.slots[slot]?.item) return;
    this.focused = slot;
    this.slots.forEach((s, i) => {
      if (s.item) s.item.card.dim = slot === null || i === slot ? 0 : 1;
    });
    this.events.emit('focus', { slot });
    await wait(0.45);
  }

  // ───────────────────────────── layout ─────────────────────────────

  private setState(state: ReadingState): void {
    if (this.state === state) return;
    this.state = state;
    this.events.emit('state', { state });
  }

  private stackDeck(instant: boolean): void {
    this.items.forEach((it, i) => {
      it.slot = -1;
      it.inFan = false;
      it.card.glow = 0;
      it.card.dim = 0;
      it.pos.set(0, 0.002 + i * CARD.thickness, 0);
      lying(0, Math.PI, it.quat);
      if (instant) {
        it.card.position.copy(it.pos);
        it.card.quaternion.copy(it.quat);
      }
    });
  }

  private clearSlots(): void {
    for (const s of this.slots) this.slotGroup.remove(s.outline);
    this.slots = [];
  }

  /** Half-width of the table strip visible at depth z, estimated from the free viewport. */
  private layoutFan(): void {
    const portrait = this.ctx.viewport.portrait;
    this.fanHalf = portrait ? 0.15 : 0.34;
    this.fanZ = portrait ? 0.2 : 0.19;
    const amp = Math.asin(this.fanHalf / FAN_RADIUS);
    const cz = this.fanZ + FAN_RADIUS;
    this.items.forEach((it, i) => {
      if (it.slot >= 0) return;
      it.inFan = true;
      const a = -amp + (2 * amp * i) / (DECK_SIZE - 1);
      it.pos.set(Math.sin(a) * FAN_RADIUS, 0.002 + i * 0.00035, cz - Math.cos(a) * FAN_RADIUS);
      lying(-a, Math.PI, it.quat);
    });
  }

  private layoutSlots(): void {
    const spread = this.spread;
    if (!spread || !this.slots.length) return;
    const picking = this.state === 'picking';
    const xs = spread.positions.map((p) => p.x);
    const ys = spread.positions.map((p) => p.y);
    const extW = (Math.max(...xs) - Math.min(...xs) + 1) * CARD.width;
    const extH = (Math.max(...ys) - Math.min(...ys) + 1) * CARD.height;
    const portrait = this.ctx.viewport.portrait;
    // While picking, the spread shares the table with the fan; afterwards it owns it.
    const maxW = picking ? this.fanHalf * 2 : portrait ? 0.4 : 0.62;
    const maxH = picking ? (portrait ? 0.22 : 0.24) : 0.6;
    this.layoutScale = Math.min(1.25, maxW / extW, maxH / extH);
    this.layoutZ = picking ? this.fanZ - 0.085 - (extH * this.layoutScale) / 2 - 0.03 : 0;
    const s = this.layoutScale;
    spread.positions.forEach((p, i) => {
      const slot = this.slots[i];
      slot.x = p.x * CARD.width * s;
      slot.z = this.layoutZ - p.y * CARD.height * s;
      slot.yaw = (-(p.rot ?? 0) * Math.PI) / 180;
      // Crossing cards (same spot as an earlier one) sit on top.
      slot.lift = spread.positions.findIndex((q) => q.x === p.x && q.y === p.y) < i ? 0.004 : 0;
      slot.outline.position.set(slot.x, 0.0005 + slot.lift, slot.z);
      slot.outline.rotation.y = slot.yaw;
      slot.outline.scale.setScalar(s);
      slot.outline.visible = !slot.item;
      if (slot.item) this.seat(slot.item, slot);
    });
  }

  private seat(item: Item, slot: Slot): void {
    item.pos.set(slot.x, 0.002 + slot.lift, slot.z);
    const yaw = slot.yaw + (slot.revealed && slot.drawn?.reversed ? Math.PI : 0);
    lying(yaw, slot.revealed ? 0 : Math.PI, item.quat);
  }

  /** Aim the camera at whatever the current phase needs to show. */
  private frame(duration: number): void {
    const rig = this.ctx.rig;
    let centerZ = 0;
    let radius = 0.13;
    if (this.state === 'picking') {
      const far = this.layoutZ - 0.16;
      const near = this.fanZ + 0.08;
      centerZ = (far + near) / 2;
      radius = Math.max(this.fanHalf + 0.05, (near - far) / 2);
    } else if (this.spread && this.slots.length) {
      const xs = this.slots.map((s) => Math.abs(s.x));
      const zs = this.slots.map((s) => Math.abs(s.z));
      radius = Math.max(0.12, Math.max(...xs) + 0.06, Math.max(...zs) + 0.085);
    }
    const scale = this.root.scale.x;
    const fov = 42;
    const dist = rig.fitDistance(radius * scale, fov) * 1.02;
    const target = this.root.localToWorld(new THREE.Vector3(0, 0, centerZ));
    const dir = new THREE.Vector3(0, 0.86, 0.5).normalize().applyQuaternion(this.root.quaternion);
    void rig.flyTo({ position: target.clone().addScaledVector(dir, dist), target, fov }, { duration });
  }

  // ───────────────────────────── picking ─────────────────────────────

  private pick(item: Item): void {
    const slotIndex = this.slots.findIndex((s) => !s.item);
    if (slotIndex < 0 || !item.inFan) return;
    const slot = this.slots[slotIndex];
    item.inFan = false;
    item.slot = slotIndex;
    item.card.glow = 0;
    item.speed = 5.5;
    slot.item = item;
    slot.outline.visible = false;
    this.seat(item, slot);
    if (this.hovered === item) this.hovered = null;
    this.ctx.audio.play('deal');
    this.ctx.haptic(12);
    this.events.emit('pick', { fanIndex: item.index, slot: slotIndex });
    if (slot.drawn) void this.ctx.cards.setFace(item.card, slot.drawn.cardId);
    if (this.slots.every((s) => s.item)) void this.finishPicking();
  }

  private async finishPicking(): Promise<void> {
    const epoch = this.epoch;
    this.setState('placed');
    await wait(0.5);
    if (epoch !== this.epoch) return;
    // The rest of the deck gathers and retires to the far corner.
    const corner = new THREE.Vector3(this.ctx.viewport.portrait ? -0.12 : -0.34, 0, -0.36);
    let n = 0;
    for (const it of this.items) {
      if (it.slot >= 0) continue;
      it.inFan = false;
      it.pos.set(corner.x, 0.002 + n++ * CARD.thickness, corner.z);
      lying(0.5, Math.PI, it.quat);
    }
    this.layoutSlots();
    this.frame(1.2);
    this.events.emit('picksComplete', {});
  }

  /** Fan card nearest to where the pointer ray meets the table, or null when it is off the fan. */
  private fanItemAt(e: PointerInfo): Item | null {
    this.tmpInv.copy(this.root.matrixWorld).invert();
    this.tmpRay.copy(e.ray).applyMatrix4(this.tmpInv);
    const hit = this.tmpRay.intersectPlane(this.plane, this.tmpV);
    if (!hit) return null;
    const cz = this.fanZ + FAN_RADIUS;
    const dx = hit.x;
    const dz = cz - hit.z;
    const r = Math.hypot(dx, dz);
    if (Math.abs(r - FAN_RADIUS) > 0.085) return null;
    const amp = Math.asin(this.fanHalf / FAN_RADIUS);
    const a = Math.atan2(dx, dz);
    if (Math.abs(a) > amp + 0.08) return null;
    let best: Item | null = null;
    let bestD = Infinity;
    for (const it of this.items) {
      if (!it.inFan) continue;
      const ai = -amp + (2 * amp * it.index) / (DECK_SIZE - 1);
      const d = Math.abs(ai - a);
      if (d < bestD) {
        bestD = d;
        best = it;
      }
    }
    return best;
  }

  private slotAt(e: PointerInfo): number {
    const ray = new THREE.Raycaster(e.ray.origin, e.ray.direction);
    let best = -1;
    let bestDist = Infinity;
    this.slots.forEach((s, i) => {
      if (!s.item) return;
      const hit = ray.intersectObject(s.item.card, true)[0];
      if (hit && hit.distance < bestDist) {
        bestDist = hit.distance;
        best = i;
      }
    });
    return best;
  }

  onPointer(e: PointerInfo): boolean {
    if (e.activePointers > 1) return false;
    if (this.state === 'picking') {
      const item = e.type === 'cancel' ? null : this.fanItemAt(e);
      if (e.type === 'tap' || (e.type === 'up' && e.pointerType !== 'mouse')) {
        const chosen = item ?? this.hovered;
        if (chosen && (item || e.type === 'tap')) {
          this.pick(chosen);
          return true;
        }
        this.hovered = null;
        return false;
      }
      if (item !== this.hovered) {
        this.hovered = item;
        if (item) this.ctx.audio.play('hover', { volume: 0.5 });
      }
      return Boolean(item);
    }
    if (e.type === 'tap' && (this.state === 'placed' || this.state === 'done')) {
      const slot = this.slotAt(e);
      if (slot >= 0) {
        this.events.emit('slotTap', { slot });
        return true;
      }
      if (this.focused !== null) this.events.emit('slotTap', { slot: -1 });
    }
    return false;
  }

  // ───────────────────────────── frame ─────────────────────────────

  update(f: FrameInfo): void {
    const cam = this.ctx.camera;
    const focusItem = this.focused !== null ? this.slots[this.focused]?.item ?? null : null;
    const hoveredIndex = this.hovered?.index ?? -1;

    for (const it of this.items) {
      const target = this.tmpV.copy(it.pos);
      let quat = it.quat;
      let k = it.speed;

      if (it === focusItem) {
        // Reading pose: in front of the camera at the centre of the free viewport, facing the reader.
        const vp = this.ctx.viewport;
        const ndcX = ((vp.insets.left + vp.freeWidth / 2) / vp.width) * 2 - 1;
        const ndcY = -(((vp.insets.top + vp.freeHeight / 2) / vp.height) * 2 - 1);
        const span = Math.min(vp.freeHeight * 0.66, (vp.freeWidth * 0.8) / CARD.aspect);
        const dist = (CARD.height * this.root.scale.x) / ((2 * Math.tan((cam.fov * Math.PI) / 360) * span) / vp.height);
        target.set(ndcX, ndcY, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(dist).add(cam.position);
        this.root.worldToLocal(target);
        const slot = this.slots[it.slot];
        quat = this.tmpQ
          .copy(this.root.quaternion)
          .invert()
          .multiply(cam.quaternion)
          .multiply(new THREE.Quaternion().setFromAxisAngle(X_AXIS, Math.sin(f.time * 0.6) * 0.05))
          .multiply(new THREE.Quaternion().setFromAxisAngle(Y_AXIS, Math.sin(f.time * 0.45) * 0.09));
        if (slot?.drawn?.reversed) quat.multiply(new THREE.Quaternion().setFromAxisAngle(Z_AXIS, Math.PI));
        k = 6;
      } else if (it.inFan && hoveredIndex >= 0) {
        // Dock-style magnifier: the hovered card rises, neighbours lean away.
        const d = it.index - hoveredIndex;
        if (d === 0) {
          target.y += 0.014;
          target.z -= 0.022;
        } else if (Math.abs(d) <= 4) {
          target.x += Math.sign(d) * (5 - Math.abs(d)) * 0.0022;
        }
        k = 14;
      }

      const p = it.card.position;
      // Flights arc: the further a card still has to travel, the higher it rides.
      const travel = Math.hypot(target.x - p.x, target.z - p.z);
      target.y += it.hop + Math.min(0.07, travel * 0.3);
      p.x = damp(p.x, target.x, k, f.dt);
      p.y = damp(p.y, target.y, k * 1.3, f.dt);
      p.z = damp(p.z, target.z, k, f.dt);
      it.card.quaternion.slerp(quat, 1 - Math.exp(-k * f.dt));
      if (it.inFan) it.card.glow = damp(it.card.glow, it === this.hovered ? 1 : 0, 12, f.dt);
    }
  }
}
