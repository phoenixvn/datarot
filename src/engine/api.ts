/**
 * ENGINE CONTRACTS — the single source of truth for how 3D modules talk to each other and to the UI.
 *
 * World conventions (all modules MUST follow these):
 *  • three.js right-handed, Y up. World units are METERS at real-world scale (AR needs no rescaling).
 *  • A tarot card is 0.07 × 0.12 m (see CARD). Card local frame: X = width, Y = height, +Z = FACE normal
 *    (the illustrated side is visible from +Z, the back from −Z).
 *  • Table-top stages lay content on the XZ plane at y = 0, centred on the stage root's origin; the reader
 *    sits toward +Z looking toward −Z. Everything lives under `stage.root` so AR can re-anchor it.
 *  • Sky "horizon frame": +Y = zenith, −Z = north, +X = east.
 *  • Custom ShaderMaterial fragment shaders MUST end with
 *        #include <tonemapping_fragment>
 *        #include <colorspace_fragment>
 *    so they are correct both through the bloom composer (linear HDR target) and direct-to-screen (XR).
 *  • Bloom: anything with linear radiance > ~1.0 glows. Keep ordinary surfaces below 1.
 *  • Never create a second WebGLRenderer / render loop. Per-frame work goes in `Stage.update` or `ctx.onFrame`.
 */
import type * as THREE from 'three';
import type { ReadonlySignal } from '@preact/signals';
import type { Emitter, Unsub } from '@/core/emitter';
import type { CardId, GlyphId, Locale, PlanetId, QualityTier, SignId } from '@/core/types';

// ─────────────────────────────── basics ───────────────────────────────

export type StageId = 'home' | 'reading' | 'zodiac' | 'natal' | 'sky' | 'fortune';

/** Real-world tarot card size in meters. */
export const CARD = {
  width: 0.07,
  height: 0.12,
  radius: 0.0045,
  thickness: 0.0006,
  /** width / height */
  aspect: 0.07 / 0.12,
} as const;

export interface FrameInfo {
  /** Seconds since engine start */
  time: number;
  /** Seconds since the previous frame (clamped to 0.1) */
  dt: number;
  frame: number;
}

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Viewport {
  /** Canvas size in CSS px */
  width: number;
  height: number;
  dpr: number;
  /** CSS px covered by UI on each edge. The engine shifts the projection so the scene centres in the free area. */
  insets: Insets;
  /** Size of the unobstructed area in CSS px */
  freeWidth: number;
  freeHeight: number;
  /** freeWidth / freeHeight */
  freeAspect: number;
  /** freeAspect < 0.9 */
  portrait: boolean;
}

export interface PointerInfo {
  /** `tap` is emitted in addition to `up` when the press was short and did not move. */
  type: 'down' | 'move' | 'up' | 'tap' | 'cancel';
  /** World-space ray through the pointer (already accounts for view offset / XR pose). */
  ray: THREE.Ray;
  /** Client px (0 in XR) */
  x: number;
  y: number;
  /** Movement since the previous event of this pointer, CSS px */
  dx: number;
  dy: number;
  /** Normalised device coords −1..1 (y up) */
  ndcX: number;
  ndcY: number;
  pointerType: 'mouse' | 'touch' | 'pen' | 'xr';
  pointerId: number;
  /** True while the primary button / finger is down */
  pressed: boolean;
  /** Number of pointers currently down (≥2 means a pinch is in progress → usually ignore) */
  activePointers: number;
}

/**
 * A stage is one 3D "place" (home portal, reading table, natal wheel, …). Exactly one is active.
 * Modules default-export a class: `export default class XStage implements Stage { constructor(ctx: EngineContext) }`.
 * Stage-specific methods/events (called by the UI through `engine.stage<XStage>('x')`) are public members of that class.
 */
