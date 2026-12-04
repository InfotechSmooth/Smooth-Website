/** Solid, lit 3D models built from simple shapes (no downloaded models). Shared by the page scenes. */
import * as THREE from "three";
import { canvasTex, card, label, panel, rows, shade, glow } from "./kit";

const std = (color: string, metalness = 0.5, roughness = 0.35, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
const box = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  return o;
};
const glowMat = (c: string) => new THREE.MeshBasicMaterial({ color: c });

export const photoGradients: [string, string][] = [["#ff9a5a", "#3b2a6d"], ["#59b4ff", "#13306e"], ["#ffd27a", "#8a3b3b"], ["#7be0b8", "#134a6a"], ["#c28bff", "#27316e"], ["#ff7a8a", "#2a2f6a"]];
export function photoTexture(i: number) {
  const [a, b] = photoGradients[i % photoGradients.length];
  return canvasTex(200, 150, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, a);
    gr.addColorStop(1, b);
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,0.18)";
    g.beginPath();
    g.arc(w * 0.72, h * 0.3, h * 0.13, 0, 7);
    g.fill();
    g.fillStyle = "rgba(0,0,0,0.3)";
    g.beginPath();
    g.moveTo(0, h);
    g.lineTo(w * 0.3, h * 0.55);
    g.lineTo(w * 0.55, h * 0.8);
    g.lineTo(w * 0.78, h * 0.5);
    g.lineTo(w, h);
    g.fill();
  });
}

/** Desktop monitor on a stand. Screen is a texture. Width ~ w. */
export function monitor(screen: THREE.Texture, w = 5.6, accent = "#8a96ff") {
  const g = new THREE.Group();
  const h = w * 0.6;
  const body = std("#101c44", 0.7, 0.3);
  g.add(box(w + 0.3, h + 0.3, 0.18, body));
  const scr = panel(screen, w, 1);
  (scr.material as THREE.MeshBasicMaterial).depthWrite = true;
  scr.position.z = 0.1;
  g.add(scr);
  g.add(box(0.5, 0.9, 0.22, body, 0, -h / 2 - 0.55, -0.15));
  g.add(box(2.2, 0.1, 1.2, body, 0, -h / 2 - 1.05, 0));
  const glowS = glow(accent, w * 1.6, 0.22);
  glowS.position.z = -0.4;
  g.add(glowS);
  return shade(g);
}
export function keyboard(w = 3.6) {
  const g = new THREE.Group();
  const base = std("#1a2a63", 0.5, 0.45);
  g.add(box(w, 0.12, 1.2, base));
  const key = std("#2c4192", 0.3, 0.6);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) g.add(box(0.22, 0.05, 0.22, key, -w / 2 + 0.3 + c * ((w - 0.6) / 11), 0.09, -0.4 + r * 0.27));
  return shade(g);
}
export function tower() {
  const g = new THREE.Group();
  g.add(box(1.5, 3.2, 2.4, std("#13204f", 0.7, 0.3)));
  g.add(box(0.06, 2.0, 1.6, glowMat("#4d8dff"), 0.76, 0.2, 0));
  g.add(box(0.1, 0.1, 0.1, glowMat("#34d399"), 0.76, 1.3, 0.9));
  return shade(g);
}

