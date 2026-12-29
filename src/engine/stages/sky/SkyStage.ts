/**
 * Sky stage: the sky as seen from a place on Earth. Drag to look around, pinch/wheel to zoom, tap to identify.
 * In AR mode the device's orientation sensors aim the camera and the rear camera feed becomes the background.
 */
import * as THREE from 'three';
import { Emitter } from '@/core/emitter';
import { clamp, damp } from '@/core/tween';
import type { EngineContext, FrameInfo, PointerInfo, SkyLayers, SkyPick, SkyTarget, Stage } from '../../api';

const DEG = Math.PI / 180;

interface SkyEvents {
  select: { pick: SkyPick | null };
  time: { date: Date };
  ar: { on: boolean; camera: boolean };
}

export default class SkyStage implements Stage {
  readonly id = 'sky' as const;
  readonly root = new THREE.Group();
  readonly events = new Emitter<SkyEvents>();
  /** Simulated seconds per real second (1 = live, 0 = frozen) */
  timeRate = 1;
  time = new Date();
  arOn = false;

  private az = 180;
  private alt = 32;
  private fov = 68;
  private velAz = 0;
  private velAlt = 0;
  private dragging = false;
  private lat = 21.0285;
  private lon = 105.8542;
  private flightTo: { az: number; alt: number } | null = null;
  private headingOffset = 0;
  private video: HTMLVideoElement | null = null;
  private videoTex: THREE.VideoTexture | null = null;
  private stream: MediaStream | null = null;
  private readonly deviceQ = new THREE.Quaternion();
  private hasDevice = false;
  private timeEmit = 0;
  private active = false;
  private readonly userLayers: Partial<SkyLayers> = { lines: 'all', labels: true, planets: true, milkyWay: true, ecliptic: false };

  constructor(private readonly ctx: EngineContext) {}

  enter(): void {
    this.active = true;
    const { ctx } = this;
    ctx.rig.enabled = false;
    ctx.camera.position.set(0, 0, 0);
    ctx.sky.setObserver(this.lat, this.lon);
    ctx.sky.setTime(this.time);
    ctx.sky.setMode('observer');
    ctx.sky.setLayers({ ...this.userLayers, horizon: true, backdrop: true });
    ctx.sky.setIntensity(1, 1);
    ctx.sky.highlight(null);
    ctx.audio.setAmbience('sky');
    ctx.particles.setAmbient({ density: 0 });
  }

  exit(): void {
    this.active = false;
    this.stopAR();
    const { ctx } = this;
    ctx.camera.fov = 45;
    ctx.camera.updateProjectionMatrix();
    ctx.sky.setMode('ambient');
    ctx.sky.setLayers({ lines: 'zodiac', labels: false, horizon: false, ecliptic: false, backdrop: true });
    ctx.sky.highlight(null);
    ctx.rig.enabled = true;
  }

  // ───────────────────────────── public API ─────────────────────────────

  setPlace(lat: number, lon: number): void {
    this.lat = lat;
    this.lon = lon;
    this.ctx.sky.setObserver(lat, lon);
  }

  setTime(date: Date): void {
    this.time = date;
    this.ctx.sky.setTime(date);
    this.events.emit('time', { date });
  }

  setLayers(layers: Partial<SkyLayers>): void {
    Object.assign(this.userLayers, layers);
    if (this.active) this.ctx.sky.setLayers(layers);
  }

  /** Turn the view toward a target (no-op if it is unknown). Returns false when it is below the horizon. */
  lookAt(target: SkyTarget): boolean {
    const dir = this.ctx.sky.directionOf(target);
    if (!dir) return false;
    this.flightTo = { az: (Math.atan2(dir.x, -dir.z) / DEG + 360) % 360, alt: Math.asin(clamp(dir.y, -1, 1)) / DEG };
    this.ctx.sky.highlight(target);
    return dir.y > 0;
  }

  setHeadingOffset(deg: number): void {
    this.headingOffset = deg;
  }

