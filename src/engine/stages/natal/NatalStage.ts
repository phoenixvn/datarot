/** Natal stage: the chart wheel as a disc of light floating in space, gently swaying. */
import * as THREE from 'three';
import { Ease, damp, tween } from '@/core/tween';
import type { NatalChart, PointId } from '@/core/types';
import { drawChartWheel } from '@/features/natal/wheel';
import { ensureFonts } from '../../art';
import type { EngineContext, FrameInfo, PointerInfo, Stage, Viewport } from '../../api';

const RADIUS = 0.24;

export default class NatalStage implements Stage {
  readonly id = 'natal' as const;
  readonly root = new THREE.Group();
  private canvas!: HTMLCanvasElement;
  private texture!: THREE.CanvasTexture;
  private disc!: THREE.Mesh<THREE.CircleGeometry, THREE.MeshBasicMaterial>;
  private chart: NatalChart | null = null;
  private focused: PointId | null = null;
  private yaw = 0;
  private pitch = 0;
  private dragging = false;
  private spin = 0;

  constructor(private readonly ctx: EngineContext) {}

  async init(): Promise<void> {
    await ensureFonts();
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvas.height = this.ctx.quality.value === 'low' ? 1024 : 1536;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    this.disc = new THREE.Mesh(
      new THREE.CircleGeometry(RADIUS * 1.12, 96),
      new THREE.MeshBasicMaterial({ map: this.texture, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
    );
    this.root.add(this.disc);
    this.redraw();
  }

  private redraw(): void {
    const g = this.canvas.getContext('2d')!;
    const s = this.canvas.width;
    g.save();
    g.clearRect(0, 0, s, s);
    // Leave a margin for the AC/MC tags outside the ring.
    g.translate(s * 0.055, s * 0.055);
    drawChartWheel(g, this.chart, s * 0.89, this.focused);
    g.restore();
    this.texture.needsUpdate = true;
  }

  async setChart(chart: NatalChart | null): Promise<void> {
    this.chart = chart;
    this.focused = null;
    this.redraw();
    if (chart) {
      this.ctx.audio.play('reveal');
      this.ctx.particles.burst({ origin: this.disc.getWorldPosition(new THREE.Vector3()), color: '#f7e3a8', amount: 0.15, speed: 0.4 });
    }
    if (this.ctx.reducedMotion.value) return;
    await tween({ duration: 1.4, ease: Ease.outCubic, onUpdate: (t) => (this.spin = (1 - t) * 2.2) });
  }

  focus(point: PointId | null): void {
    this.focused = point;
    this.redraw();
    const planet = point && point !== 'asc' && point !== 'mc' && point !== 'northNode' ? point : null;
    this.ctx.sky.highlight(planet ? { kind: 'planet', id: planet } : null);
  }

  enter(): void {
    const { ctx } = this;
    ctx.sky.setMode('ambient');
    ctx.sky.setLayers({ lines: 'zodiac', labels: false, horizon: false, ecliptic: false, backdrop: true });
    ctx.sky.setIntensity(0.55, 1);
    ctx.audio.setAmbience('cosmos');
    ctx.rig.enabled = true;
    ctx.rig.parallax = 0.012;
    this.frame(1.4);
  }

  private frame(duration: number): void {
    const dist = this.ctx.rig.fitDistance(RADIUS * 1.18, 40);
    void this.ctx.rig.flyTo({ position: { x: 0, y: 0.02, z: dist }, target: { x: 0, y: 0, z: 0 }, fov: 40 }, { duration });
  }

  onResize(_vp: Viewport): void {
    this.frame(0.6);
  }

  exit(): void {
    this.ctx.sky.highlight(null);
  }

  onPointer(e: PointerInfo): boolean {
    if (e.type === 'down') this.dragging = true;
    else if (e.type === 'up' || e.type === 'cancel') this.dragging = false;
    else if (e.type === 'move' && this.dragging && e.pressed) {
      this.yaw = THREE.MathUtils.clamp(this.yaw + e.dx * 0.006, -0.7, 0.7);
      this.pitch = THREE.MathUtils.clamp(this.pitch + e.dy * 0.006, -0.6, 0.6);
    }
    return true;
  }

  update(f: FrameInfo): void {
    if (!this.dragging) {
      this.yaw = damp(this.yaw, 0, 1.5, f.dt);
      this.pitch = damp(this.pitch, 0, 1.5, f.dt);
    }
    this.disc.rotation.set(-0.38 + this.pitch + Math.sin(f.time * 0.35) * 0.03, this.yaw + Math.sin(f.time * 0.27) * 0.05, this.spin);
  }

  dispose(): void {
    this.texture.dispose();
    this.disc.geometry.dispose();
    this.disc.material.dispose();
  }
}