/** A soft cloud made of glossy spheres. */
export function cloudShape(color = "#cfe3ff") {
  const g = new THREE.Group();
  const m = std(color, 0.05, 0.25, { emissive: "#2b5fd0", emissiveIntensity: 0.25 });
  const parts: [number, number, number, number][] = [[0, 0, 0, 1.3], [1.5, -0.2, 0.1, 1.0], [-1.5, -0.25, 0, 0.95], [0.6, 0.7, 0, 1.0], [-0.7, 0.55, 0.1, 0.8], [2.4, -0.45, 0, 0.6], [-2.3, -0.5, 0, 0.55]];
  parts.forEach(([x, y, z, r]) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), m);
    s.position.set(x, y, z);
    g.add(s);
  });
  return shade(g);
}
export function serverRack(accent = "#34d399") {
  const g = new THREE.Group();
  const body = std("#0f1b45", 0.7, 0.3);
  g.add(box(1.5, 3.2, 1.3, body));
  for (let i = 0; i < 7; i++) {
    g.add(box(1.3, 0.28, 0.05, std("#1d2f72", 0.5, 0.4), 0, 1.25 - i * 0.4, 0.66));
    g.add(box(0.08, 0.08, 0.06, glowMat(i % 3 ? accent : "#4d8dff"), 0.5, 1.25 - i * 0.4, 0.7));
  }
  return shade(g);
}
export function crate(s = 1) {
  const g = new THREE.Group();
  const wood = std("#6b4a2a", 0.05, 0.8);
  const frame = std("#8a6238", 0.05, 0.7);
  g.add(box(s, s * 0.8, s, wood));
  for (const x of [-0.46, 0, 0.46]) g.add(box(0.1 * s, 0.84 * s, 1.02 * s, frame, x * s, 0, 0));
  g.add(box(1.04 * s, 0.1 * s, 1.04 * s, frame, 0, 0.36 * s, 0));
  g.add(box(1.04 * s, 0.1 * s, 1.04 * s, frame, 0, -0.36 * s, 0));
  return shade(g);
}
export function crateStack() {
  const g = new THREE.Group();
  const spots: [number, number, number, number][] = [[0, 0, 0, 1], [1.05, 0, 0.1, 1], [-1.05, 0, -0.05, 1], [0.5, 0.82, 0, 0.95], [-0.55, 0.82, 0.05, 0.95], [0, 1.6, 0, 0.9]];
  spots.forEach(([x, y, z, s]) => {
    const c = crate(s);
    c.position.set(x, y, z);
    c.rotation.y = (x * 0.13);
    g.add(c);
  });
  return g;
}
/** Document card with depth: a thin slab with a drawn front. */
export function documentCard(title: string, accent: string, w = 2.2) {
  const tex = canvasTex(360, 480, (c, tw, th) => {
    card(c, tw, th, accent, title);
    rows(c, 28, 84, tw - 56, 6, 52, accent, title.length * 7);
  });
  const g = new THREE.Group();
  g.add(box(w, w * 1.33, 0.06, std("#0d1a44", 0.4, 0.5)));
  const front = panel(tex, w * 0.98, 1);
  (front.material as THREE.MeshBasicMaterial).depthWrite = true;
  front.position.z = 0.04;
  g.add(front);
  return shade(g);
}
export function shield(color = "#34d399") {
  const sh = new THREE.Shape();
  sh.moveTo(0, 1.5);
  sh.bezierCurveTo(0.6, 1.3, 1.1, 1.3, 1.4, 1.4);
  sh.lineTo(1.4, 0.2);
  sh.bezierCurveTo(1.4, -0.7, 0.8, -1.3, 0, -1.7);
  sh.bezierCurveTo(-0.8, -1.3, -1.4, -0.7, -1.4, 0.2);
  sh.lineTo(-1.4, 1.4);
  sh.bezierCurveTo(-1.1, 1.3, -0.6, 1.3, 0, 1.5);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 4, curveSegments: 24 });
  geo.center();
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, std("#2b6bb8", 0.65, 0.2, { emissive: color, emissiveIntensity: 0.32 })));
  // check mark
  const ck = new THREE.Shape();
  ck.moveTo(-0.6, 0); ck.lineTo(-0.25, -0.38); ck.lineTo(0.62, 0.55); ck.lineTo(0.45, 0.72); ck.lineTo(-0.25, 0); ck.lineTo(-0.43, 0.18); ck.closePath();
  const cm = new THREE.Mesh(new THREE.ExtrudeGeometry(ck, { depth: 0.12, bevelEnabled: false }), glowMat(color));
  cm.position.z = 0.42;
  g.add(cm, glow(color, 6, 0.35));
  return shade(g);
}
export function person(color = "#9fe8c8") {
  const g = new THREE.Group();
  const m = std(color, 0.2, 0.35, { emissive: color, emissiveIntensity: 0.15 });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), m);
  head.position.y = 0.75;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.5, 6, 16), m);
  body.position.y = 0.05;
  g.add(head, body);
  return shade(g);
}
export function ledgerBook() {
  const g = new THREE.Group();
  const cover = std("#1c2f6e", 0.4, 0.5);
  const page = std("#dfe8ff", 0.0, 0.9);
  g.add(box(3.4, 0.14, 2.3, cover, 0, 0, 0));
  g.add(box(1.62, 0.1, 2.1, page, -0.82, 0.12, 0));
  g.add(box(1.62, 0.1, 2.1, page, 0.82, 0.12, 0));
  const lines = std("#7a93d6", 0, 0.9);
  for (let i = 0; i < 8; i++) {
    g.add(box(1.3, 0.012, 0.03, lines, -0.82, 0.18, -0.85 + i * 0.24));
    g.add(box(1.3, 0.012, 0.03, lines, 0.82, 0.18, -0.85 + i * 0.24));
  }
  g.add(box(0.06, 0.16, 2.2, std("#34d399", 0.3, 0.4), 0, 0.14, 0));
  return shade(g);
}
export function bar3d(h: number, color = "#4a90ff") {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1, 0.62), std(color, 0.35, 0.25, { emissive: color, emissiveIntensity: 0.18 }));
  m.scale.y = h;
  m.position.y = h / 2;
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
export function label3d(text: string, accent: string, w = 2.2) {
  return panel(canvasTex(420, 100, (g, tw, th) => {
    card(g, tw, th, accent);
    label(g, text, 26, th / 2, 30, 0.96);
  }), w, 0.95);
}

