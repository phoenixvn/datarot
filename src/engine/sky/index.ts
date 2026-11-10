/** Sky service. PLACEHOLDER (a few random points) — replaced by the real star catalogue implementation. */
import * as THREE from 'three';
import type { EngineContext, SkyApi } from '../api';

export function createSky(_ctx: EngineContext): SkyApi {
  const object = new THREE.Group();
  object.name = 'sky';
  const n = 1500;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(60);
    pos.set([v.x, v.y, v.z], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 1.5, sizeAttenuation: false, depthTest: false, depthWrite: false }));
  points.renderOrder = -10;
  points.frustumCulled = false;
  object.add(points);
  return {
    object,
    setMode() {},
    setObserver() {},
    setTime() {},
    setLayers() {},
    setIntensity() {},
    highlight() {},
    bring: () => Promise.resolve(),
    directionOf: () => null,
    pick: () => null,
    warp() {},
    update(f) {
      object.rotation.y = f.time * 0.004;
    },
    dispose() {
      geo.dispose();
    },
  };
}
