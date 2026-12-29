/**
 * WebXR AR: place a stage's content on a real surface (hit-test + reticle), then forward taps to the stage.
 * The camera-and-gyroscope "magic window" for the star map lives in the sky stage itself.
 */
import { signal } from '@preact/signals';
import * as THREE from 'three';
import type { EngineContext, PointerInfo, XrApi, XrMode, XrSupport } from '../api';

export function createXr(ctx: EngineContext): XrApi {
  const support = signal<XrSupport>({ immersiveAr: false, camera: Boolean(navigator.mediaDevices?.getUserMedia), orientation: 'DeviceOrientationEvent' in window });
  const mode = signal<XrMode>('none');
  const placed = signal(false);
  const xr = (navigator as Navigator & { xr?: XRSystem }).xr;
  void xr?.isSessionSupported('immersive-ar').then(
    (ok) => (support.value = { ...support.value, immersiveAr: ok }),
    () => {},
  );

  const reticle = new THREE.Mesh(
    new THREE.RingGeometry(0.07, 0.08, 48).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0xf7e3a8, transparent: true, opacity: 0.9 }),
  );
  reticle.matrixAutoUpdate = false;
  reticle.visible = false;
  ctx.scene.add(reticle);

  let session: XRSession | null = null;
  let hitSource: XRHitTestSource | null = null;
  let content: THREE.Object3D | null = null;
  let saved: { p: THREE.Vector3; q: THREE.Quaternion; s: THREE.Vector3; visible: boolean } | null = null;
  let scale = 1;

  const onSelect = (ev: XRInputSourceEvent): void => {
    if (!content) return;
    if (!placed.value) {
      if (!reticle.visible) return;
      const pos = new THREE.Vector3().setFromMatrixPosition(reticle.matrix);
      const cam = new THREE.Vector3().setFromMatrixPosition(ctx.camera.matrixWorld);
      content.position.copy(pos);
      // Face the viewer: the reader sits toward the content's +Z.
      content.rotation.set(0, Math.atan2(cam.x - pos.x, cam.z - pos.z), 0);
      content.scale.setScalar(scale);
      content.visible = true;
      reticle.visible = false;
      placed.value = true;
      ctx.audio.play('success');
      ctx.haptic(20);
      return;
    }
    const ref = ctx.renderer.xr.getReferenceSpace();
    const pose = ref && ev.frame.getPose(ev.inputSource.targetRaySpace, ref);
    if (!pose) return;
    const m = new THREE.Matrix4().fromArray(pose.transform.matrix);
    const ray = new THREE.Ray(new THREE.Vector3().setFromMatrixPosition(m), new THREE.Vector3(0, 0, -1).transformDirection(m));
    const base: Omit<PointerInfo, 'type'> = { ray, x: 0, y: 0, dx: 0, dy: 0, ndcX: 0, ndcY: 0, pointerType: 'xr', pointerId: 0, pressed: false, activePointers: 1 };
    ctx.dispatchPointer({ ...base, type: 'move' });
    ctx.dispatchPointer({ ...base, type: 'tap' });
  };

  const cleanup = (): void => {
    hitSource?.cancel();
    hitSource = null;
    reticle.visible = false;
    if (content && saved) {
      content.position.copy(saved.p);
      content.quaternion.copy(saved.q);
      content.scale.copy(saved.s);
      content.visible = saved.visible;
    }
    content = null;
    saved = null;
    session = null;
    placed.value = false;
    mode.value = 'none';
    ctx.setBackground(null);
    ctx.sky.object.visible = true;
    ctx.events.emit('xr', { mode: 'none' });
  };

  return {
    support,
    mode,
    placed,
    async startAR(opts) {
      if (!xr || session) throw new Error('unsupported');
      const s = await xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay'],
        domOverlay: opts.domOverlay ? { root: opts.domOverlay } : undefined,
      });
      session = s;
      content = opts.content;
      saved = { p: content.position.clone(), q: content.quaternion.clone(), s: content.scale.clone(), visible: content.visible };
      scale = Math.min(1, 0.6 / opts.footprint);
      content.visible = false;
      ctx.setBackground('transparent');
      ctx.sky.object.visible = false;
      ctx.renderer.xr.setReferenceSpaceType('local');
      await ctx.renderer.xr.setSession(s);
      const viewer = await s.requestReferenceSpace('viewer');
      hitSource = (await s.requestHitTestSource?.({ space: viewer })) ?? null;
      s.addEventListener('select', onSelect as EventListener);
      s.addEventListener('end', cleanup);
      mode.value = 'webxr';
      ctx.events.emit('xr', { mode: 'webxr' });
    },
    startMagicWindow: () => Promise.reject(new Error('Use the sky stage AR mode')),
    setHeadingOffset() {},
    replace() {
      if (!content) return;
      placed.value = false;
      content.visible = false;
    },
    async stop() {
      await session?.end();
    },
    update() {
      if (!session || placed.value || !hitSource) return;
      const frame = ctx.renderer.xr.getFrame();
      const ref = ctx.renderer.xr.getReferenceSpace();
      const hit = ref && frame?.getHitTestResults(hitSource)[0]?.getPose(ref);
      reticle.visible = Boolean(hit);
      if (hit) reticle.matrix.fromArray(hit.transform.matrix);
    },
    dispose() {
      void session?.end();
      ctx.scene.remove(reticle);
      reticle.geometry.dispose();
      reticle.material.dispose();
    },
  };
}
