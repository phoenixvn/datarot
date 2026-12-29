/**
 * Stardust: a pool of additive WebGL points simulated on the CPU. Bursts spray from a point and fade;
 * ambient dust drifts around a centre. (Shapes are approximated by a burst at their centre.)
 */
import * as THREE from 'three';
import type { EngineContext, FrameInfo, ParticleApi } from '../../api';

export function createParticles(ctx: EngineContext): ParticleApi {
  const COUNT = { low: 1500, medium: 4000, high: 9000 }[ctx.quality.value];
  const pos = new Float32Array(COUNT * 3);
  const vel = new Float32Array(COUNT * 3);
  const col = new Float32Array(COUNT * 3);
  const life = new Float32Array(COUNT); // remaining seconds; ≤ 0 = ambient/hidden
  const span = new Float32Array(COUNT).fill(1);
  const alpha = new Float32Array(COUNT);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uScale: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute vec3 aColor; attribute float aAlpha; uniform float uScale; varying vec3 vColor; varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uScale * 0.012 / max(0.05, -mv.z), 1.0, 28.0);
        vColor = aColor; vAlpha = aAlpha;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(vColor * a * a * vAlpha * 1.6, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 10;
  ctx.scene.add(points);

  const ambient = { density: 0, target: 0, center: new THREE.Vector3(), radius: 0.5, color: new THREE.Color('#f7e3a8') };
  const seed = (i: number): void => {
    const r = ambient.radius * Math.cbrt(Math.random());
    const v = new THREE.Vector3().randomDirection().multiplyScalar(r).add(ambient.center);
    v.toArray(pos, i * 3);
    vel[i * 3] = (Math.random() - 0.5) * 0.01;
    vel[i * 3 + 1] = Math.random() * 0.012;
    vel[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
    ambient.color.toArray(col, i * 3);
    life[i] = 0;
  };
  for (let i = 0; i < COUNT; i++) seed(i);
  let cursor = 0;
  const tmp = new THREE.Color();

  const burst: ParticleApi['burst'] = ({ origin, color = '#f7e3a8', amount = 0.15, speed = 0.3, life: seconds = 1.6 }) => {
    const n = Math.floor(COUNT * Math.min(1, amount));
    tmp.set(color);
    const k = ctx.reducedMotion.value ? 0.4 : 1;
    for (let j = 0; j < n; j++) {
      const i = cursor;
      cursor = (cursor + 1) % COUNT;
      pos[i * 3] = origin.x;
      pos[i * 3 + 1] = origin.y;
      pos[i * 3 + 2] = origin.z;
      const d = new THREE.Vector3().randomDirection().multiplyScalar(speed * k * (0.25 + Math.random()));
      vel[i * 3] = d.x;
      vel[i * 3 + 1] = d.y + speed * 0.3;
      vel[i * 3 + 2] = d.z;
      const w = 0.6 + Math.random() * 0.6;
      col[i * 3] = Math.min(1.5, tmp.r * w + 0.25 * Math.random());
      col[i * 3 + 1] = tmp.g * w + 0.2 * Math.random();
      col[i * 3 + 2] = tmp.b * w + 0.15 * Math.random();
      life[i] = span[i] = seconds * (0.5 + Math.random() * 0.7);
    }
    geo.attributes.aColor.needsUpdate = true;
  };

  return {
    backend: 'webgl',
    count: COUNT,
    setAmbient({ density, center, radius, color }) {
      ambient.target = density;
      if (center) ambient.center.set(center.x, center.y, center.z);
      if (radius) ambient.radius = radius;
      if (color) ambient.color.set(color);
    },
    burst,
    form(_shape, opts) {
      burst({ origin: opts.center, color: opts.color, amount: 0.25, speed: opts.size * 0.8, life: 2 });
      return Promise.resolve();
    },
    release() {},
    update(f: FrameInfo) {
      ambient.density += (ambient.target - ambient.density) * Math.min(1, f.dt * 2);
      mat.uniforms.uScale.value = ctx.viewport.height * ctx.viewport.dpr;
      const drag = Math.exp(-1.8 * f.dt);
      const ambientCount = COUNT * 0.35;
      for (let i = 0; i < COUNT; i++) {
        const j = i * 3;
        if (life[i] > 0) {
          life[i] -= f.dt;
          vel[j] *= drag;
          vel[j + 1] = vel[j + 1] * drag - 0.05 * f.dt;
          vel[j + 2] *= drag;
          alpha[i] = Math.max(0, life[i] / span[i]);
          if (life[i] <= 0) seed(i);
        } else {
          // Ambient dust: a sparse, slowly rising shimmer.
          alpha[i] = i < ambientCount ? ambient.density * (0.25 + 0.25 * Math.sin(f.time * 1.3 + i)) : 0;
          if (pos[j + 1] - ambient.center.y > ambient.radius) seed(i);
        }
        pos[j] += vel[j] * f.dt;
        pos[j + 1] += vel[j + 1] * f.dt;
        pos[j + 2] += vel[j + 2] * f.dt;
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aAlpha.needsUpdate = true;
    },
    resize() {},
    dispose() {
      ctx.scene.remove(points);
      geo.dispose();
      mat.dispose();
    },
  };
}
