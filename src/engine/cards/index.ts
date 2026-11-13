/**
 * Card kit: shared rounded-slab geometry, the "living card" shader (gold foil glints, a parallax star
 * portal inside the dark background, view-dependent sheen) and a cache of painted face textures.
 * The shader is self-lit so cards look identical inside a WebXR session.
 */
import * as THREE from 'three';
import type { CardId } from '@/core/types';
import { CARD, type CardKit, type CardObject, type EngineContext, type FrameInfo } from '../api';
import { ensureFonts, paintCardBack, paintCardFace } from '../art';

const VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vViewT;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec3 V = normalize(cameraPosition - wp.xyz);
    mat3 m = mat3(modelMatrix);
    vec3 T = normalize(m * vec3(1.0, 0.0, 0.0));
    vec3 B = normalize(m * vec3(0.0, 1.0, 0.0));
    vec3 N = normalize(m * vec3(0.0, 0.0, 1.0));
    vViewT = vec3(dot(V, T), dot(V, B), dot(V, N));
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FRAG = /* glsl */ `
  uniform sampler2D map;
  uniform float uTime;
  uniform float uGlow;
  uniform float uDim;
  uniform float uSeed;
  varying vec2 vUv;
  varying vec3 vViewT;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  // One layer of tiny stars on a jittered grid.
  float starLayer(vec2 uv, float scale, float seed) {
    vec2 g = uv * scale;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float h = hash(id + seed);
    if (h < 0.72) return 0.0;
    vec2 o = (vec2(hash(id + seed + 3.1), hash(id + seed + 7.7)) - 0.5) * 0.7;
    float d = length(f - o);
    float tw = 0.6 + 0.4 * sin(uTime * (1.0 + h * 3.0) + h * 40.0);
    return smoothstep(0.09, 0.0, d) * tw * (0.4 + 0.6 * hash(id + seed + 11.3));
  }

  void main() {
    vec3 V = normalize(vViewT);
    vec3 art = texture2D(map, vUv).rgb;
    float lum = dot(art, vec3(0.2126, 0.7152, 0.0722));
    vec3 col = art;

    // Gold foil: warm pixels (r > g > b) with enough chroma catch a sweeping highlight.
    float gold = smoothstep(0.04, 0.22, art.r - art.b) * smoothstep(-0.02, 0.06, art.r - art.g) * smoothstep(0.03, 0.2, lum);
    float sweep = dot(vUv - 0.5, vec2(0.62, 0.78)) * 1.6 - (V.x * 1.5 + V.y * 1.1) + sin(uTime * 0.35 + uSeed) * 0.12;
    float band = exp(-sweep * sweep * 9.0);
    float grain = hash(floor(vUv * vec2(520.0, 890.0)) + uSeed);
    float spark = step(0.965, grain) * band;
    col += gold * art * (band * 1.15 + spark * 3.0 + 0.08);

    // Portal: the night background opens onto drifting stars with parallax.
    float dark = 1.0 - smoothstep(0.012, 0.07, lum);
    float lod = clamp(1.0 - fwidth(vUv.x) * 220.0, 0.0, 1.0);
    vec2 par = V.xy / max(V.z, 0.35);
    vec2 uvp = vec2(vUv.x * 0.583, vUv.y);
    float s = starLayer(uvp + par * 0.03, 26.0, uSeed) * 0.9
            + starLayer(uvp + par * 0.07, 44.0, uSeed + 19.0) * 0.6
            + starLayer(uvp + par * 0.13, 70.0, uSeed + 41.0) * 0.4;
    float neb = sin((uvp.x + par.x * 0.1) * 5.0 + uSeed) * sin((uvp.y + par.y * 0.1) * 4.0 - uSeed * 0.7);
    col += dark * lod * (vec3(0.75, 0.82, 1.0) * s * 1.3 + vec3(0.10, 0.07, 0.22) * (0.5 + 0.5 * neb) * 0.35);

    // Glossy sheen so the card reads as a physical object.
    float fres = pow(1.0 - clamp(V.z, 0.0, 1.0), 3.0);
    col += vec3(0.55, 0.62, 0.9) * fres * 0.22 + vec3(1.0, 0.95, 0.85) * band * 0.035;

    // Selection glow: golden rim plus a gentle lift.
    vec2 e = abs(vUv - 0.5);
    float rim = smoothstep(0.40, 0.5, max(e.x, e.y * 0.985));
    col += uGlow * vec3(1.0, 0.78, 0.36) * (rim * 1.6 + 0.10);

    col = mix(col, vec3(dot(col, vec3(0.33))) * 0.3, uDim * 0.8);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function buildGeometry(): THREE.BufferGeometry {
  const w = CARD.width / 2;
  const h = CARD.height / 2;
  const r = CARD.radius;
  const s = new THREE.Shape();
  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h);
  s.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false);
  s.lineTo(w, h - r);
  s.absarc(w - r, h - r, r, 0, Math.PI / 2, false);
  s.lineTo(-w + r, h);
  s.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-w, -h + r);
  s.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
  const geo = new THREE.ShapeGeometry(s, 6);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / CARD.width + 0.5, pos.getY(i) / CARD.height + 0.5);
  }
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

interface CachedFace {
  texture: THREE.CanvasTexture;
  refs: number;
  stamp: number;
}

class Card extends THREE.Group {
  cardId: CardId | null = null;
  faceKey: string | null = null;
  readonly front: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  readonly back: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;

  constructor(geo: THREE.BufferGeometry, frontMat: THREE.ShaderMaterial, backMat: THREE.ShaderMaterial) {
    super();
    this.front = new THREE.Mesh(geo, frontMat);
    this.front.position.z = CARD.thickness / 2;
    this.back = new THREE.Mesh(geo, backMat);
    this.back.position.z = -CARD.thickness / 2;
    this.back.rotation.y = Math.PI;
    this.add(this.front, this.back);
    this.userData.isCard = true;
  }

  get glow(): number {
    return this.front.material.uniforms.uGlow.value as number;
  }
  set glow(v: number) {
    this.front.material.uniforms.uGlow.value = v;
    this.back.material.uniforms.uGlow.value = v;
  }
  get dim(): number {
    return this.front.material.uniforms.uDim.value as number;
  }
  set dim(v: number) {
    this.front.material.uniforms.uDim.value = v;
    this.back.material.uniforms.uDim.value = v;
  }
}

export function createCardKit(ctx: EngineContext): CardKit {
  const geo = buildGeometry();
  const time = { value: 0 };
  const faces = new Map<string, CachedFace>();
  const live = new Set<Card>();
  const domCache = new Map<string, HTMLCanvasElement>();
  let stamp = 0;
  const maxAniso = Math.min(8, ctx.renderer.capabilities.getMaxAnisotropy());

  const faceWidth = (): number => ({ low: 420, medium: 560, high: 720 })[ctx.quality.value];

  const paintCanvas = (width: number, paint: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = Math.round((width * 12) / 7);
    paint(c.getContext('2d')!, c.width, c.height);
    return c;
  };

  const toTexture = (canvas: HTMLCanvasElement): THREE.CanvasTexture => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    return t;
  };

  // Neutral face shown until a card is identified (it is face-down anyway).
  const blank = toTexture(
    paintCanvas(32, (g, w, h) => {
      g.fillStyle = '#070a22';
      g.fillRect(0, 0, w, h);
    }),
  );
  const backTex = toTexture(paintCanvas(560, paintCardBack));

  const makeMaterial = (map: THREE.Texture): THREE.ShaderMaterial =>
    new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        map: { value: map },
        uTime: time,
        uGlow: { value: 0 },
        uDim: { value: 0 },
        uSeed: { value: Math.random() * 50 },
      },
    });

  const key = (id: CardId): string => `${id}|${ctx.locale.value}|${faceWidth()}`;

  const acquire = (id: CardId): CachedFace => {
    const k = key(id);
    let face = faces.get(k);
    if (!face) {
      const locale = ctx.locale.value;
      face = { texture: toTexture(paintCanvas(faceWidth(), (g, w, h) => paintCardFace(g, id, w, h, locale))), refs: 0, stamp: 0 };
      faces.set(k, face);
    }
    face.stamp = ++stamp;
    return face;
  };

  const evict = (): void => {
    if (faces.size <= 24) return;
    const idle = [...faces.entries()].filter(([, f]) => f.refs === 0).sort((a, b) => a[1].stamp - b[1].stamp);
    for (const [k, f] of idle) {
      if (faces.size <= 24) break;
      f.texture.dispose();
      faces.delete(k);
    }
  };

  const drop = (card: Card): void => {
    if (card.faceKey) {
      const f = faces.get(card.faceKey);
      if (f) f.refs = Math.max(0, f.refs - 1);
      card.faceKey = null;
    }
  };

  const apply = (card: Card, id: CardId): void => {
    drop(card);
    const face = acquire(id);
    face.refs++;
    card.faceKey = key(id);
    card.cardId = id;
    card.front.material.uniforms.map.value = face.texture;
    evict();
  };

  // Faces carry localised titles and are sized by quality: repaint the ones in use when either changes.
  const repaint = (): void => {
    for (const card of live) if (card.cardId) apply(card, card.cardId);
    domCache.clear();
  };
  let first = true;
  const offLocale = ctx.locale.subscribe(() => {
    if (!first) repaint();
  });
  const offQuality = ctx.quality.subscribe(() => {
    if (!first) repaint();
  });
  first = false;

  return {
    create(): CardObject {
      const card = new Card(geo, makeMaterial(blank), makeMaterial(backTex));
      live.add(card);
      return card as unknown as CardObject;
    },
    async setFace(card, cardId) {
      await ensureFonts();
      apply(card as unknown as Card, cardId);
    },
    async preload(ids) {
      await ensureFonts();
      for (const id of ids) acquire(id);
      evict();
    },
    async faceCanvas(cardId, width) {
      await ensureFonts();
      const k = `${cardId}|${ctx.locale.value}|${width}`;
      let c = domCache.get(k);
      if (!c) {
        const locale = ctx.locale.value;
        c = paintCanvas(width, (g, w, h) => paintCardFace(g, cardId, w, h, locale));
        if (domCache.size > 200) domCache.clear();
        domCache.set(k, c);
      }
      return c;
    },
    async backCanvas(width) {
      const k = `back|${width}`;
      let c = domCache.get(k);
      if (!c) domCache.set(k, (c = paintCanvas(width, paintCardBack)));
      return c;
    },
    release(card) {
      const c = card as unknown as Card;
      drop(c);
      c.cardId = null;
      c.front.material.uniforms.map.value = blank;
      c.glow = 0;
      c.dim = 0;
    },
    update(frame: FrameInfo) {
      time.value = frame.time;
    },
    dispose() {
      offLocale();
      offQuality();
      for (const card of live) {
        card.front.material.dispose();
        card.back.material.dispose();
      }
      live.clear();
      for (const f of faces.values()) f.texture.dispose();
      faces.clear();
      blank.dispose();
      backTex.dispose();
      geo.dispose();
    },
  };
}
