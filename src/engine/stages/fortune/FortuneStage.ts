/**
 * Fortune stage — "xin xăm": a lacquered bamboo cup of fortune sticks. Shaking builds energy; when it
 * peaks, the armed stick slips out, falls and rises to the reader with its number.
 */
import * as THREE from 'three';
import { Emitter } from '@/core/emitter';
import { Ease, damp, tween, wait } from '@/core/tween';
import type { EngineContext, FrameInfo, PointerInfo, Stage, Viewport } from '../../api';
import { FONT, ensureFonts } from '../../art/kit';

interface FortuneEvents {
  shake: { energy: number };
  stick: { number: number };
}

const STICKS = 34;
const CUP_H = 0.15;
const CUP_R = 0.043;
const STICK_LEN = 0.2;

export default class FortuneStage implements Stage {
  readonly id = 'fortune' as const;
  readonly root = new THREE.Group();
  readonly events = new Emitter<FortuneEvents>();

  private cup = new THREE.Group();
  private sticks!: THREE.InstancedMesh;
  private hero!: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial[]>;
  private heroTex!: THREE.CanvasTexture;
  private heroCanvas!: HTMLCanvasElement;
  private readonly seeds: number[] = [];
  private energy = 0;
  private tilt = 0;
  private tiltVel = 0;
  private armed = 0;
  private out = false;
  private lastRattle = 0;
  private pressed = false;
  private readonly dummy = new THREE.Object3D();
  private readonly disposables: Array<{ dispose(): void }> = [];

  constructor(private readonly ctx: EngineContext) {}

