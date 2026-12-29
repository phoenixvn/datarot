/**
 * The real night sky: ~5000 catalogue stars, constellation figures, a procedural Milky Way on the true
 * galactic plane, and the Sun, Moon and planets from astronomy-engine.
 *
 * Frames: the "dome" group holds everything fixed to the celestial sphere in SKY-LOCAL coordinates
 * (X = cos δ cos α, Y = sin δ, Z = −cos δ sin α, J2000). Its quaternion is either a slow ambient drift or the
 * exact orientation for an observer on Earth (world horizon frame: +Y zenith, −Z north, +X east).
 */
import * as THREE from 'three';
import * as Astronomy from 'astronomy-engine';
import { Ease, tween, type TweenHandle } from '@/core/tween';
import type { PlanetId } from '@/core/types';
import { PLANET_IDS, POINT_COLOR, POINT_NAME, getSign } from '@/data/astro/meta';
import type { EngineContext, FrameInfo, SkyApi, SkyLayers, SkyPick, SkyTarget } from '../api';

interface Catalog {
  stars: { ra: number[]; dec: number[]; mag: number[]; bv: number[] };
  named: Array<{ i: number; name: string; vi: string; con: string }>;
  constellations: Array<{ abbr: string; la: string; vi: string; ra: number; dec: number; zodiac: boolean; lines: number[] }>;
}

const DEG = Math.PI / 180;
const R = 80;

export function raDecToVec3(raDeg: number, decDeg: number, out = new THREE.Vector3()): THREE.Vector3 {
  const a = raDeg * DEG;
  const d = decDeg * DEG;
  return out.set(Math.cos(d) * Math.cos(a), Math.sin(d), -Math.cos(d) * Math.sin(a));
}

/** Rotation taking SKY-LOCAL vectors into the world horizon frame for an observer and instant. */
export function horizonQuaternion(date: Date, lat: number, lon: number, out = new THREE.Quaternion()): THREE.Quaternion {
  const time = Astronomy.MakeTime(date);
  const rot = Astronomy.Rotation_EQJ_HOR(time, new Astronomy.Observer(lat, lon, 0));
  // Images of the local basis: local (X, Y, Z) ↔ EQJ (x, z, −y); HOR (north, west, zenith) → world (−west, zenith, −north).
  const img = (ex: number, ey: number, ez: number): THREE.Vector3 => {
    const h = Astronomy.RotateVector(rot, new Astronomy.Vector(ex, ey, ez, time));
    return new THREE.Vector3(-h.y, h.z, -h.x);
  };
  const m = new THREE.Matrix4().makeBasis(img(1, 0, 0), img(0, 0, 1), img(0, -1, 0));
  return out.setFromRotationMatrix(m);
}

const BODY: Record<PlanetId, Astronomy.Body> = {
  sun: Astronomy.Body.Sun, moon: Astronomy.Body.Moon, mercury: Astronomy.Body.Mercury, venus: Astronomy.Body.Venus,
  mars: Astronomy.Body.Mars, jupiter: Astronomy.Body.Jupiter, saturn: Astronomy.Body.Saturn, uranus: Astronomy.Body.Uranus,
  neptune: Astronomy.Body.Neptune, pluto: Astronomy.Body.Pluto,
};
const BODY_SIZE: Record<PlanetId, number> = {
  sun: 30, moon: 24, mercury: 7, venus: 13, mars: 10, jupiter: 13, saturn: 10, uranus: 6, neptune: 5, pluto: 4,
};
const GEOCENTRE = new Astronomy.Observer(0, 0, 0);

function bodyDir(id: PlanetId, date: Date, out: THREE.Vector3): THREE.Vector3 {
  const eq = Astronomy.Equator(BODY[id], date, GEOCENTRE, false, true);
  return raDecToVec3(eq.ra * 15, eq.dec, out);
}

const NOISE = /* glsl */ `
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float vnoise(vec3 p) {
    vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
`;

