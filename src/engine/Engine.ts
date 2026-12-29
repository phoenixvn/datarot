import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { computed, signal, type ReadonlySignal } from '@preact/signals';
import { Emitter, type Unsub } from '@/core/emitter';
import { locale, reducedMotion, settings } from '@/core/state';
import { damp, setInstantTweens, updateTweens } from '@/core/tween';
import type { Locale, QualityTier } from '@/core/types';
import type {
  AudioApi, CameraDriver, CardKit, EngineContext, EngineEvents, FrameInfo, Insets, ParticleApi,
  PointerInfo, SkyApi, Stage, StageId, Viewport, XrApi,
} from './api';
import { CameraRig } from './CameraRig';

type StageModule = { default: new (ctx: EngineContext) => Stage };
type StageLoader = () => Promise<StageModule>;

interface Services {
  sky: SkyApi;
  cards: CardKit;
  particles: ParticleApi;
  audio: AudioApi;
  xr: XrApi;
}

const QUALITY: Record<QualityTier, { dpr: number; bloom: boolean; bloomScale: number }> = {
  low: { dpr: 1, bloom: false, bloomScale: 0.5 },
  medium: { dpr: 1.5, bloom: true, bloomScale: 0.5 },
  high: { dpr: 2, bloom: true, bloomScale: 1 },
};

const BLOOM_BASE = { strength: 0.55, radius: 0.62, threshold: 0.9 };
const CLEAR_COLOR = 0x02030b;

function detectTier(renderer: THREE.WebGLRenderer): QualityTier {
  const forced = new URLSearchParams(location.search).get('q');
  if (forced === 'low' || forced === 'medium' || forced === 'high') return forced;
  const gl = renderer.getContext();
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '').toLowerCase();
  if (/swiftshader|llvmpipe|software|basic render/.test(gpu)) return 'low';
  const nav = navigator as Navigator & { deviceMemory?: number };
  const mobile = matchMedia('(pointer: coarse)').matches;
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
  if (mobile) return weak ? 'low' : 'medium';
  return weak ? 'medium' : 'high';
}

/**
 * The one renderer, scene, camera and frame loop. Stages plug in via `registerStage` and are switched with `go`.
 * Implements EngineContext; services are attached by `boot.ts` right after construction.
 */
export class Engine implements EngineContext {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(45, 1, 0.01, 200);
  readonly canvas: HTMLCanvasElement;
  readonly overlay: HTMLElement;
  readonly rig: CameraRig;
  readonly events = new Emitter<EngineEvents>();
  readonly locale: ReadonlySignal<Locale> = locale;
  readonly reducedMotion: ReadonlySignal<boolean> = reducedMotion;

  private readonly autoTier = signal<QualityTier>('medium');
  readonly quality: ReadonlySignal<QualityTier> = computed(() => {
    const q = settings.value.quality;
    return q === 'auto' ? this.autoTier.value : q;
  });

  readonly viewport: Viewport = {
    width: 1, height: 1, dpr: 1,
    insets: { top: 0, right: 0, bottom: 0, left: 0 },
    freeWidth: 1, freeHeight: 1, freeAspect: 1, portrait: false,
  };

  sky!: SkyApi;
  cards!: CardKit;
  particles!: ParticleApi;
  audio!: AudioApi;
  xr!: XrApi;

  /** Currently active stage (null before the first `go`) */
  active: Stage | null = null;
  readonly activeId = signal<StageId | null>(null);
  /** True while a stage transition is running */
  readonly busy = signal(false);

  private readonly loaders = new Map<StageId, StageLoader>();
  private readonly stages = new Map<StageId, Promise<Stage>>();
  private transition: Promise<void> = Promise.resolve();
  private wantedId: StageId | null = null;

  private readonly spaceColor = new THREE.Color(CLEAR_COLOR);
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private bloomMul = 1;
  private readonly frameCbs = new Set<(f: FrameInfo) => void>();
  private driver: CameraDriver | null = null;
  private readonly frame: FrameInfo = { time: 0, dt: 0, frame: 0 };
  private lastMs = 0;
  private running = false;
  private disposed = false;

  // view-offset shift (CSS px), eased toward the target derived from insets
  private readonly shift = new THREE.Vector2();
  private readonly shiftTarget = new THREE.Vector2();
  private viewDirty = true;

  // pointer bookkeeping
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointers = new Map<number, { x: number; y: number; downX: number; downY: number; downAt: number; moved: boolean }>();
  private pinchDist = 0;