  async init(): Promise<void> {
    await ensureFonts();
    const lacquer = new THREE.MeshStandardMaterial({ color: 0x7a1220, roughness: 0.28, metalness: 0.15 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd8b05a, roughness: 0.3, metalness: 0.9 });
    const bamboo = new THREE.MeshStandardMaterial({ color: 0xe2c98f, roughness: 0.6 });
    const tip = new THREE.MeshStandardMaterial({ color: 0xb8283f, roughness: 0.5 });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(CUP_R, CUP_R * 0.92, CUP_H, 48, 1, true), lacquer);
    lacquer.side = THREE.DoubleSide;
    body.position.y = CUP_H / 2;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(CUP_R * 0.92, CUP_R * 0.92, 0.004, 48), lacquer);
    base.position.y = 0.002;
    this.cup.add(body, base);
    for (const y of [0.018, CUP_H - 0.012]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(CUP_R * (y < 0.05 ? 0.935 : 1.005), 0.0022, 12, 64), gold);
      band.rotation.x = Math.PI / 2;
      band.position.y = y;
      this.cup.add(band);
      this.disposables.push(band.geometry);
    }
    const seal = new THREE.Mesh(new THREE.CircleGeometry(0.016, 8), gold);
    seal.position.set(0, CUP_H * 0.52, CUP_R * 0.985);
    this.cup.add(seal);

    const stickGeo = new THREE.BoxGeometry(0.0046, STICK_LEN, 0.0014);
    stickGeo.translate(0, STICK_LEN / 2, 0);
    this.sticks = new THREE.InstancedMesh(stickGeo, bamboo, STICKS);
    this.cup.add(this.sticks);
    for (let i = 0; i < STICKS; i++) this.seeds.push(Math.random() * 100);

    // The stick that answers: bamboo with a painted number on its face.
    this.heroCanvas = document.createElement('canvas');
    this.heroCanvas.width = 64;
    this.heroCanvas.height = 1024;
    this.heroTex = new THREE.CanvasTexture(this.heroCanvas);
    this.heroTex.colorSpace = THREE.SRGBColorSpace;
    const face = new THREE.MeshStandardMaterial({ map: this.heroTex, roughness: 0.55, emissive: 0xffffff, emissiveMap: this.heroTex, emissiveIntensity: 0.25 });
    const heroGeo = new THREE.BoxGeometry(0.0075, STICK_LEN, 0.0018);
    heroGeo.translate(0, STICK_LEN / 2, 0);
    this.hero = new THREE.Mesh(heroGeo, [bamboo, bamboo, tip, bamboo, face, face]);
    this.root.add(this.hero);

    // Altar disc.
    const altar = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.175, 0.012, 64), new THREE.MeshStandardMaterial({ color: 0x0c0d2a, roughness: 0.35, metalness: 0.4 }));
    altar.position.y = -0.006;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.0016, 8, 96), gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.001;
    this.root.add(altar, ring, this.cup);
    this.disposables.push(body.geometry, base.geometry, seal.geometry, stickGeo, heroGeo, altar.geometry, altar.material as THREE.Material, ring.geometry, lacquer, gold, bamboo, tip, face, this.heroTex);
    this.paintHero('');
    this.resetSticks();
  }

  private paintHero(label: string): void {
    const g = this.heroCanvas.getContext('2d')!;
    const { width: w, height: h } = this.heroCanvas;
    g.fillStyle = '#e2c98f';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#b8283f';
    g.fillRect(0, 0, w, 90);
    g.save();
    g.translate(w / 2, 150);
    g.rotate(Math.PI / 2);
    g.fillStyle = '#5a1420';
    g.font = `600 44px ${FONT.display}`;
    g.textBaseline = 'middle';
    g.fillText(label, 0, 0);
    g.restore();
    this.heroTex.needsUpdate = true;
  }

  // ───────────────────────────── public API ─────────────────────────────

  /** Choose which stick will come out next and the caption painted on it (e.g. 37, "Quẻ 37"). */
  arm(number: number, label: string): void {
    this.armed = number;
    this.paintHero(label);
  }

  /** Add shake energy (0..1 per call). */
  shake(impulse = 0.3): void {
    if (this.out || !this.armed) return;
    this.energy = Math.min(1, this.energy + impulse * 0.24);
    this.tiltVel += 5 + impulse * 6;
    const now = performance.now();
    if (now - this.lastRattle > 110) {
      this.lastRattle = now;
      this.ctx.audio.play('rattle', { pitch: 0.9 + Math.random() * 0.3 });
      this.ctx.haptic(8);
    }
    this.events.emit('shake', { energy: this.energy });
    if (this.energy >= 1) void this.release();
  }

  resetSticks(): void {
    this.out = false;
    this.energy = 0;
    this.hero.visible = false;
    this.events.emit('shake', { energy: 0 });
  }

  private async release(): Promise<void> {
    this.out = true;
    const { ctx } = this;
    const hero = this.hero;
    hero.visible = true;
    const from = new THREE.Vector3(0, CUP_H * 0.75, 0.02);
    const land = new THREE.Vector3(0.02, 0.004, 0.13);
    const qUp = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5, 0, 0.1));
    const qFlat = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 1.2));
    const fast = ctx.reducedMotion.value;
    await tween({
      duration: fast ? 0.05 : 0.55,
      ease: Ease.inQuad,
      onUpdate: (t) => {
        hero.position.lerpVectors(from, land, t);
        hero.position.y += Math.sin(t * Math.PI) * 0.07;
        hero.quaternion.copy(qUp).slerp(qFlat, t);
      },
    });
    ctx.audio.play('stick');
    ctx.haptic([20, 40, 20]);
    await wait(fast ? 0.05 : 0.5);
    // Rise to the reader, upright and facing the camera.
    const cam = ctx.camera;
    const rise = this.root.worldToLocal(cam.position.clone().add(cam.getWorldDirection(new THREE.Vector3()).multiplyScalar(0.3)));
    rise.y -= STICK_LEN * 0.55;
    const qFace = this.root.quaternion.clone().invert().multiply(cam.quaternion);
    const p0 = hero.position.clone();
    const q0 = hero.quaternion.clone();
    ctx.audio.play('reveal');
    await tween({
      duration: fast ? 0.05 : 1.1,
      ease: Ease.inOutCubic,
      onUpdate: (t) => {
        hero.position.lerpVectors(p0, rise, t);
        hero.quaternion.copy(q0).slerp(qFace, t);
      },
    });
    ctx.particles.burst({ origin: hero.getWorldPosition(new THREE.Vector3()), color: '#f7e3a8', amount: 0.15, speed: 0.3 });
    this.events.emit('stick', { number: this.armed });
  }

  // ───────────────────────────── stage ─────────────────────────────

  enter(): void {
    const { ctx } = this;
    ctx.sky.setMode('ambient');
    ctx.sky.setLayers({ lines: 'zodiac', labels: false, horizon: false, ecliptic: false, backdrop: true });
    ctx.sky.setIntensity(0.5, 1);
    ctx.audio.setAmbience('temple');
    ctx.rig.enabled = true;
    ctx.rig.parallax = 0.012;
    this.frame(1.4);
  }

  private frame(duration: number): void {
    const dist = this.ctx.rig.fitDistance(0.26, 40);
    const target = new THREE.Vector3(0, 0.09, 0);
    void this.ctx.rig.flyTo({ position: target.clone().add(new THREE.Vector3(0, 0.42, 0.9).normalize().multiplyScalar(dist)), target, fov: 40 }, { duration });
  }

  onResize(_vp: Viewport): void {
    this.frame(0.6);
  }

  exit(): void {
    this.resetSticks();
  }

  onPointer(e: PointerInfo): boolean {
    if (e.type === 'down') {
      this.pressed = true;
      this.shake(0.5);
    } else if (e.type === 'move' && this.pressed && Math.abs(e.dx) + Math.abs(e.dy) > 6) this.shake(0.35);
    else if (e.type === 'up' || e.type === 'cancel') this.pressed = false;
    return true;
  }

  update(f: FrameInfo): void {
    // Damped spring: each impulse rocks the cup forward.
    this.tiltVel += (-this.tilt * 90 - this.tiltVel * 7) * f.dt;
    this.tilt += this.tiltVel * f.dt;
    const lean = Math.min(0.6, this.energy * 0.5 + (this.out ? 0 : 0));
    this.cup.rotation.x = damp(this.cup.rotation.x, lean * 0.9 + this.tilt * 0.03, 10, f.dt);
    this.cup.rotation.z = Math.sin(f.time * 31) * 0.02 * Math.min(1, Math.abs(this.tiltVel) * 0.05);
    if (!this.out) this.energy = Math.max(0, this.energy - 0.03 * f.dt);

    const jitter = Math.min(1, Math.abs(this.tiltVel) * 0.04);
    for (let i = 0; i < STICKS; i++) {
      const s = this.seeds[i];
      const a = (i / STICKS) * Math.PI * 2 + s;
      const r = CUP_R * 0.62 * Math.sqrt((i % 7) / 7 + 0.1);
      this.dummy.position.set(Math.cos(a) * r, 0.006 + Math.abs(Math.sin(f.time * 23 + s)) * 0.012 * jitter, Math.sin(a) * r);
      this.dummy.rotation.set(Math.sin(a) * 0.1 + Math.sin(f.time * 19 + s) * 0.04 * jitter, s, -Math.cos(a) * 0.1 + Math.cos(f.time * 17 + s) * 0.04 * jitter);
      this.dummy.updateMatrix();
      this.sticks.setMatrixAt(i, this.dummy.matrix);
    }
    this.sticks.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    for (const d of this.disposables) d.dispose();
  }
}