export interface Stage {
  readonly id: StageId;
  /** Everything the stage renders. The engine adds it to the scene before `enter` and removes it after `exit`. */
  readonly root: THREE.Group;
  /** One-time async setup (geometry, textures). Called once before the first `enter`. */
  init?(): void | Promise<void>;
  /** Become active: set the camera (ctx.rig), sky mode, ambience; animate in. */
  enter(params?: unknown): void | Promise<void>;
  /** Animate out and stop interactions. Must leave shared services (sky, particles) in a neutral state. */
  exit(): void | Promise<void>;
  update(frame: FrameInfo): void;
  /** Return true if the event was consumed. */
  onPointer?(e: PointerInfo): boolean | void;
  /** Wheel / pinch zoom. `delta` > 0 = zoom out. Normalised so one wheel notch ≈ 1. */
  onZoom?(delta: number): void;
  /** Viewport or insets changed (also called right after `enter`). */
  onResize?(viewport: Viewport): void;
  dispose?(): void;
}

export interface CameraPose {
  position: THREE.Vector3Like;
  target: THREE.Vector3Like;
  /** Vertical field of view in degrees */
  fov?: number;
}

/** Smooth camera owner. Stages describe WHERE to look; the rig handles easing, parallax and shake. */
export interface CameraRigApi {
  /** When false the rig leaves the camera alone (a stage or an XR/gyro driver controls it). */
  enabled: boolean;
  /** Pointer-parallax amplitude in meters (0 disables). */
  parallax: number;
  readonly position: THREE.Vector3;
  readonly target: THREE.Vector3;
  fov: number;
  /** Jump immediately. */
  set(pose: CameraPose): void;
  /** Ease to a pose. Resolves on arrival (or when superseded). */
  flyTo(pose: CameraPose, opts?: { duration?: number; ease?: (t: number) => number }): Promise<void>;
  /** Small decaying shake (meters). */
  shake(amplitude?: number, duration?: number): void;
  /**
   * Distance at which a sphere of `radius` fits inside the FREE viewport area for the given fov
   * (defaults to the rig's current fov). Use it to build poses that work in portrait and landscape.
   */
  fitDistance(radius: number, fov?: number): number;
}

/** Optional external camera controller (WebXR, device-orientation). While set, the rig is bypassed. */
export interface CameraDriver {
  update(camera: THREE.PerspectiveCamera, frame: FrameInfo): void;
}

export interface EngineEvents {
  /** Fired after a stage finished entering */
  stage: { id: StageId };
  resize: Viewport;
  /** XR / magic-window mode changed */
  xr: { mode: XrMode };
  quality: { tier: QualityTier };
}

/** Passed to every stage and service. */
export interface EngineContext {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly canvas: HTMLCanvasElement;
  /** DOM layer above the canvas (pointer-events: none) for projected labels and hints. */
  readonly overlay: HTMLElement;
  readonly rig: CameraRigApi;
  readonly viewport: Viewport;
  readonly quality: ReadonlySignal<QualityTier>;
  readonly reducedMotion: ReadonlySignal<boolean>;
  readonly locale: ReadonlySignal<Locale>;
  readonly events: Emitter<EngineEvents>;

  // Shared services (always present; may be degraded on weak devices)
  readonly sky: SkyApi;
  readonly cards: CardKit;
  readonly particles: ParticleApi;
  readonly audio: AudioApi;
  readonly xr: XrApi;

  /** Per-frame callback independent of stages. Returns an unsubscribe function. */
  onFrame(cb: (frame: FrameInfo) => void): Unsub;
  /** Replace the camera controller (null restores the rig). */
  setCameraDriver(driver: CameraDriver | null): void;
  /**
   * Scene background: null = deep space (default); a texture = e.g. a live camera feed;
   * 'transparent' = draw nothing behind the scene (required while a WebXR AR session shows the real world).
   */
  setBackground(background: THREE.Texture | 'transparent' | null): void;
  /** Bloom strength multiplier (1 = default). Stages may tone it down for busy scenes. */
  setBloom(strength: number): void;
  /** Feed a synthetic pointer event into the active stage (used by XR select events). */
  dispatchPointer(e: PointerInfo): void;
  /** Vibrate if the device and user settings allow. */
  haptic(pattern?: number | number[]): void;
  /** True while a WebXR session is presenting */
  readonly xrPresenting: boolean;
}

// ──────────────────────────────── sky ────────────────────────────────

export type SkyTarget =
  | { kind: 'sign'; id: SignId }
  | { kind: 'planet'; id: PlanetId }
  /** IAU 3-letter abbreviation, e.g. "Ori" */
  | { kind: 'constellation'; abbr: string }
  /** J2000 equatorial coordinates in degrees */
  | { kind: 'radec'; ra: number; dec: number };

