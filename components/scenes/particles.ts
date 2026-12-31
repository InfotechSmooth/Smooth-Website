import * as THREE from "three";
import type { Ctx, SceneInstance } from "./kit";

/**
 * Particle product scenes: every product page draws its own motif with the same visual language as
 * the Living Data Sphere (thousands of tiny luminous points, fine connecting lines, light pulses
 * travelling through the shape, gentle flow). One instanced draw call for the points, one for a soft
 * halo of the same points, one for the lines. Motifs are illustrative drawings, not product screenshots.
 */

/* ---------- tiny deterministic helpers ---------- */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type V3 = [number, number, number];

/** Collects points (with optional looping flow) and line segments for one motif. */
export class Motif {
  pos: number[] = [];
  aux: number[] = []; // seed, colour index, size, brightness
  flow: number[] = []; // dx, dy, dz, speed (0 = static)
  line: number[] = [];
  lineKind: number[] = [];
  r = rng(7);
  add(p: V3, kind: number, size = 1, bright = 1, seed = this.r(), flow: [number, number, number, number] = [0, 0, 0, 0]) {
    this.pos.push(p[0], p[1], p[2]);
    this.aux.push(seed, kind, size, bright);
    this.flow.push(flow[0], flow[1], flow[2], flow[3]);
  }
  seg(a: V3, b: V3, kind = 1) {
    this.line.push(a[0], a[1], a[2], b[0], b[1], b[2]);
    this.lineKind.push(kind, kind);
  }
  /** Points along a straight run. */
  run(a: V3, b: V3, n: number, kind: number, size = 1, bright = 1, jitter = 0.01) {
    for (let i = 0; i < n; i++) {
      const t = i / Math.max(1, n - 1);
      this.add(
        [a[0] + (b[0] - a[0]) * t + (this.r() - 0.5) * jitter, a[1] + (b[1] - a[1]) * t + (this.r() - 0.5) * jitter, a[2] + (b[2] - a[2]) * t + (this.r() - 0.5) * jitter],
        kind, size, bright,
      );
    }
  }
  /** Outline of an upright rectangle (in the XY plane at depth z). */
  rect(cx: number, cy: number, z: number, w: number, h: number, n: number, kind: number, bright = 1) {
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
    const per = Math.floor(n / 4);
    this.run([x0, y0, z], [x1, y0, z], per, kind, 0.9, bright);
    this.run([x1, y0, z], [x1, y1, z], per, kind, 0.9, bright);
    this.run([x1, y1, z], [x0, y1, z], per, kind, 0.9, bright);
    this.run([x0, y1, z], [x0, y0, z], per, kind, 0.9, bright);
  }
}

/* ---------- shaders ---------- */
const COMMON = /* glsl */ `
  uniform float uTime;
  uniform float uSweep;
  uniform vec3 uPal[5];
  uniform float uArc;
  uniform float uFocus;
  uniform float uFade;
  float sweepAt(vec3 p){
    float d = (p.x * 0.8 + p.y * 0.6 - uSweep) / 0.9;
    return exp(-d * d);
  }
  vec3 pal(float k){
    int i = int(k + 0.5);
    if (i <= 0) return uPal[0];
    if (i == 1) return uPal[1];
    if (i == 2) return uPal[2];
    if (i == 3) return uPal[3];
    return uPal[4];
  }
`;

const POINT_VS = /* glsl */ `
  attribute vec2 corner;
  attribute vec3 ipos;
  attribute vec4 aux;
  attribute vec4 flow;
  uniform float uSize;
  uniform float uScale;
  uniform float uHalo;
  varying vec2 vC;
  varying vec3 vCol;
  varying float vA;
  ${COMMON}
  void main(){
    float seed = aux.x;
    vec3 p = ipos;
    float fade = 1.0;
    if (abs(flow.w) > 0.0001) {
      float u = fract(uTime * flow.w + seed);
      p += flow.xyz * (u - 0.5);
      fade = sin(3.14159 * u);
    }
    p.y += uArc * p.x * p.x;
    p *= 1.0 + 0.012 * sin(uTime * 0.9);
    p += 0.012 * vec3(sin(uTime * 0.7 + seed * 40.0), cos(uTime * 0.6 + seed * 31.0), sin(uTime * 0.5 + seed * 23.0));
    float sw = sweepAt(p);
    float wv = 0.55 + 0.45 * sin(dot(p, vec3(0.9, 0.5, 0.3)) * 2.6 - uTime * 1.1 + seed * 6.0);
    float focus = mix(1.0, 0.45 + 0.9 * exp(-p.x * p.x / 2.2), uFocus);
    float b = aux.w * wv * (1.0 + 1.5 * sw) * fade * focus;
    vec3 col = pal(aux.y) * b * 1.7;
    vCol = min(col, vec3(0.95)) * uFade;
    vA = uHalo > 0.5 ? 0.2 : 1.0;
    vC = corner;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float s = uSize * aux.z * uScale * (1.0 + 0.5 * sw) * (uHalo > 0.5 ? 5.0 : 1.0);
    mv.xy += corner * s;
    gl_Position = projectionMatrix * mv;
  }
`;
const POINT_FS = /* glsl */ `
  varying vec2 vC;
  varying vec3 vCol;
  varying float vA;
  void main(){
    float r = length(vC);
    if (r > 1.0) discard;
    float core = pow(1.0 - r, 1.2);
    gl_FragColor = vec4(vCol * core * vA, core * vA);
  }
`;
const LINE_VS = /* glsl */ `
  attribute float kind;
  uniform float uDim;
  varying vec3 vCol;
  ${COMMON}
  void main(){
    vec3 p = position;
    p.y += uArc * p.x * p.x;
    p *= 1.0 + 0.012 * sin(uTime * 0.9);
    float sw = sweepAt(p);
    float b = (0.3 + 1.0 * sw) * uDim;
    vCol = pal(kind) * b * uFade;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const LINE_FS = /* glsl */ `
  varying vec3 vCol;
  void main(){ gl_FragColor = vec4(vCol, max(vCol.r, max(vCol.g, vCol.b))); }
