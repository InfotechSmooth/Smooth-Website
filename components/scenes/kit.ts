/**
 * Shared helpers for the page-specific 3D scenes.
 * Everything is generated in code (no downloaded models or textures), so there is nothing
 * to license and nothing extra to download. UI "panels" are small canvas drawings that
 * are illustrative mockups, not screenshots of the real products.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Ctx = { scene: THREE.Scene; camera: THREE.PerspectiveCamera; mobile: boolean; renderer: THREE.WebGLRenderer };
export type SceneInstance = {
  update(t: number, dt: number, p: number, mx: number, my: number): void;
  /** Fraction of the screen width to shift the whole scene to the right on wide screens (clears room for hero text). */
  anchor?: number;
};
export type Factory = (c: Ctx) => SceneInstance;

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => t * t * (3 - 2 * t);

/* ---------- camera rig: scroll-driven keyframes + gentle pointer parallax ---------- */
export type Key = { p: number; pos: [number, number, number]; look: [number, number, number] };
const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();
/**
 * `drop` lowers the scene on screen at the top of the page (fading out by ~30% scroll), so the first
 * screen's headline and buttons sit in clear space and the objects fill the empty lower half.
 */
export function rig(cam: THREE.PerspectiveCamera, keys: Key[], p: number, mx: number, my: number, amt = 0.4, dropWide = 0, dropNarrow = dropWide) {
  const drop = cam.aspect < 1.1 ? dropNarrow : dropWide;
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1].p) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = smooth(clamp((p - a.p) / Math.max(0.0001, b.p - a.p), 0, 1));
  _pos.set(lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t));
  _look.set(lerp(a.look[0], b.look[0], t), lerp(a.look[1], b.look[1], t), lerp(a.look[2], b.look[2], t));
  const d = drop * (1 - smooth(clamp(p / 0.3, 0, 1)));
  cam.position.set(_pos.x + mx * amt, _pos.y - my * amt * 0.6 + d, _pos.z);
  _look.y += d;
  cam.lookAt(_look);
}