/** A recognisable photo printer with a paper tray and a slot. `update` slides prints out of it. */
export function printer() {
  const g = new THREE.Group();
  const shell = std("#1a2e6e", 0.65, 0.28);
  const lid = std("#2c4496", 0.6, 0.25);
  g.add(box(5.0, 1.7, 3.2, shell, 0, 0, 0));
  g.add(box(5.0, 0.4, 3.3, lid, 0, 1.05, 0));
  g.add(box(4.2, 0.08, 2.6, std("#0b1330", 0.3, 0.6), 0, 1.27, 0));
  // back paper tray with a stack of paper
  const tray = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 2.4), std("#e9f0ff", 0, 0.8));
  tray.position.set(0, 2.1, -1.5);
  tray.rotation.x = -0.9;
  g.add(tray);
  const trayBack = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.1, 2.5), lid);
  trayBack.position.set(0, 1.95, -1.62);
  trayBack.rotation.x = -0.9;
  g.add(trayBack);
  // front slot + glow
  g.add(box(4.0, 0.24, 0.3, std("#050a1c", 0.2, 0.8), 0, -0.15, 1.58));
  g.add(box(3.9, 0.04, 0.12, glowMat("#ffb46e"), 0, -0.05, 1.7));
  // output tray
  const out = box(4.2, 0.09, 1.9, std("#22377f", 0.6, 0.3), 0, -0.55, 2.55);
  out.rotation.x = 0.1;
  g.add(out);
  // control panel
  const ctl = canvasTex(256, 128, (c, w, h) => {
    c.fillStyle = "#06102c";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#34d399";
    c.fillRect(16, 20, 90, 10);
    c.fillStyle = "#ffb46e";
    c.fillRect(16, 46, 150, 10);
    c.fillStyle = "rgba(255,255,255,0.4)";
    c.fillRect(16, 72, 200, 8);
  });
  const cp = panel(ctl, 1.5, 1);
  cp.position.set(1.5, 0.45, 1.66);
  g.add(cp);
  const led = box(0.1, 0.1, 0.06, glowMat("#34d399"), 1.0, 0.1, 1.66);
  g.add(led);
  g.add(glow("#ffb46e", 5.5, 0.28));
  // prints that slide out
  const prints: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group();
    p.add(box(2.1, 0.03, 1.55, std("#f4f7ff", 0, 0.7)));
    const ph = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 1.3), new THREE.MeshBasicMaterial({ map: photoTexture(i), toneMapped: false }));
    ph.rotation.x = -Math.PI / 2;
    ph.position.y = 0.02;
    p.add(ph);
    g.add(p);
    prints.push(p);
  }
  shade(g);
  return {
    group: g,
    update(t: number) {
      led.visible = Math.floor(t * 2) % 2 === 0;
      prints.forEach((p, i) => {
        const f = (t * 0.22 + i / prints.length) % 1;
        const e = f < 0.7 ? f / 0.7 : 1;
        p.position.set(0, -0.12 - e * 0.38, 1.4 + e * 2.5);
        p.rotation.set(0.08 * e, (i - 1.5) * 0.04 * e, 0);
        p.scale.setScalar(f < 0.05 ? f / 0.05 : 1);
        p.visible = f < 0.96;
      });
    },
  };
}