`;

const PALETTE: Record<string, V3[]> = {
  // emerald, cyan, blue, turquoise, warm accent  (sRGB 0..1, same family as the Living Data Sphere)
  cool: [[0.56, 0.38, 0.18], [0.77, 0.65, 0.45], [0.30, 0.40, 0.58], [0.89, 0.79, 0.64], [0.95, 0.82, 0.60]],
};

export type MotifSpec = {
  build: (m: Motif, mobile: boolean) => void;
  anchor: number;
  /** Optional curve applied to y (frames sliding along an arc). */
  arc?: number;
  /** Brighten the centre (printer aperture). */
  focus?: number;
  scale?: number;
};

/** Planet-curve of dots under every motif: ties the page to the sphere identity. */
export function horizon(m: Motif, n: number) {
  const R = 16, cy = -18.7, cz = -2.5;
  for (let i = 0; i < n; i++) {
    const lon = (m.r() * 2 - 1) * 0.62;
    const lat = Math.pow(m.r(), 1.5) * 0.3;
    m.add([R * Math.sin(lon) * Math.cos(lat), cy + R * Math.cos(lon) * Math.cos(lat), cz + R * Math.sin(lat)], 3, 0.8, 0.3);
  }
}

export function makeFactory(spec: MotifSpec) {
  return function build({ scene, camera, mobile }: Ctx): SceneInstance {
    const m = new Motif();
    spec.build(m, mobile);

    const N = m.aux.length / 4;
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
    geo.setAttribute("corner", new THREE.BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.setAttribute("ipos", new THREE.InstancedBufferAttribute(new Float32Array(m.pos), 3));
    geo.setAttribute("aux", new THREE.InstancedBufferAttribute(new Float32Array(m.aux), 4));
    geo.setAttribute("flow", new THREE.InstancedBufferAttribute(new Float32Array(m.flow), 4));
    geo.instanceCount = N;

    const shared = {
      uTime: { value: 0 },
      uSweep: { value: 0 },
      uPal: { value: PALETTE.cool.map((c) => new THREE.Vector3(...c)) },
      uArc: { value: spec.arc ?? 0 },
      uFocus: { value: spec.focus ?? 0 },
      uFade: { value: 1 },
    };
    const mk = (halo: number) =>
      new THREE.ShaderMaterial({
        uniforms: { ...shared, uSize: { value: mobile ? 0.058 : 0.05 }, uScale: { value: 1 }, uHalo: { value: halo } },
        vertexShader: POINT_VS,
        fragmentShader: POINT_FS,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      });
    const pm = mk(0);
    const hm = mk(1);
    const pts = new THREE.Mesh(geo, pm);
    const halo = new THREE.Mesh(geo, hm);
    pts.frustumCulled = halo.frustumCulled = false;
    pts.renderOrder = 2;
    halo.renderOrder = 1;

    const lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(m.line), 3));
    lgeo.setAttribute("kind", new THREE.BufferAttribute(new Float32Array(m.lineKind), 1));
    const lm = new THREE.ShaderMaterial({
      uniforms: { ...shared, uDim: { value: 0.85 } },
      vertexShader: LINE_VS,
      fragmentShader: LINE_FS,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.LineSegments(lgeo, lm);
    lines.frustumCulled = false;
    lines.renderOrder = 1;

    const stage = new THREE.Group();
    stage.add(halo, lines, pts);
    const s = mobile ? (spec.scale ?? 1) * 0.74 : spec.scale ?? 1;
    // Phones: the text fills the top of the screen, so the motif sits in the clear area below it.
    if (mobile) stage.position.y = -4.0;
    stage.scale.setScalar(s);
    pm.uniforms.uScale.value = s;
    hm.uniforms.uScale.value = s;
    scene.add(stage);
    camera.position.set(0, 0.2, 9.5);

    return {
      anchor: spec.anchor,
      update(t, _dt, p, mx, my) {
        shared.uTime.value = t;
        shared.uSweep.value = ((t * 1.4) % 10) - 5;
        // Once the visitor scrolls past the hero, the motif softens so body text stays easy to read.
        const q = Math.min(1, Math.max(0, (p - 0.02) / 0.16));
        shared.uFade.value = 1 - 0.72 * q * q * (3 - 2 * q);
        stage.rotation.y = Math.sin(t * 0.25) * 0.28 + mx * 0.18 + (p - 0.3) * 0.5;
        stage.rotation.x = -my * 0.08 + Math.sin(t * 0.2) * 0.03;
        camera.lookAt(0, 0, 0);
      },
    };
  };
}
