import * as THREE from "three";
import { addFloater, canvasTex, card, clamp, fit, floatAll, glow, ground, label, lights, Packets, panel, rig, rows, shade, studio, type Ctx, type Floater, type SceneInstance } from "./kit";
import { bar3d, ledgerBook } from "./props";

/** SmartFA: an animated 3D bar chart with a trend line, an open ledger, and GST invoice / profit and loss panels. Illustrative only. */
const B = "#4a90ff";
const GOLD = "#f5c76a";
export default function build(ctx: Ctx): SceneInstance {
  const { scene, camera, mobile } = ctx;
  studio(ctx, 0.6);
  lights(ctx, "#fff6e6", "#4d8dff", "#f5c76a");
  const stage = new THREE.Group();
  scene.add(stage);
  fit(stage, mobile, 0.62);
  const list: Floater[] = [];

  const chart = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(8, 0.2, 3.6), new THREE.MeshStandardMaterial({ color: "#13204a", metalness: 0.7, roughness: 0.25 }));
  base.position.y = -0.1;
  chart.add(base);
  const heights = [1.3, 2.0, 1.6, 2.8, 2.4, 3.4, 3.0, 4.2];
  const cols = heights.map((h, i) => {
    const m = bar3d(1, i === heights.length - 1 ? GOLD : B);
    m.position.x = -3.5 + i * 1.0;
    chart.add(m);
    return { m, h };
  });
  const pts = heights.map((h, i) => new THREE.Vector3(-3.5 + i * 1.0, h + 0.8 + (i % 2) * 0.12, 0));
  const curve = new THREE.CatmullRomCurve3(pts);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.07, 10), new THREE.MeshBasicMaterial({ color: GOLD }));
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), new THREE.MeshBasicMaterial({ color: "#fff3cf" }));
  chart.add(tube, dot, glow(GOLD, 3, 0.3));
  chart.position.set(0, -1.6, 0);
  chart.rotation.y = -0.25;
  stage.add(chart);
  const pk = new Packets([[new THREE.Vector3(-4, 3, -1), new THREE.Vector3(4, 5, -1)], [new THREE.Vector3(-4, 5, -2), new THREE.Vector3(4, 3, -2)]], 4, "#fff3cf", 0.26);
  stage.add(pk.points);

  const book = ledgerBook();
  book.position.set(-4.4, -2.6, 2.2);
  book.rotation.set(0.15, 0.5, 0);
  book.scale.setScalar(1.2);
  stage.add(book);

  const pl = canvasTex(480, 340, (g, w, h) => {
    card(g, w, h, GOLD, "Profit & Loss");
    rows(g, 28, 84, w - 56, 4, 56, GOLD, 15);
    g.fillStyle = GOLD;
    g.fillRect(28, h - 52, w - 56, 3);
  });
  const gst = canvasTex(480, 340, (g, w, h) => {
    card(g, w, h, "#34d399", "GST invoice");
    rows(g, 28, 84, w - 56, 4, 56, "#34d399", 22);
    label(g, "GSTR-1  ·  GSTR-3B", 28, h - 40, 18, 0.55);
  });
  const led = canvasTex(520, 440, (g, w, h) => {
    card(g, w, h, B, "Ledger");
    label(g, "Dr", w - 190, 84, 18, 0.55);
    label(g, "Cr", w - 80, 84, 18, 0.55);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(28, 112 + i * 40, 160 + (i * 31) % 100, 9);
      g.fillStyle = i % 3 ? "rgba(74,144,255,0.85)" : "rgba(255,255,255,0.12)"; g.fillRect(w - 210, 112 + i * 40, 80, 9);
      g.fillStyle = i % 3 ? "rgba(255,255,255,0.12)" : "rgba(52,211,153,0.85)"; g.fillRect(w - 110, 112 + i * 40, 70, 9);
    }
  });
  const p1 = panel(pl, 3.4), p2 = panel(gst, 3.2), p3 = panel(led, 3.4);
  addFloater(list, stage, p1, 4.8, 3.6, -1.0, 0.12, 0.7, 0.16);
  addFloater(list, stage, p2, -4.8, 3.4, -0.8, 0.12, 0.8, 0.16);
  addFloater(list, stage, p3, 5.0, -2.4, 1.6, 0.12, 0.6, 0.16);
  p1.rotation.y = -0.35; p2.rotation.y = 0.35; p3.rotation.y = -0.3;
  ground(scene, -3.0, 40, B);
  shade(stage, true, false);

  const keys = [
    { p: 0, pos: [0, 2.8, 17] as [number, number, number], look: [0, 0.6, 0] as [number, number, number] },
    { p: 0.5, pos: [-3.2, 3.6, 15.5] as [number, number, number], look: [0, 0.5, 0] as [number, number, number] },
    { p: 1, pos: [3.2, 1.8, 16] as [number, number, number], look: [0, 0.5, 0] as [number, number, number] },
  ];
  return {
    anchor: 0.24,
    update(t, _dt, p, mx, my) {
      floatAll(list, t, mx, my);
      cols.forEach(({ m, h }, i) => {
        const e = 1 - Math.pow(1 - clamp((t - i * 0.12) / 1.3, 0, 1), 3);
        const s = Math.max(0.01, h * e * (1 + Math.sin(t * 0.9 + i) * 0.025));
        m.scale.y = s;
        m.position.y = s / 2;
      });
      const f = (t * 0.12) % 1;
      const q = curve.getPoint(f);
      dot.position.copy(q);
      chart.rotation.y = -0.25 + Math.sin(t * 0.2) * 0.08 + mx * 0.12;
      pk.update(t);
      rig(camera, keys, p, mx, my, 0.5, 0, 3.2);
    },
  };
}