  // frame-time governor for automatic quality
  private slowFrames = 0;
  private governorFrames = 0;

  private readonly resizeObserver: ResizeObserver;
  private readonly disposers: Unsub[] = [];

  constructor(canvas: HTMLCanvasElement, overlay: HTMLElement) {
    this.canvas = canvas;
    this.overlay = overlay;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(CLEAR_COLOR, 1);
    // A Color background (not just the clear colour) so the composer's linear target is cleared in the
    // right colour space — an explicit clear with autoClear=false would otherwise reuse sRGB-encoded values.
    this.scene.background = this.spaceColor;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.xr.enabled = true;
    this.autoTier.value = detectTier(this.renderer);

    // Soft image-based light for PBR props (sticks, crystal ball, chart rings) + a key/fill pair.
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.35;
    pmrem.dispose();
    const hemi = new THREE.HemisphereLight(0x8fa8ff, 0x1a1030, 0.6);
    const key = new THREE.DirectionalLight(0xfff0d2, 1.6);
    key.position.set(0.6, 1.4, 0.8);
    const rim = new THREE.DirectionalLight(0x7f6bff, 0.7);
    rim.position.set(-0.8, 0.5, -0.9);
    this.scene.add(hemi, key, rim, this.camera);

    this.rig = new CameraRig(this.camera, () => this.viewport);

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), BLOOM_BASE.strength, BLOOM_BASE.radius, BLOOM_BASE.threshold);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.bindPointer();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.resize();

    this.disposers.push(
      this.quality.subscribe(() => {
        this.resize();
        this.events.emit('quality', { tier: this.quality.value });
      }),
      this.reducedMotion.subscribe((on) => setInstantTweens(on)),
    );
    const onVisibility = () => {
      this.lastMs = 0; // avoid a giant dt after the tab was hidden
    };
    document.addEventListener('visibilitychange', onVisibility);
    this.disposers.push(() => document.removeEventListener('visibilitychange', onVisibility));
  }

  /** Called by boot.ts once the service objects exist. */
  attachServices(s: Services): void {
    this.sky = s.sky;
    this.cards = s.cards;
    this.particles = s.particles;
    this.audio = s.audio;
    this.xr = s.xr;
    this.scene.add(s.sky.object);
  }

  get xrPresenting(): boolean {
    return this.renderer.xr.isPresenting;
  }

  // ───────────────────────────── stages ─────────────────────────────

  registerStage(id: StageId, loader: StageLoader): void {
    this.loaders.set(id, loader);
  }

  /** Get (lazily creating + initialising) a stage without activating it. */
  stage<T extends Stage = Stage>(id: StageId): Promise<T> {
    let p = this.stages.get(id);
    if (!p) {
      const loader = this.loaders.get(id);
      if (!loader) return Promise.reject(new Error(`Stage not registered: ${id}`));
      p = loader().then(async (mod) => {
        const stage = new mod.default(this);
        stage.root.visible = false;
        await stage.init?.();
        return stage;
      });
      this.stages.set(id, p);
      p.catch(() => this.stages.delete(id));
    }
    return p as Promise<T>;
  }

  /** Switch the active stage. Calls are serialised; only the most recent request wins. */
  go(id: StageId, params?: unknown): Promise<void> {
    this.wantedId = id;
    this.transition = this.transition
      .catch(() => {})
      .then(async () => {
        if (this.wantedId !== id) return; // superseded while waiting
        if (this.active?.id === id) return;
        this.busy.value = true;
        try {
          const next = await this.stage(id);
          const prev = this.active;
          if (prev) {
            await prev.exit();
            prev.root.visible = false;
            this.scene.remove(prev.root);
          }
          this.active = next;
          this.activeId.value = id;
          this.scene.add(next.root);
          next.root.visible = true;
          next.onResize?.(this.viewport);
          await next.enter(params);
          this.events.emit('stage', { id });
        } finally {
          this.busy.value = false;
        }
      });
    return this.transition;
  }

  // ─────────────────────────── context API ───────────────────────────

  onFrame(cb: (frame: FrameInfo) => void): Unsub {
    this.frameCbs.add(cb);
    return () => this.frameCbs.delete(cb);
  }

  setCameraDriver(driver: CameraDriver | null): void {
    this.driver = driver;
  }

  setBackground(background: THREE.Texture | 'transparent' | null): void {
    if (background === 'transparent') {
      this.scene.background = null;
      this.renderer.setClearColor(0x000000, 0);
    } else {
      this.scene.background = background ?? this.spaceColor;
      this.renderer.setClearColor(CLEAR_COLOR, 1);
    }
  }

  setBloom(strength: number): void {
    this.bloomMul = strength;
    this.bloomPass.strength = BLOOM_BASE.strength * strength;
  }

  haptic(pattern: number | number[] = 12): void {
    if (!settings.value.haptics) return;
    try {
      navigator.vibrate?.(pattern);
    } catch {
      /* unsupported */
    }
  }

  /** CSS px covered by UI chrome on each edge; the scene re-centres in what is left. */
  setInsets(insets: Partial<Insets>): void {
    Object.assign(this.viewport.insets, insets);
    this.updateFreeArea();
    this.active?.onResize?.(this.viewport);
    this.events.emit('resize', this.viewport);
  }

  dispatchPointer(e: PointerInfo): void {
    this.active?.onPointer?.(e);
  }

  // ───────────────────────────── lifecycle ─────────────────────────────

  start(): void {
    if (this.running) return;
    this.running = true;
    this.renderer.setAnimationLoop((ms) => this.tick(ms));
  }

  stop(): void {
    this.running = false;
    this.renderer.setAnimationLoop(null);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.stop();
    this.resizeObserver.disconnect();
    for (const d of this.disposers) d();
    for (const p of this.stages.values()) void p.then((s) => s.dispose?.()).catch(() => {});
    this.sky?.dispose();
    this.cards?.dispose();
    this.particles?.dispose();
    this.audio?.dispose();
    this.xr?.dispose();
    this.composer.dispose();
    this.renderer.dispose();
  }

  private tick(ms: number): void {
    const f = this.frame;
    f.dt = this.lastMs ? Math.min(0.1, (ms - this.lastMs) / 1000) : 1 / 60;
    this.lastMs = ms;
    f.time += f.dt;
    f.frame++;

    updateTweens(f.dt);
    for (const cb of this.frameCbs) cb(f);
    this.active?.update(f);

    const presenting = this.renderer.xr.isPresenting;
    if (this.driver) this.driver.update(this.camera, f);
    else if (!presenting) this.rig.update(f);

    this.applyShift(f.dt, presenting);
    this.camera.updateMatrixWorld();

    this.xr?.update(f);
    this.sky?.object.position.setFromMatrixPosition(this.camera.matrixWorld);
    this.sky?.update(f);
    this.cards?.update(f);
    this.particles?.update(f);

    const q = QUALITY[this.quality.value];
    if (presenting || !q.bloom) this.renderer.render(this.scene, this.camera);
    else this.composer.render(f.dt);

    this.govern(f.dt, presenting);
  }

  /** Step the automatic quality tier down when frames are consistently slow. Never steps back up. */
  private govern(dt: number, presenting: boolean): void {
    if (presenting || settings.value.quality !== 'auto' || this.frame.frame < 90) return;
    this.governorFrames++;
    if (dt > 1 / 28) this.slowFrames++;
    if (this.governorFrames >= 120) {
      if (this.slowFrames > 80 && this.autoTier.value !== 'low') {
        this.autoTier.value = this.autoTier.value === 'high' ? 'medium' : 'low';
      }
      this.governorFrames = 0;
      this.slowFrames = 0;
    }
  }

  // ───────────────────────────── sizing ─────────────────────────────

  private resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const q = QUALITY[this.quality.value];
    const dpr = Math.min(window.devicePixelRatio || 1, q.dpr);
    const vp = this.viewport;
    vp.width = width;
    vp.height = height;
    vp.dpr = dpr;

    if (!this.renderer.xr.isPresenting) {
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(width, height, false);
    }
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(width, height);
    this.bloomPass.resolution.set(width * dpr * q.bloomScale, height * dpr * q.bloomScale);
    this.bloomPass.strength = BLOOM_BASE.strength * this.bloomMul;

    this.camera.aspect = width / height;
    this.viewDirty = true;
    this.updateFreeArea();
    this.camera.updateProjectionMatrix();
    this.particles?.resize(vp);
    this.active?.onResize?.(vp);
    this.events.emit('resize', vp);
  }

  private updateFreeArea(): void {
    const vp = this.viewport;
    const { top, right, bottom, left } = vp.insets;
    vp.freeWidth = Math.max(1, vp.width - left - right);
    vp.freeHeight = Math.max(1, vp.height - top - bottom);
    vp.freeAspect = vp.freeWidth / vp.freeHeight;
    vp.portrait = vp.freeAspect < 0.9;
    this.shiftTarget.set((left - right) / 2, (top - bottom) / 2);
  }

  /** Ease the principal point toward the centre of the free area (keeps the scene clear of UI panels). */
  private applyShift(dt: number, presenting: boolean): void {
    if (presenting) return;
    const vp = this.viewport;
    const tx = this.shiftTarget.x;
    const ty = this.shiftTarget.y;
    let sx = damp(this.shift.x, tx, 6, dt);
    let sy = damp(this.shift.y, ty, 6, dt);
    if (Math.abs(sx - tx) < 0.05) sx = tx;
    if (Math.abs(sy - ty) < 0.05) sy = ty;
    if (!this.viewDirty && sx === this.shift.x && sy === this.shift.y) return;
    this.viewDirty = false;
    this.shift.set(sx, sy);
    if (sx === 0 && sy === 0) this.camera.clearViewOffset();
    else this.camera.setViewOffset(vp.width, vp.height, -sx, -sy, vp.width, vp.height);
  }

  // ───────────────────────────── pointer ─────────────────────────────

  private makeInfo(type: PointerInfo['type'], ev: PointerEvent, dx: number, dy: number): PointerInfo {
    const rect = this.canvas.getBoundingClientRect();
    const ndcX = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -(((ev.clientY - rect.top) / rect.height) * 2 - 1);
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    return {
      type,
      ray: this.raycaster.ray.clone(),
      x: ev.clientX,
      y: ev.clientY,
      dx,
      dy,
      ndcX,
      ndcY,
      pointerType: (ev.pointerType as PointerInfo['pointerType']) || 'mouse',
      pointerId: ev.pointerId,
      pressed: this.pointers.has(ev.pointerId),
      activePointers: this.pointers.size,
    };
  }

  private bindPointer(): void {
    const el = this.canvas;
    el.style.touchAction = 'none';

    const onDown = (ev: PointerEvent) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      this.audio?.unlock();
      this.pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, downX: ev.clientX, downY: ev.clientY, downAt: performance.now(), moved: false });
      try {
        el.setPointerCapture(ev.pointerId);
      } catch {
        /* synthetic events */
      }
      if (this.pointers.size === 2) this.pinchDist = this.currentPinch();
      this.active?.onPointer?.(this.makeInfo('down', ev, 0, 0));
    };

    const onMove = (ev: PointerEvent) => {
      const p = this.pointers.get(ev.pointerId);
      const dx = p ? ev.clientX - p.x : ev.movementX || 0;
      const dy = p ? ev.clientY - p.y : ev.movementY || 0;
      if (p) {
        p.x = ev.clientX;
        p.y = ev.clientY;
        if (Math.hypot(ev.clientX - p.downX, ev.clientY - p.downY) > 8) p.moved = true;
      }
      if (this.pointers.size >= 2) {
        const d = this.currentPinch();
        if (this.pinchDist > 0 && d > 0) this.active?.onZoom?.(Math.log(this.pinchDist / d) * 6);
        this.pinchDist = d;
      }
      const info = this.makeInfo('move', ev, dx, dy);
      if (ev.pointerType !== 'touch' || p) this.rig.setPointer(info.ndcX, info.ndcY);
      this.active?.onPointer?.(info);
    };

    const onUp = (ev: PointerEvent) => {
      const p = this.pointers.get(ev.pointerId);
      if (!p) return;
      this.pointers.delete(ev.pointerId);
      this.pinchDist = 0;
      this.active?.onPointer?.(this.makeInfo('up', ev, 0, 0));
      if (!p.moved && performance.now() - p.downAt < 450 && this.pointers.size === 0) {
        this.active?.onPointer?.(this.makeInfo('tap', ev, 0, 0));
      }
    };

    const onCancel = (ev: PointerEvent) => {
      if (!this.pointers.delete(ev.pointerId)) return;
      this.pinchDist = 0;
      this.active?.onPointer?.(this.makeInfo('cancel', ev, 0, 0));
    };

    const onWheel = (ev: WheelEvent) => {
      ev.preventDefault();
      const unit = ev.deltaMode === 1 ? 33 : ev.deltaMode === 2 ? 400 : 1;
      this.active?.onZoom?.((ev.deltaY * unit) / 100);
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onCancel);
    el.addEventListener('wheel', onWheel, { passive: false });
    this.disposers.push(() => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onCancel);
      el.removeEventListener('wheel', onWheel);
    });
  }

  private currentPinch(): number {
    const pts = [...this.pointers.values()];
    if (pts.length < 2) return 0;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }
}
