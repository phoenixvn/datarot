/** Card kit. PLACEHOLDER (flat planes, basic materials) — replaced by the real card renderer. */
import * as THREE from 'three';
import type { CardId } from '@/core/types';
import { CARD, type CardKit, type CardObject, type EngineContext } from '../api';
import { ensureFonts, paintCardBack, paintCardFace } from '../art';

export function createCardKit(ctx: EngineContext): CardKit {
  const geo = new THREE.PlaneGeometry(CARD.width, CARD.height);
  const canvasFor = (w: number, paint: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = Math.round(w / CARD.aspect);
    paint(c.getContext('2d')!, c.width, c.height);
    return c;
  };
  const tex = (c: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  let backMat: THREE.MeshBasicMaterial | null = null;
  const getBack = () => (backMat ??= new THREE.MeshBasicMaterial({ map: tex(canvasFor(280, paintCardBack)), side: THREE.BackSide }));

  return {
    create() {
      const group = new THREE.Group() as CardObject;
      const back = new THREE.Mesh(geo, getBack());
      const face = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x111533 }));
      face.name = 'face';
      group.add(back, face);
      Object.assign(group, { cardId: null, glow: 0, dim: 0 });
      return group;
    },
    async setFace(card, cardId: CardId) {
      await ensureFonts();
      const face = card.getObjectByName('face') as THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
      face.material.map?.dispose();
      face.material.color.set(0xffffff);
      face.material.map = tex(canvasFor(420, (g, w, h) => paintCardFace(g, cardId, w, h, ctx.locale.value)));
      face.material.needsUpdate = true;
      (card as { cardId: CardId | null }).cardId = cardId;
    },
    async preload() {},
    async faceCanvas(cardId, width) {
      await ensureFonts();
      return canvasFor(width, (g, w, h) => paintCardFace(g, cardId, w, h, ctx.locale.value));
    },
    async backCanvas(width) {
      return canvasFor(width, paintCardBack);
    },
    release() {},
    update() {},
    dispose() {
      geo.dispose();
    },
  };
}