  /**
   * AR: aim with the device's orientation sensors and show the rear camera behind the stars.
   * Must be called from a user gesture. Resolves false when sensors are unavailable (e.g. desktop).
   */
  async startAR(withCamera = true): Promise<boolean> {
    type IOSOrientation = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> };
    const DOE = (window as unknown as { DeviceOrientationEvent?: IOSOrientation }).DeviceOrientationEvent;
    if (!DOE) return false;
    try {
      if (DOE.requestPermission && (await DOE.requestPermission()) !== 'granted') return false;
    } catch {
      return false;
    }
    this.hasDevice = false;
    window.addEventListener('deviceorientationabsolute', this.onOrientation as EventListener);
    window.addEventListener('deviceorientation', this.onOrientation as EventListener);
    await new Promise((r) => setTimeout(r, 1200));
    if (!this.hasDevice) {
      this.stopAR();
      return false;
    }
    this.arOn = true;
    let camera = false;
    if (withCamera && navigator.mediaDevices?.getUserMedia) {
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }, audio: false });
        const video = document.createElement('video');
        video.playsInline = true;
        video.muted = true;
        video.srcObject = this.stream;
        await video.play();
        this.video = video;
        this.videoTex = new THREE.VideoTexture(video);
        this.videoTex.colorSpace = THREE.SRGBColorSpace;
        this.ctx.setBackground(this.videoTex);
        this.ctx.sky.setLayers({ backdrop: false, horizon: false });
        camera = true;
      } catch {
        camera = false;
      }
    }
    this.events.emit('ar', { on: true, camera });
    return true;
  }

  stopAR(): void {
    window.removeEventListener('deviceorientationabsolute', this.onOrientation as EventListener);
    window.removeEventListener('deviceorientation', this.onOrientation as EventListener);
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.video = null;
    if (this.videoTex) {
      this.ctx.setBackground(null);
      this.videoTex.dispose();
      this.videoTex = null;
    }
    if (this.arOn) {
      this.arOn = false;
      if (this.active) this.ctx.sky.setLayers({ backdrop: true, horizon: true });
      this.events.emit('ar', { on: false, camera: false });
    }
  }

  // ───────────────────────────── input ─────────────────────────────

  private absoluteSeen = false;
  private readonly onOrientation = (e: DeviceOrientationEvent & { webkitCompassHeading?: number }): void => {
    if (e.beta == null || e.gamma == null) return;
    // Prefer absolute (compass-referenced) readings once we have seen one.
    if (e.type === 'deviceorientationabsolute') this.absoluteSeen = true;
    else if (this.absoluteSeen) return;
    let alpha = e.alpha ?? 0;
    if (typeof e.webkitCompassHeading === 'number') alpha = 360 - e.webkitCompassHeading;
    this.hasDevice = true;
    const orient = ((screen.orientation?.angle ?? 0) as number) * DEG;
    const euler = new THREE.Euler(e.beta * DEG, alpha * DEG, -e.gamma * DEG, 'YXZ');
    this.deviceQ
      .setFromEuler(euler)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2))
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -orient));
  };

  onPointer(e: PointerInfo): boolean {
    if (e.type === 'down') {
      this.dragging = true;
      this.flightTo = null;
      this.velAz = this.velAlt = 0;
    } else if (e.type === 'move' && this.dragging && e.pressed && e.activePointers === 1) {
      const k = this.fov / this.ctx.viewport.height;
      if (this.arOn) this.headingOffset += e.dx * k;
      else {
        this.velAz = -e.dx * k;
        this.velAlt = e.dy * k;
        this.az += this.velAz;
        this.alt = clamp(this.alt + this.velAlt, -10, 89.5);
      }
    } else if (e.type === 'up' || e.type === 'cancel') {
      this.dragging = false;
    } else if (e.type === 'tap') {
      const pick = this.ctx.sky.pick(e.ray, Math.max(2.2, this.fov * 0.045));
      this.ctx.sky.highlight(pick && pick.kind !== 'star' ? (pick.kind === 'planet' ? { kind: 'planet', id: pick.id as never } : { kind: 'constellation', abbr: pick.id }) : null);
      this.events.emit('select', { pick });
      if (pick) this.ctx.audio.play('chime', { volume: 0.4 });
    }
    return true;
  }

  onZoom(delta: number): void {
    this.fov = clamp(this.fov * (1 + delta * 0.08), 18, 95);
  }

  update(f: FrameInfo): void {
    if (this.timeRate !== 0) {
      this.time = new Date(this.time.getTime() + f.dt * 1000 * this.timeRate);
      this.ctx.sky.setTime(this.time);
      this.timeEmit += f.dt;
      if (this.timeEmit > 0.5) {
        this.timeEmit = 0;
        this.events.emit('time', { date: this.time });
      }
    }
    const cam = this.ctx.camera;
    cam.position.set(0, 0, 0);
    if (this.arOn && this.hasDevice) {
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -this.headingOffset * DEG).multiply(this.deviceQ);
      cam.quaternion.slerp(q, 1 - Math.exp(-12 * f.dt));
    } else {
      if (this.flightTo) {
        let d = this.flightTo.az - this.az;
        d = ((d + 540) % 360) - 180;
        this.az += d * (1 - Math.exp(-3.5 * f.dt));
        this.alt = damp(this.alt, clamp(this.flightTo.alt, -5, 89), 3.5, f.dt);
        if (Math.abs(d) < 0.05) this.flightTo = null;
      } else if (!this.dragging) {
        this.az += this.velAz;
        this.alt = clamp(this.alt + this.velAlt, -10, 89.5);
        this.velAz *= Math.exp(-4 * f.dt);
        this.velAlt *= Math.exp(-4 * f.dt);
      }
      const a = this.az * DEG;
      const h = this.alt * DEG;
      cam.up.set(0, 1, 0);
      cam.lookAt(Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h));
    }
    // A portrait phone needs a taller field of view to feel as wide as a desktop.
    const fov = this.arOn ? (this.ctx.viewport.portrait ? 62 : 45) : this.fov;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = damp(cam.fov, fov, 8, f.dt);
      cam.updateProjectionMatrix();
    }
    // Cover-fit the camera feed.
    if (this.videoTex && this.video && this.video.videoWidth) {
      const va = this.video.videoWidth / this.video.videoHeight;
      const sa = this.ctx.viewport.width / this.ctx.viewport.height;
      const rx = Math.min(1, sa / va);
      const ry = Math.min(1, va / sa);
      this.videoTex.repeat.set(rx, ry);
      this.videoTex.offset.set((1 - rx) / 2, (1 - ry) / 2);
    }
  }
}