export function createSky(ctx: EngineContext): SkyApi {
  const object = new THREE.Group();
  object.name = 'sky';
  const dome = new THREE.Group();
  object.add(dome);

  const uIntensity = { value: 0.7 };
  const uTime = { value: 0 };
  const uWarp = { value: 0 };
  const layers: SkyLayers = { lines: 'zodiac', labels: false, planets: true, milkyWay: true, ecliptic: false, horizon: false, backdrop: true };
  let mode: 'ambient' | 'observer' = 'ambient';
  let lat = 21.0285;
  let lon = 105.8542;
  let time = new Date();
  let planetsStamp = 0;
  let catalog: Catalog | null = null;
  let flight: TweenHandle | null = null;
  const driftAxis = new THREE.Vector3(0.25, 1, 0.1).normalize();
  const disposables: Array<{ dispose(): void }> = [];

  // ── backdrop: deep space + Milky Way on the galactic plane ──
  const galPole = raDecToVec3(192.85948, 27.12825);
  const galCentre = raDecToVec3(266.4051, -28.93617);
  const backdropMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthTest: false,
    depthWrite: false,
    uniforms: { uIntensity, uPole: { value: galPole }, uCentre: { value: galCentre }, uMilky: { value: 1 } },
    vertexShader: /* glsl */ `varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uIntensity; uniform float uMilky; uniform vec3 uPole; uniform vec3 uCentre; varying vec3 vDir;
      ${NOISE}
      void main() {
        vec3 d = normalize(vDir);
        float b = dot(d, uPole);
        float toward = 0.5 + 0.5 * dot(d, uCentre);
        float band = exp(-b * b * mix(26.0, 9.0, toward));
        float clouds = fbm(d * 5.0 + 3.0);
        float dust = smoothstep(0.42, 0.7, fbm(d * 9.0 - 7.0)) * exp(-b * b * 60.0);
        float mw = band * (0.35 + 0.9 * toward) * (0.45 + 0.9 * clouds) * (1.0 - 0.75 * dust);
        vec3 col = vec3(0.006, 0.008, 0.024) + vec3(0.012, 0.006, 0.03) * fbm(d * 2.2);
        col += uMilky * mw * mix(vec3(0.05, 0.06, 0.11), vec3(0.13, 0.10, 0.09), toward * toward) * 0.9;
        col += vec3(0.03, 0.012, 0.05) * smoothstep(0.55, 0.9, fbm(d * 3.1 + 11.0)) * 0.6;
        gl_FragColor = vec4(col * (0.35 + 0.65 * uIntensity), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const backdrop = new THREE.Mesh(new THREE.SphereGeometry(R + 10, 48, 32), backdropMat);
  backdrop.renderOrder = -30;
  backdrop.frustumCulled = false;
  dome.add(backdrop);
  disposables.push(backdrop.geometry, backdropMat);

  // ── stars ──
  const starMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uIntensity, uTime, uWarp, uScale: { value: 1 }, uHi: { value: -1 }, uHiAmt: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute float aMag; attribute vec3 aColor; attribute float aCon;
      uniform float uScale, uTime, uWarp, uHi, uHiAmt;
      varying vec3 vColor; varying float vBright;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_Position.xy *= 1.0 + uWarp * 0.6 * length(gl_Position.xy / max(gl_Position.w, 0.001));
        float b = pow(2.512, -aMag) * 2.2;               // relative flux
        float tw = 0.85 + 0.15 * sin(uTime * (1.5 + fract(aMag * 13.7) * 3.0) + aMag * 50.0);
        float hi = step(abs(aCon - uHi), 0.5) * uHiAmt;
        gl_PointSize = clamp((2.4 + 6.5 * pow(b, 0.36)) * uScale * (1.0 + hi * 0.5), 1.0, 40.0);
        vBright = clamp(0.5 + pow(b, 0.45) * 1.6, 0.0, 3.0) * tw * (1.0 + hi * 1.2);
        vColor = aColor;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uIntensity; varying vec3 vColor; varying float vBright;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        float core = smoothstep(0.5, 0.0, d);
        float spike = max(0.0, 1.0 - abs(p.x) * 26.0) * max(0.0, 1.0 - abs(p.y) * 2.2) + max(0.0, 1.0 - abs(p.y) * 26.0) * max(0.0, 1.0 - abs(p.x) * 2.2);
        float a = core * core * 1.4 + spike * 0.35 * step(1.3, vBright);
        gl_FragColor = vec4(vColor * vBright * a * (0.3 + 0.7 * uIntensity), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  disposables.push(starMat);
  let stars: THREE.Points | null = null;

  // ── constellation figures ──
  const lineMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uIntensity, uMode: { value: 1 }, uHi: { value: -1 }, uHiAmt: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute float aCon; attribute float aZodiac; uniform float uMode, uHi, uHiAmt; varying float vA; varying float vHi;
      void main() {
        vHi = step(abs(aCon - uHi), 0.5) * uHiAmt;
        float on = uMode > 1.5 ? 1.0 : (uMode > 0.5 ? aZodiac : 0.0);
        vA = max(on * (1.0 - 0.5 * uHiAmt), vHi);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uIntensity; varying float vA; varying float vHi;
      void main() {
        vec3 col = mix(vec3(0.35, 0.5, 0.95) * 0.22, vec3(1.0, 0.78, 0.36) * 1.25, vHi);
        gl_FragColor = vec4(col * vA * (0.3 + 0.7 * uIntensity), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  disposables.push(lineMat);

  // ── Sun, Moon, planets ──
  const planetGeo = new THREE.BufferGeometry();
  const planetPos = new Float32Array(PLANET_IDS.length * 3);
  const planetCol = new Float32Array(PLANET_IDS.length * 3);
  const planetSize = new Float32Array(PLANET_IDS.length);
  PLANET_IDS.forEach((id, i) => {
    new THREE.Color(POINT_COLOR[id]).toArray(planetCol, i * 3);
    planetSize[i] = BODY_SIZE[id];
  });
  planetGeo.setAttribute('position', new THREE.BufferAttribute(planetPos, 3));
  planetGeo.setAttribute('aColor', new THREE.BufferAttribute(planetCol, 3));
  planetGeo.setAttribute('aSize', new THREE.BufferAttribute(planetSize, 1));
  const planetMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uIntensity, uScale: { value: 1 }, uTime, uHi: { value: -1 } },
    vertexShader: /* glsl */ `
      attribute vec3 aColor; attribute float aSize; uniform float uScale, uHi, uTime; varying vec3 vColor; varying float vHi;
      void main() {
        vHi = step(abs(float(gl_VertexID) - uHi), 0.5);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uScale * 2.2 * (1.0 + vHi * (0.5 + 0.25 * sin(uTime * 4.0)));
        vColor = aColor;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uIntensity; varying vec3 vColor; varying float vHi;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float disc = smoothstep(0.2, 0.14, d);
        float halo = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(vColor * (disc * 1.5 + halo * halo * (0.55 + vHi)) * (0.4 + 0.6 * uIntensity), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const planets = new THREE.Points(planetGeo, planetMat);
  planets.frustumCulled = false;
  planets.renderOrder = -26;
  dome.add(planets);
  disposables.push(planetGeo, planetMat);

  // ── ecliptic ──
  const eclPts: THREE.Vector3[] = [];
  const obl = 23.4392911 * DEG;
  for (let i = 0; i <= 360; i += 2) {
    const l = i * DEG;
    // ecliptic (lon, 0) → equatorial unit vector → sky-local
    eclPts.push(new THREE.Vector3(Math.cos(l), Math.sin(l) * Math.sin(obl), -Math.sin(l) * Math.cos(obl)).multiplyScalar(R));
  }
  const ecliptic = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(eclPts),
    new THREE.LineBasicMaterial({ color: 0xd8b05a, transparent: true, opacity: 0.35, depthTest: false, depthWrite: false }),
  );
  ecliptic.renderOrder = -28;
  ecliptic.visible = false;
  dome.add(ecliptic);
  disposables.push(ecliptic.geometry, ecliptic.material as THREE.Material);

  // ── horizon (world frame) ──
  const groundMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: { uAmt: { value: 0 } },
    vertexShader: /* glsl */ `varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uAmt; varying vec3 vDir;
      void main() {
        float y = normalize(vDir).y;
        float ground = smoothstep(0.012, -0.05, y);
        float glow = exp(-abs(y) * 55.0);
        vec3 col = mix(vec3(0.004, 0.006, 0.014), vec3(0.16, 0.2, 0.36), glow * 0.7);
        gl_FragColor = vec4(col, max(ground * 0.96, glow * 0.5) * uAmt);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const ground = new THREE.Mesh(new THREE.SphereGeometry(R - 6, 48, 24), groundMat);
  ground.renderOrder = -20;
  ground.frustumCulled = false;
  ground.visible = false;
  object.add(ground);
  disposables.push(ground.geometry, groundMat);

  // ── DOM labels ──
  interface Label { el: HTMLDivElement; dir: THREE.Vector3; world: boolean; kind: 'con' | 'planet' | 'star' | 'cardinal'; text: () => string }
  const labelRoot = document.createElement('div');
  labelRoot.style.cssText = 'position:absolute;inset:0;pointer-events:none;font-family:var(--font-display,serif);';
  ctx.overlay.appendChild(labelRoot);
  const labels: Label[] = [];
  const addLabel = (kind: Label['kind'], dir: THREE.Vector3, text: () => string, world = false, style = ''): Label => {
    const el = document.createElement('div');
    el.style.cssText = `position:absolute;left:0;top:0;white-space:nowrap;transform:translate(-9999px,0);color:rgba(236,230,214,.62);font-size:13px;letter-spacing:.04em;text-shadow:0 0 6px #000;will-change:transform;${style}`;
    labelRoot.appendChild(el);
    const label = { el, dir, world, kind, text };
    labels.push(label);
    return label;
  };
  const isVi = (): boolean => ctx.locale.value === 'vi';
  const cardinals: Array<[string, string, number]> = [['B', 'N', 0], ['Đ', 'E', 90], ['N', 'S', 180], ['T', 'W', 270]];
  for (const [vi, en, az] of cardinals) {
    const a = az * DEG;
    addLabel('cardinal', new THREE.Vector3(Math.sin(a), 0.012, -Math.cos(a)), () => (isVi() ? vi : en), true,
      'color:rgba(247,227,168,.9);font-family:var(--font-caps,serif);font-size:15px;');
  }
  PLANET_IDS.forEach((id) => {
    addLabel('planet', new THREE.Vector3(), () => POINT_NAME[id][ctx.locale.value], false, `color:${POINT_COLOR[id]};font-size:12px;`);
  });
  const refreshLabelText = (): void => {
    for (const l of labels) l.el.textContent = l.text();
  };

  // ── catalogue ──
  let conIndex = new Map<string, number>();
  void import('@/data/sky/catalog.json').then((mod) => {
    const cat = (mod.default ?? mod) as unknown as Catalog;
    catalog = cat;
    const n = cat.stars.ra.length;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const mag = new Float32Array(n);
    const con = new Float32Array(n).fill(-1);
    const v = new THREE.Vector3();
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      raDecToVec3(cat.stars.ra[i], cat.stars.dec[i], v).multiplyScalar(R).toArray(pos, i * 3);
      // B−V → rough blackbody tint
      const t = THREE.MathUtils.clamp((cat.stars.bv[i] + 0.3) / 2.0, 0, 1);
      c.setRGB(0.72 + 0.28 * t, 0.8 + 0.1 * (1 - Math.abs(t - 0.4)), 1.0 - 0.55 * t).toArray(col, i * 3);
      mag[i] = cat.stars.mag[i];
    }
    conIndex = new Map(cat.constellations.map((k, i) => [k.abbr, i]));
    for (const s of cat.named) con[s.i] = conIndex.get(s.con) ?? -1;

    // Stars on a figure belong to that constellation (so they brighten with it).
    const linePos: number[] = [];
    const lineCon: number[] = [];
    const lineZod: number[] = [];
    const starKey = new Map<string, number>();
    for (let i = 0; i < Math.min(n, 1800); i++) starKey.set(`${Math.round(cat.stars.ra[i] * 5)}|${Math.round(cat.stars.dec[i] * 5)}`, i);
    cat.constellations.forEach((k, ci) => {
      for (let j = 0; j < k.lines.length; j += 2) {
        raDecToVec3(k.lines[j], k.lines[j + 1], v).multiplyScalar(R - 1);
        linePos.push(v.x, v.y, v.z);
        lineCon.push(ci);
        lineZod.push(k.zodiac ? 1 : 0);
        const si = starKey.get(`${Math.round(k.lines[j] * 5)}|${Math.round(k.lines[j + 1] * 5)}`);
        if (si !== undefined) con[si] = ci;
      }
      addLabel('con', raDecToVec3(k.ra, k.dec), () => (isVi() ? k.vi : k.la), false, k.zodiac ? 'color:rgba(247,227,168,.8);' : '');
    });
    for (const s of cat.named.slice(0, 16)) {
      addLabel('star', raDecToVec3(cat.stars.ra[s.i], cat.stars.dec[s.i]), () => (isVi() ? s.vi : s.name), false, 'font-size:11px;color:rgba(200,214,255,.6);margin-top:8px;');
    }
    refreshLabelText();

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aMag', new THREE.BufferAttribute(mag, 1));
    geo.setAttribute('aCon', new THREE.BufferAttribute(con, 1));
    stars = new THREE.Points(geo, starMat);
    stars.frustumCulled = false;
    stars.renderOrder = -27;
    dome.add(stars);
    disposables.push(geo);
    applyQuality();

    const lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
    lgeo.setAttribute('aCon', new THREE.Float32BufferAttribute(lineCon, 1));
    lgeo.setAttribute('aZodiac', new THREE.Float32BufferAttribute(lineZod, 1));
    const lines = new THREE.LineSegments(lgeo, lineMat);
    lines.frustumCulled = false;
    lines.renderOrder = -28;
    dome.add(lines);
    disposables.push(lgeo);
    if (pendingHighlight) api.highlight(pendingHighlight);
  });

  const applyQuality = (): void => {
    if (!stars || !catalog) return;
    const limit = { low: 4.9, medium: 5.5, high: 6.1 }[ctx.quality.value];
    let count = catalog.stars.mag.findIndex((m) => m > limit);
    if (count < 0) count = catalog.stars.mag.length;
    stars.geometry.setDrawRange(0, count);
  };
  const offQuality = ctx.quality.subscribe(applyQuality);
  const offLocale = ctx.locale.subscribe(refreshLabelText);

  const updatePlanets = (): void => {
    const v = new THREE.Vector3();
    PLANET_IDS.forEach((id, i) => {
      bodyDir(id, time, v);
      labels.find((l) => l.kind === 'planet' && l.text() === POINT_NAME[id][ctx.locale.value])?.dir.copy(v);
      v.multiplyScalar(R - 2).toArray(planetPos, i * 3);
    });
    planetGeo.attributes.position.needsUpdate = true;
    planetsStamp = time.getTime();
  };
  updatePlanets();

  const localDir = (target: SkyTarget): THREE.Vector3 | null => {
    if (target.kind === 'radec') return raDecToVec3(target.ra, target.dec);
    if (target.kind === 'planet') return bodyDir(target.id, time, new THREE.Vector3());
    const abbr = target.kind === 'sign' ? getSign(target.id).constellation : target.abbr;
    const k = catalog?.constellations.find((c) => c.abbr === abbr);
    return k ? raDecToVec3(k.ra, k.dec) : null;
  };

  let pendingHighlight: SkyTarget | null = null;
  let hiTween: TweenHandle | null = null;
  const tmpQ = new THREE.Quaternion();
  const tmpV = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();

  const api: SkyApi = {
    object,
    setMode(next) {
      if (mode === next) return;
      mode = next;
      flight?.cancel();
      if (next === 'observer') {
        const from = dome.quaternion.clone();
        flight = tween({
          duration: 1.2,
          onUpdate: (t) => dome.quaternion.copy(from).slerp(horizonQuaternion(time, lat, lon, tmpQ), t),
          onComplete: () => (flight = null),
        });
      }
      api.setLayers({});
    },
    setObserver(la, lo) {
      lat = la;
      lon = lo;
    },
    setTime(date) {
      time = date;
      if (Math.abs(time.getTime() - planetsStamp) > 60_000) updatePlanets();
    },
    setLayers(patch) {
      Object.assign(layers, patch);
      lineMat.uniforms.uMode.value = layers.lines === 'all' ? 2 : layers.lines === 'zodiac' ? 1 : 0;
      planets.visible = layers.planets;
      backdropMat.uniforms.uMilky.value = layers.milkyWay ? 1 : 0;
      ecliptic.visible = layers.ecliptic;
      backdrop.visible = layers.backdrop;
      const horizon = layers.horizon && mode === 'observer';
      ground.visible = horizon;
      groundMat.uniforms.uAmt.value = horizon ? 1 : 0;
    },
    setIntensity(value, duration = 0.8) {
      const from = uIntensity.value;
      tween({ duration, tag: uIntensity, onUpdate: (t) => (uIntensity.value = from + (value - from) * t) });
    },
    highlight(target, opts) {
      pendingHighlight = target;
      let con = -1;
      let planet = -1;
      if (target?.kind === 'planet') planet = PLANET_IDS.indexOf(target.id);
      else if (target && target.kind !== 'radec') {
        con = conIndex.get(target.kind === 'sign' ? getSign(target.id).constellation : target.abbr) ?? -1;
      }
      planetMat.uniforms.uHi.value = planet;
      const from = lineMat.uniforms.uHiAmt.value as number;
      const to = con >= 0 ? 1 : 0;
      if (con >= 0) {
        lineMat.uniforms.uHi.value = con;
        starMat.uniforms.uHi.value = con;
      }
      hiTween?.cancel();
      hiTween = tween({
        duration: opts?.duration ?? 0.8,
        onUpdate: (t) => {
          const v = from + (to - from) * t;
          lineMat.uniforms.uHiAmt.value = v;
          starMat.uniforms.uHiAmt.value = v;
        },
      });
    },
    bring(target, opts) {
      const local = localDir(target);
      if (mode !== 'ambient' || !local) return Promise.resolve();
      const want = opts?.direction
        ? tmpV.set(opts.direction.x, opts.direction.y, opts.direction.z).normalize().clone()
        : new THREE.Vector3(0, 0.2, -1).normalize().applyQuaternion(ctx.camera.quaternion);
      const from = dome.quaternion.clone();
      const cur = local.clone().applyQuaternion(from);
      const to = new THREE.Quaternion().setFromUnitVectors(cur, want).multiply(from);
      flight?.cancel();
      const handle = tween({
        duration: opts?.duration ?? 1.6,
        ease: Ease.inOutCubic,
        onUpdate: (t) => dome.quaternion.copy(from).slerp(to, t),
      });
      flight = handle;
      return Promise.resolve(handle).then(() => {
        if (flight === handle) flight = null;
      });
    },
    directionOf(target) {
      return localDir(target)?.applyQuaternion(dome.quaternion) ?? null;
    },
    pick(ray, maxAngleDeg = 3) {
      if (!catalog) return null;
      const inv = tmpQ.copy(dome.quaternion).invert();
      const d = tmpV.copy(ray.direction).normalize().applyQuaternion(inv);
      let best: SkyPick | null = null;
      let bestCos = Math.cos(maxAngleDeg * DEG);
      const vi = isVi();
      const consider = (dir: THREE.Vector3, bias: number, make: () => Omit<SkyPick, 'direction'>): void => {
        const c = dir.dot(d) + bias;
        if (c > bestCos) {
          bestCos = c;
          best = { ...make(), direction: dir.clone().applyQuaternion(dome.quaternion) };
        }
      };
      PLANET_IDS.forEach((id) =>
        consider(bodyDir(id, time, tmpV2), 0.0006, () => ({ kind: 'planet', id, name: POINT_NAME[id][ctx.locale.value] })),
      );
      for (const s of catalog.named) {
        consider(raDecToVec3(catalog.stars.ra[s.i], catalog.stars.dec[s.i], tmpV2), 0.0003, () => ({
          kind: 'star', id: s.name, name: vi ? s.vi : s.name, mag: catalog!.stars.mag[s.i], constellation: s.con,
        }));
      }
      for (const k of catalog.constellations) {
        consider(raDecToVec3(k.ra, k.dec, tmpV2), 0, () => ({ kind: 'constellation', id: k.abbr, name: vi ? k.vi : k.la, constellation: k.abbr }));
      }
      const picked = best as SkyPick | null;
      if (picked && mode === 'observer') {
        picked.alt = Math.asin(THREE.MathUtils.clamp(picked.direction.y, -1, 1)) / DEG;
        picked.az = ((Math.atan2(picked.direction.x, -picked.direction.z) / DEG) + 360) % 360;
      }
      return picked;
    },
    warp(strength = 1) {
      if (ctx.reducedMotion.value) return;
      tween({ duration: 0.7, ease: Ease.outCubic, onUpdate: (t) => (uWarp.value = Math.sin(t * Math.PI) * strength) });
    },
    update(frame: FrameInfo) {
      uTime.value = frame.time;
      const scale = (ctx.viewport.height / 800) * ctx.viewport.dpr * (45 / ctx.camera.fov) ** 0.5;
      starMat.uniforms.uScale.value = scale;
      planetMat.uniforms.uScale.value = scale;
      if (mode === 'observer') {
        if (!flight) horizonQuaternion(time, lat, lon, dome.quaternion);
      } else if (!flight && !ctx.reducedMotion.value) {
        dome.quaternion.premultiply(tmpQ.setFromAxisAngle(driftAxis, frame.dt * 0.0052));
      }

      // Labels: project directions; hide what is behind the camera or switched off.
      const cam = ctx.camera;
      const vp = ctx.viewport;
      for (const l of labels) {
        const show = l.kind === 'cardinal' ? layers.horizon && mode === 'observer' : layers.labels && (l.kind !== 'planet' || layers.planets);
        if (!show) {
          if (l.el.style.opacity !== '0') l.el.style.opacity = '0';
          continue;
        }
        tmpV.copy(l.dir);
        if (!l.world) tmpV.applyQuaternion(dome.quaternion);
        tmpV2.copy(tmpV).multiplyScalar(R).add(cam.position).project(cam);
        const front = tmpV.dot(cam.getWorldDirection(new THREE.Vector3())) > 0.15;
        const below = mode === 'observer' && !l.world && tmpV.y < -0.02;
        if (!front || below || Math.abs(tmpV2.x) > 1.05 || Math.abs(tmpV2.y) > 1.05) {
          if (l.el.style.opacity !== '0') l.el.style.opacity = '0';
          continue;
        }
        l.el.style.opacity = '1';
        const x = (tmpV2.x * 0.5 + 0.5) * vp.width;
        const y = (-tmpV2.y * 0.5 + 0.5) * vp.height;
        l.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
      }
    },
    dispose() {
      offQuality();
      offLocale();
      for (const d of disposables) d.dispose();
      labelRoot.remove();
    },
  };
  return api;
}