export interface SkyLayers {
  /** Constellation stick figures: none, the 13 ecliptic ones, or all 88 */
  lines: 'none' | 'zodiac' | 'all';
  /** Constellation / planet / bright-star name labels */
  labels: boolean;
  planets: boolean;
  milkyWay: boolean;
  /** Ecliptic great circle with sign boundaries */
  ecliptic: boolean;
  /** Horizon ring, ground fade and N/E/S/W marks (observer mode only) */
  horizon: boolean;
  /** The opaque deep-space backdrop; switch off to let a camera feed show through */
  backdrop: boolean;
}

export interface SkyPick {
  kind: 'star' | 'planet' | 'constellation';
  /** Display name in the current locale */
  name: string;
  /** e.g. constellation abbr, planet id, or star designation */
  id: string;
  /** Apparent magnitude when known */
  mag?: number;
  /** Constellation the object is in (IAU abbr) */
  constellation?: string;
  /** Unit direction in world space */
  direction: THREE.Vector3;
  /** Altitude / azimuth in degrees for the current observer+time (observer mode) */
  alt?: number;
  az?: number;
}

/**
 * The real night sky (bright-star catalogue, constellations, Sun/Moon/planets from a true ephemeris).
 * It is the backdrop of EVERY stage: `ambient` mode drifts slowly with no horizon; `observer` mode shows the
 * sky as seen from a place on Earth at a given instant.
 */
export interface SkyApi {
  /** Parented to the scene by the engine; follows the camera position (it is "at infinity"). */
  readonly object: THREE.Object3D;
  setMode(mode: 'ambient' | 'observer'): void;
  setObserver(lat: number, lon: number): void;
  /** Instant used for planet positions and (observer mode) sky rotation. */
  setTime(date: Date): void;
  setLayers(layers: Partial<SkyLayers>): void;
  /** Overall brightness 0..1 with a fade (ambient backdrops typically 0.5–0.8). */
  setIntensity(value: number, duration?: number): void;
  /** Emphasise one target (its constellation figure brightens, others dim). null clears. */
  highlight(target: SkyTarget | null, opts?: { duration?: number }): void;
  /**
   * Ambient mode: rotate the dome so `target` ends up in the given view direction
   * (default: straight ahead of the camera, slightly above centre). Resolves when the move finishes.
   */
  bring(target: SkyTarget, opts?: { duration?: number; direction?: THREE.Vector3Like }): Promise<void>;
  /** Current world-space unit direction of a target (null if unknown). */
  directionOf(target: SkyTarget): THREE.Vector3 | null;
  /** Nearest named object to a world ray within `maxAngleDeg` (default 3°). */
  pick(ray: THREE.Ray, maxAngleDeg?: number): SkyPick | null;
  /** Brief radial star-streak flourish used for stage transitions. */
  warp(strength?: number): void;
  update(frame: FrameInfo): void;
  dispose(): void;
}

// ─────────────────────────────── cards ───────────────────────────────

/** One physical card. A THREE.Group whose children are the face/back/edge meshes. */
export interface CardObject extends THREE.Group {
  /** Currently painted card, or null while it is an anonymous face-down card */
  readonly cardId: CardId | null;
  /** 0..1 golden rim/foil glow (hover, selection) */
  glow: number;
  /** 0..1 darkening (cards that are not in focus) */
  dim: number;
  /** Convenience flag for picking; stages may also use `userData`. */
  userData: Record<string, unknown>;
}

export interface CardKit {
  /** New face-down card sharing geometry and the back material. Cheap — a full 78-card deck is fine. */
  create(): CardObject;
  /** Paint (cached) the illustrated face for `cardId` in the current locale and show it on this card. */
  setFace(card: CardObject, cardId: CardId): Promise<void>;
  /** Warm the face cache. */
  preload(ids: CardId[]): Promise<void>;
  /** A 2D canvas of the face (for DOM thumbnails / share images). Cached per size+locale. */
  faceCanvas(cardId: CardId, width: number): Promise<HTMLCanvasElement>;
  backCanvas(width: number): Promise<HTMLCanvasElement>;
  release(card: CardObject): void;
  update(frame: FrameInfo): void;
  dispose(): void;
}

