/** Zodiac stage: the real constellation of the chosen sign glows in the sky beside a correctly lit Moon. */
import * as THREE from 'three';
import type { SignId } from '@/core/types';
import type { EngineContext, FrameInfo, Stage } from '../../api';

export default class ZodiacStage implements Stage {
  readonly id = 'zodiac' as const;
  readonly root = new THREE.Group();
  private moon!: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  private sign: SignId | null = null;

  constructor(private readonly ctx: EngineContext) {}

  init(): void {
    this.moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 48, 32),
      new THREE.ShaderMaterial({
        uniforms: { uSun: { value: new THREE.Vector3(1, 0, 0) } },
        vertexShader: /* glsl */ `varying vec3 vN; varying vec3 vP; void main() { vN = normalize(mat3(modelMatrix) * normal); vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uSun; varying vec3 vN; varying vec3 vP;
          float h(vec3 p) { return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5); }
          float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
          void main() {
            float lit = smoothstep(-0.05, 0.25, dot(normalize(vN), uSun));
            float maria = n(vP * 60.0) * 0.5 + n(vP * 140.0) * 0.25;
            vec3 col = vec3(0.92, 0.9, 0.82) * (0.55 + 0.6 * maria);
            gl_FragColor = vec4(col * (0.02 + lit * 1.05), 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      }),
    );
    this.moon.position.set(0, 0.07, 0);
    this.root.add(this.moon);
  }

  /** phaseAngle: 0 = new, 180 = full (degrees). */
  setMoonPhase(phaseAngle: number): void {
    const a = (phaseAngle * Math.PI) / 180;
    // Seen from the camera on +Z: the Sun sits behind the Moon at new, behind the viewer at full.
    (this.moon.material.uniforms.uSun.value as THREE.Vector3).set(Math.sin(a), 0.12, -Math.cos(a)).normalize();
  }

  async setSign(sign: SignId | null): Promise<void> {
    this.sign = sign;
    this.ctx.sky.highlight(sign ? { kind: 'sign', id: sign } : null);
    if (sign) await this.ctx.sky.bring({ kind: 'sign', id: sign }, { duration: 1.8, direction: this.signDirection() });
  }

  private signDirection(): THREE.Vector3 {
    return new THREE.Vector3(this.ctx.viewport.portrait ? 0 : -0.1, 0.34, -1).normalize();
  }

  enter(): void {
    const { ctx } = this;
    ctx.sky.setMode('ambient');
    ctx.sky.setLayers({ lines: 'zodiac', labels: false, horizon: false, ecliptic: true, backdrop: true });
    ctx.sky.setIntensity(1, 1);
    ctx.sky.setTime(new Date());
    ctx.audio.setAmbience('cosmos');
    ctx.rig.enabled = true;
    ctx.rig.parallax = 0.02;
    void ctx.rig.flyTo({ position: { x: 0, y: 0.1, z: 0.62 }, target: { x: 0, y: 0.11, z: 0 }, fov: 52 }, { duration: 1.4 });
    if (this.sign) void this.setSign(this.sign);
  }

  exit(): void {
    this.ctx.sky.highlight(null);
    this.ctx.sky.setLayers({ ecliptic: false });
  }

  update(f: FrameInfo): void {
    this.moon.rotation.y = f.time * 0.03;
  }

  dispose(): void {
    this.moon.geometry.dispose();
    this.moon.material.dispose();
  }
}
