import * as THREE from 'three';
import { Ease, damp, tween, type TweenHandle } from '@/core/tween';
import type { CameraPose, CameraRigApi, FrameInfo, Viewport } from './api';

const v = (p: THREE.Vector3Like, out: THREE.Vector3): THREE.Vector3 => out.set(p.x, p.y, p.z);

/**
 * Owns the camera unless a CameraDriver (XR / gyro) is installed or `enabled` is false.
 * Position/target/fov are eased by `flyTo`; pointer parallax and shake are layered on top each frame.
 */
export class CameraRig implements CameraRigApi {
  enabled = true;
  parallax = 0;
  readonly position = new THREE.Vector3(0, 0.35, 0.9);
  readonly target = new THREE.Vector3(0, 0, 0);
  fov = 45;

  /** Smoothed pointer in NDC, fed by the engine */
  private pointer = new THREE.Vector2();
  private pointerTarget = new THREE.Vector2();
  private flight: TweenHandle | null = null;
  private shakeAmp = 0;
  private shakeTime = 0;
  private shakeDuration = 0;

  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpUp = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpPos = new THREE.Vector3();

  constructor(
    private readonly camera: THREE.PerspectiveCamera,
    private readonly getViewport: () => Viewport,
  ) {}

  set(pose: CameraPose): void {
    this.flight?.cancel();
    this.flight = null;
    v(pose.position, this.position);
    v(pose.target, this.target);
    if (pose.fov != null) this.fov = pose.fov;
  }

  flyTo(pose: CameraPose, opts: { duration?: number; ease?: (t: number) => number } = {}): Promise<void> {
    this.flight?.cancel();
    const p0 = this.position.clone();
    const t0 = this.target.clone();
    const f0 = this.fov;
    const p1 = v(pose.position, new THREE.Vector3());
    const t1 = v(pose.target, new THREE.Vector3());
    const f1 = pose.fov ?? f0;
    const handle = tween({
      duration: opts.duration ?? 1.4,
      ease: opts.ease ?? Ease.inOutCubic,
      tag: this,
      onUpdate: (t) => {
        this.position.lerpVectors(p0, p1, t);
        this.target.lerpVectors(t0, t1, t);
        this.fov = f0 + (f1 - f0) * t;
      },
    });
    this.flight = handle;
    return Promise.resolve(handle).then(() => {
      if (this.flight === handle) this.flight = null;
    });
  }

  shake(amplitude = 0.004, duration = 0.5): void {
    this.shakeAmp = amplitude;
    this.shakeDuration = duration;
    this.shakeTime = 0;
  }

  fitDistance(radius: number, fov = this.fov): number {
    const vp = this.getViewport();
    const tanHalf = Math.tan((fov * Math.PI) / 360);
    // Half-extent visible per unit distance inside the free area, vertically and horizontally.
    const tanV = tanHalf * (vp.freeHeight / Math.max(1, vp.height));
    const tanH = tanHalf * (vp.width / Math.max(1, vp.height)) * (vp.freeWidth / Math.max(1, vp.width));
    return radius / Math.max(1e-4, Math.min(tanV, tanH));
  }

  setPointer(ndcX: number, ndcY: number): void {
    this.pointerTarget.set(ndcX, ndcY);
  }

  update(frame: FrameInfo): void {
    if (!this.enabled) return;
    const cam = this.camera;
    this.pointer.x = damp(this.pointer.x, this.pointerTarget.x, 3, frame.dt);
    this.pointer.y = damp(this.pointer.y, this.pointerTarget.y, 3, frame.dt);

    this.tmpPos.copy(this.position);
    this.tmpDir.subVectors(this.target, this.position);
    const dist = this.tmpDir.length() || 1;
    this.tmpDir.divideScalar(dist);
    this.tmpRight.crossVectors(this.tmpDir, cam.up).normalize();
    this.tmpUp.crossVectors(this.tmpRight, this.tmpDir).normalize();

    if (this.parallax > 0) {
      this.tmpPos.addScaledVector(this.tmpRight, this.pointer.x * this.parallax);
      this.tmpPos.addScaledVector(this.tmpUp, this.pointer.y * this.parallax * 0.6);
    }

    if (this.shakeAmp > 0) {
      this.shakeTime += frame.dt;
      const k = 1 - this.shakeTime / this.shakeDuration;
      if (k <= 0) this.shakeAmp = 0;
      else {
        const a = this.shakeAmp * k * k;
        const t = frame.time * 60;
        this.tmpPos.addScaledVector(this.tmpRight, Math.sin(t * 1.3) * a);
        this.tmpPos.addScaledVector(this.tmpUp, Math.cos(t * 1.7) * a);
      }
    }

    cam.position.copy(this.tmpPos);
    cam.lookAt(this.target);
    if (Math.abs(cam.fov - this.fov) > 1e-4) {
      cam.fov = this.fov;
      cam.updateProjectionMatrix();
    }
  }
}