/* ---------- deterministic pseudo-random so drawings are stable ---------- */
export function rnd(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------- canvas drawings used as panel textures ---------- */
type G = CanvasRenderingContext2D;
export function canvasTex(w: number, h: number, draw: (g: G, w: number, h: number) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function rr(g: G, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
export function card(g: G, w: number, h: number, accent: string, title?: string) {
  rr(g, 3, 3, w - 6, h - 6, 18);
  g.fillStyle = "rgba(9,18,44,0.9)";
  g.fill();
  g.lineWidth = 2;
  g.strokeStyle = accent + "99";
  g.stroke();
  if (title) {
    g.fillStyle = "rgba(255,255,255,0.88)";
    g.font = "600 21px system-ui, sans-serif";
    g.textBaseline = "middle";
    g.fillText(title, 24, 34);
    g.fillStyle = accent;
    g.beginPath();
    g.arc(w - 28, 34, 5, 0, 7);
    g.fill();
    g.fillStyle = "rgba(255,255,255,0.12)";
    g.fillRect(20, 58, w - 40, 1.5);
  }
}
export function bars(g: G, x: number, y: number, w: number, h: number, n: number, color: string, seed = 3) {
  const r = rnd(seed);
  const bw = w / n;
  for (let i = 0; i < n; i++) {
    const bh = h * (0.25 + r() * 0.75);
    g.fillStyle = color + (i % 3 === 0 ? "ff" : "99");
    rr(g, x + i * bw + 3, y + h - bh, bw - 8, bh, 4);
    g.fill();
  }
}
export function rows(g: G, x: number, y: number, w: number, n: number, gap: number, color: string, seed = 5, dots = false) {
  const r = rnd(seed);
  for (let i = 0; i < n; i++) {
    const yy = y + i * gap;
    if (dots) {
      g.fillStyle = color + "cc";
      g.beginPath();
      g.arc(x + 10, yy + 6, 9, 0, 7);
      g.fill();
    }
    const o = dots ? 30 : 0;
    g.fillStyle = "rgba(255,255,255,0.28)";
    rr(g, x + o, yy, (w - o) * (0.45 + r() * 0.35), 8, 4);
    g.fill();
    g.fillStyle = "rgba(255,255,255,0.12)";
    rr(g, x + o, yy + 13, (w - o) * (0.2 + r() * 0.3), 6, 3);
    g.fill();
  }
}
export function ring(g: G, cx: number, cy: number, r: number, frac: number, color: string) {
  g.lineWidth = 12;
  g.strokeStyle = "rgba(255,255,255,0.1)";
  g.beginPath();
  g.arc(cx, cy, r, 0, 7);
  g.stroke();
  g.strokeStyle = color;
  g.lineCap = "round";
  g.beginPath();
  g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
  g.stroke();
}
export function label(g: G, text: string, x: number, y: number, size = 20, alpha = 0.8) {
  g.fillStyle = `rgba(255,255,255,${alpha})`;
  g.font = `600 ${size}px system-ui, sans-serif`;
  g.textBaseline = "middle";
  g.fillText(text, x, y);
}
export function spark(g: G, x: number, y: number, w: number, h: number, color: string, seed = 9) {
  const r = rnd(seed);
  g.strokeStyle = color;
  g.lineWidth = 4;
  g.lineJoin = "round";
  g.beginPath();
  let v = 0.5;
  for (let i = 0; i <= 14; i++) {
    v = clamp(v + (r() - 0.42) * 0.3, 0.08, 0.95);
    const px = x + (w * i) / 14;
    const py = y + h - h * v;
    if (i) g.lineTo(px, py);
    else g.moveTo(px, py);
  }
  g.stroke();
}

/* ---------- meshes ---------- */
let glowTex: THREE.Texture | null = null;
export function glowTexture() {
  if (glowTex) return glowTex;
  glowTex = canvasTex(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.3, "rgba(255,255,255,0.35)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  });
  return glowTex;
}
export function glow(color: string, size: number, opacity = 0.5) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTexture(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  s.scale.setScalar(size);
  return s;
}
/** A flat glass panel showing an illustrative interface drawing. */
export function panel(tex: THREE.Texture, w: number, opacity = 0.62) {
  const img = tex.image as HTMLCanvasElement;
  const h = (w * img.height) / img.width;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, depthWrite: false, toneMapped: false }),
  );
  return m;
}
export function lineMat(color: string, opacity: number) {
  return new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
}
export function link(a: THREE.Vector3, b: THREE.Vector3, color: string, opacity = 0.35) {
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), lineMat(color, opacity));
}
export function dotsMat(color: string, size: number, opacity = 1) {
  return new THREE.PointsMaterial({ color, size, map: glowTexture(), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
}
export function stars(count: number, spread: number, color = "#cfe0ff", size = 0.06, opacity = 0.7) {
  const r = rnd(42);
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (r() - 0.5) * spread * 2;
    pos[i * 3 + 1] = (r() - 0.5) * spread;
    pos[i * 3 + 2] = -r() * spread - 4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(g, dotsMat(color, size, opacity));
}

/** Small bright dots that travel along straight links (data moving through a system). */
export class Packets {
  readonly points: THREE.Points;
  private pos: Float32Array;
  private seg: { a: THREE.Vector3; b: THREE.Vector3; off: number; speed: number }[];
  constructor(links: [THREE.Vector3, THREE.Vector3][], perLink: number, color: string, size = 0.12) {
    this.seg = [];
    links.forEach(([a, b], li) => {
      for (let k = 0; k < perLink; k++) this.seg.push({ a, b, off: (k + li * 0.37) / perLink, speed: 0.12 + ((li * 7 + k * 3) % 5) * 0.03 });
    });
    this.pos = new Float32Array(this.seg.length * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    this.points = new THREE.Points(g, dotsMat(color, size, 1));
    this.points.frustumCulled = false;
  }
  update(t: number) {
    this.seg.forEach((s, i) => {
      const f = (s.off + t * s.speed) % 1;
      this.pos[i * 3] = lerp(s.a.x, s.b.x, f);
      this.pos[i * 3 + 1] = lerp(s.a.y, s.b.y, f);
      this.pos[i * 3 + 2] = lerp(s.a.z, s.b.z, f);
    });
    (this.points.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }
}

/** Floats an object gently around its home position and tilts it toward the pointer. */
export type Floater = { o: THREE.Object3D; base: THREE.Vector3; amp: number; speed: number; phase: number; tilt: number };
export function floatAll(list: Floater[], t: number, mx: number, my: number) {
  for (const f of list) {
    f.o.position.set(f.base.x, f.base.y + Math.sin(t * f.speed + f.phase) * f.amp, f.base.z);
    f.o.rotation.y = mx * f.tilt + Math.sin(t * 0.3 + f.phase) * 0.04;
    f.o.rotation.x = -my * f.tilt * 0.6;
  }
}
export function addFloater(list: Floater[], scene: THREE.Object3D, o: THREE.Object3D, x: number, y: number, z: number, amp = 0.12, speed = 0.7, tilt = 0.12) {
  o.position.set(x, y, z);
  scene.add(o);
  list.push({ o, base: new THREE.Vector3(x, y, z), amp, speed, phase: list.length * 1.7, tilt });
}


/* ---------- lighting, reflections, shadows ---------- */
/** Soft studio reflections for metal and glossy materials (generated once, no downloaded files). */
export function studio(ctx: Ctx, intensity = 0.55) {
  const pm = new THREE.PMREMGenerator(ctx.renderer);
  const room = new RoomEnvironment();
  const env = pm.fromScene(room, 0.04).texture;
  room.dispose(); // frees the temporary lighting-room geometry/materials
  room.clear(); // leaves the main scene as the largest scene, so debugging tools pick it
  ctx.scene.environment = env;
  ctx.scene.environmentIntensity = intensity;
  pm.dispose();
}
/** Key light with shadows, a blue rim from behind and an emerald fill from the side: the Smooth Infotech palette. */
export function lights(ctx: Ctx, key = "#ffffff", rim = "#4d8dff", fill = "#34d399") {
  const { scene, mobile } = ctx;
  scene.add(new THREE.HemisphereLight("#a9c4ff", "#0a1030", 0.5));
  const k = new THREE.DirectionalLight(key, 2.2);
  k.position.set(-4, 8, 7);
  k.castShadow = true;
  k.shadow.mapSize.set(mobile ? 512 : 1024, mobile ? 512 : 1024);
  const c = k.shadow.camera;
  c.left = -9; c.right = 9; c.top = 9; c.bottom = -9; c.near = 1; c.far = 30;
  k.shadow.bias = -0.0004;
  k.shadow.radius = 4;
  scene.add(k);
  const r = new THREE.PointLight(rim, 90, 40, 1.6);
  r.position.set(5, 3, -6);
  const f = new THREE.PointLight(fill, 40, 30, 1.8);
  f.position.set(-6, 1, 4);
  scene.add(r, f);
}
/** A floor that shows only shadows, plus a faint reflective ring so objects feel grounded. */
export function ground(scene: THREE.Scene, y: number, size = 40, ringColor = "#4d8dff") {
  const g = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShadowMaterial({ opacity: 0.55 }));
  g.rotation.x = -Math.PI / 2;
  g.position.y = y;
  g.receiveShadow = true;
  scene.add(g);
  const ring = new THREE.Mesh(new THREE.RingGeometry(5.2, 5.28, 96), new THREE.MeshBasicMaterial({ color: ringColor, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = y + 0.01;
  scene.add(ring);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(5.2, 96), new THREE.MeshBasicMaterial({ color: ringColor, transparent: true, opacity: 0.06, side: THREE.DoubleSide }));
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = y + 0.005;
  scene.add(disc);
  limb(scene, y, ringColor);
  return g;
}
/** The curved edge of a planet below the stage: ties every product scene to the Living Data Sphere used across the site (same teal-emerald rim). */
export function limb(scene: THREE.Scene, y: number, color = "#4d8dff") {
  const m = new THREE.ShaderMaterial({
    uniforms: { c: { value: new THREE.Color(color).lerp(new THREE.Color("#14b8a6"), 0.65) } },
    vertexShader: "varying vec3 n; varying vec3 v; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",
    fragmentShader: "uniform vec3 c; varying vec3 n; varying vec3 v; void main(){ float r = pow(1.0-max(dot(n,v),0.0), 2.6); vec3 col = mix(vec3(0.015,0.04,0.12), c, r*0.9); col += vec3(0.45,1.0,0.88)*pow(r,6.0)*0.7; gl_FragColor = vec4(col,1.0); }",
    fog: false,
  });
  const o = new THREE.Mesh(new THREE.SphereGeometry(60, 96, 48), m);
  o.position.set(0, y - 62, -14);
  scene.add(o);
  return o;
}
export function shade<T extends THREE.Object3D>(o: T, cast = true, receive = true): T {
  o.traverse((m) => {
    if ((m as THREE.Mesh).isMesh) {
      m.castShadow = cast;
      m.receiveShadow = receive;
    }
  });
  return o;
}
/** Scales the whole stage down on phones so the main object still fits and stays recognisable. */
export function fit(stage: THREE.Object3D, mobile: boolean, phone = 0.62) {
  stage.scale.setScalar(mobile ? phone : 1);
}
