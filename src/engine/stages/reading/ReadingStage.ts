/** Reading stage. PLACEHOLDER — replaced by the real implementation. */
import * as THREE from 'three';
import type { EngineContext, FrameInfo, Stage } from '../../api';

export default class ReadingStage implements Stage {
  readonly id = 'reading' as const;
  readonly root = new THREE.Group();
  private readonly marker: THREE.Mesh;

  constructor(private readonly ctx: EngineContext) {
    this.marker = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.05, 1),
      new THREE.MeshStandardMaterial({ color: 0xd8b05a, metalness: 0.8, roughness: 0.3, wireframe: true }),
    );
    this.marker.position.y = 0.08;
    this.root.add(this.marker);
  }

  enter(): void {
    this.ctx.rig.enabled = true;
    this.ctx.rig.parallax = 0.02;
    void this.ctx.rig.flyTo({ position: { x: 0, y: 0.25, z: 0.6 }, target: { x: 0, y: 0.06, z: 0 }, fov: 45 }, { duration: 1 });
  }

  exit(): void {}

  update(f: FrameInfo): void {
    this.marker.rotation.y = f.time * 0.6;
  }
}