// ───────────────────────────── particles ─────────────────────────────

export type ShapeSource =
  | { kind: 'glyph'; id: GlyphId }
  | { kind: 'text'; text: string }
  /** SVG path data in a 100×100 box */
  | { kind: 'path'; d: string }
  /** xyz triples, roughly within [-1, 1] */
  | { kind: 'points'; points: Float32Array };

/**
 * Stardust. WebGPU compute (hundreds of thousands of particles) when available, WebGL points otherwise.
 * Positions are in world space and follow the main camera.
 */
export interface ParticleApi {
  readonly backend: 'webgpu' | 'webgl';
  /** Number of simulated particles */
  readonly count: number;
  /** Idle dust drifting in a volume around `center` (density 0 hides it). */
  setAmbient(opts: { density: number; center?: THREE.Vector3Like; radius?: number; color?: THREE.ColorRepresentation }): void;
  /** One-shot radial burst. */
  burst(opts: {
    origin: THREE.Vector3Like;
    color?: THREE.ColorRepresentation;
    /** 0..1 fraction of the particle pool to use (default 0.15) */
    amount?: number;
    speed?: number;
    /** Seconds */
    life?: number;
  }): void;
  /**
   * Gather particles into a shape facing the camera, hold, then let them drift away.
   * Resolves when the shape has formed.
   */
  form(
    shape: ShapeSource,
    opts: {
      center: THREE.Vector3Like;
      /** Height of the shape in meters */
      size: number;
      color?: THREE.ColorRepresentation;
      /** Seconds to hold before releasing; Infinity = until `release()` */
      hold?: number;
    },
  ): Promise<void>;
  release(): void;
  update(frame: FrameInfo): void;
  resize(viewport: Viewport): void;
  dispose(): void;
}

// ─────────────────────────────── audio ───────────────────────────────

export type SfxId =
  | 'tap' | 'hover' | 'whoosh' | 'shuffle' | 'deal' | 'flip' | 'reveal'
  | 'chime' | 'gong' | 'sparkle' | 'rattle' | 'stick' | 'success' | 'error';

export type AmbienceId = 'none' | 'cosmos' | 'ritual' | 'sky' | 'temple';

/** Fully synthesised audio (Web Audio) — no sample files. Silent until `unlock()` runs inside a user gesture. */
export interface AudioApi {
  /** Call from the first pointer/keyboard gesture. Safe to call repeatedly. */
  unlock(): void;
  setEnabled(on: boolean): void;
  setAmbience(id: AmbienceId, fadeSeconds?: number): void;
  play(id: SfxId, opts?: { volume?: number; pitch?: number; pan?: number; delay?: number }): void;
  dispose(): void;
}

// ───────────────────────────────── xr ─────────────────────────────────

export type XrMode = 'none' | 'webxr' | 'magic-window';

export interface XrSupport {
  /** WebXR `immersive-ar` (Android Chrome, Quest, Vision Pro) */
  immersiveAr: boolean;
  /** getUserMedia rear camera available */
  camera: boolean;
  /** Device orientation sensors available (may still need a permission prompt) */
  orientation: boolean;
}

export interface XrApi {
  readonly support: ReadonlySignal<XrSupport>;
  readonly mode: ReadonlySignal<XrMode>;
  /** True once AR content has been placed on a real surface */
  readonly placed: ReadonlySignal<boolean>;
  /**
   * Start WebXR AR. `content` (a stage root) is hidden until the user taps a detected surface,
   * then anchored there (uniformly scaled so `footprint` meters fit a table). Must be called from a user gesture.
   */
  startAR(opts: { content: THREE.Object3D; footprint: number; domOverlay?: HTMLElement }): Promise<void>;
  /**
   * 3-DoF "magic window": the device's orientation drives the camera; optionally the rear camera feed
   * becomes the background. Works on iOS/Android without WebXR. Must be called from a user gesture.
   */
  startMagicWindow(opts?: { camera?: boolean }): Promise<void>;
  /** Manual heading correction in degrees (compass drift). */
  setHeadingOffset(deg: number): void;
  /** Re-run surface placement (WebXR). */
  replace(): void;
  stop(): Promise<void>;
  update(frame: FrameInfo): void;
  dispose(): void;
}
