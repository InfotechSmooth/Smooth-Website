import * as THREE from "three";
import { addFloater, canvasTex, card, fit, floatAll, glow, ground, label, lights, link, Packets, panel, ring, rig, rows, shade, studio, type Ctx, type Floater, type SceneInstance } from "./kit";
import { documentCard, label3d, person, shield } from "./props";

/** SmartPFESIC: employees feed PF and ESIC calculation panels that produce a Challan and an ECR file, with a compliance calendar. Illustrative only. */
const G = "#34d399";
export default function build(ctx: Ctx): SceneInstance {
  const { scene, camera, mobile } = ctx;
  studio(ctx, 0.5);
  lights(ctx, "#ffffff", "#4d8dff", "#34d399");
  const stage = new THREE.Group();
  scene.add(stage);
  fit(stage, mobile, 0.6);
  const list: Floater[] = [];

  // Stage 1: employees entering.
  const emps: THREE.Vector3[] = [];
  const n = mobile ? 5 : 6;
  for (let i = 0; i < n; i++) {
    const pr = person(i % 2 ? "#9fe8c8" : "#9fd0ff");
    pr.position.set(-6.4 + (i % 2) * 1.0, 2.6 - i * 1.0, (i % 2) * 0.4);
    pr.scale.setScalar(0.6);
    stage.add(pr);
    list.push({ o: pr, base: pr.position.clone(), amp: 0.06, speed: 1 + i * 0.1, phase: i, tilt: 0.1 });
    emps.push(pr.position.clone().add(new THREE.Vector3(0.5, 0.3, 0)));
  }
  const l1 = label3d("Employee data", G, 2.4);
  l1.position.set(-6.0, 4.0, 0);
  stage.add(l1);

  // Stage 2: PF and ESIC calculation panels.
  const mk = (title: string, accent: string, frac: number) => {
    const t = canvasTex(520, 400, (g, w, h) => {
      card(g, w, h, accent, title + " calculation");
      ring(g, 380, 230, 64, frac, accent);
      rows(g, 28, 96, 250, 5, 52, accent, title.length * 11);
      label(g, "Employee + employer", 28, h - 40, 18, 0.55);
    });
    return panel(t, 3.4, 0.97);
  };
  const pf = mk("PF", G, 0.72), es = mk("ESIC", "#4da3ff", 0.55);
  addFloater(list, stage, pf, -1.2, 1.7, 0.3, 0.1, 0.7, 0.14);
  addFloater(list, stage, es, -1.2, -1.5, 0.3, 0.1, 0.8, 0.14);
  const l2 = label3d("PF and ESIC calculation", G, 3.2);
  l2.position.set(-1.2, 3.6, 0.2);
  stage.add(l2);

  // Stage 3: Challan and ECR documents.
  const ch = documentCard("Challan", G, 2.2);
  const ecr = documentCard("ECR file", "#4da3ff", 2.2);
  ch.position.set(2.9, 1.7, 0.2);
  ecr.position.set(2.9, -1.3, 0.2);
  ch.rotation.y = -0.3; ecr.rotation.y = -0.3;
  stage.add(ch, ecr);
  list.push({ o: ch, base: ch.position.clone(), amp: 0.1, speed: 0.8, phase: 1, tilt: 0.12 }, { o: ecr, base: ecr.position.clone(), amp: 0.1, speed: 0.7, phase: 2, tilt: 0.12 });
  const l3 = label3d("Challan and ECR", G, 2.8);
  l3.position.set(2.9, 3.6, 0.2);
  stage.add(l3);

  // Compliance calendar + shield.
  const cal = canvasTex(440, 300, (g, w, h) => {
    card(g, w, h, G, "Compliance calendar");
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
      const hot = (r === 1 && c === 4) || (r === 3 && c === 1);
      g.fillStyle = hot ? G : "rgba(255,255,255,0.14)";
      g.fillRect(28 + c * 54, 84 + r * 48, 40, 34);
    }
  });
  const cp = panel(cal, 3.2);
  addFloater(list, stage, cp, 6.0, -3.6, -0.6, 0.1, 0.5, 0.12);
  const sh = shield(G);
  sh.scale.setScalar(0.9);
  sh.position.set(0.9, -4.0, 0.8);
  stage.add(sh);
  list.push({ o: sh, base: sh.position.clone(), amp: 0.12, speed: 0.9, phase: 3, tilt: 0.25 });

  // Flows.
  const links: [THREE.Vector3, THREE.Vector3][] = [];
  emps.forEach((e) => [pf, es].forEach((c) => {
    stage.add(link(e, c.position.clone().add(new THREE.Vector3(-1.7, 0, 0)), G, 0.3));
    links.push([e, c.position.clone().add(new THREE.Vector3(-1.7, 0, 0))]);
  }));
  [[pf, ch], [pf, ecr], [es, ch], [es, ecr]].forEach(([a, b]) => {
    const A = a.position.clone().add(new THREE.Vector3(1.7, 0, 0));
    const B = b.position.clone().add(new THREE.Vector3(-1.1, 0, 0));
    stage.add(link(A, B, "#9fe8d0", 0.45));
    links.push([A, B]);
  });
  const pk = new Packets(links, mobile ? 1 : 2, "#e6fff5", 0.32);
  stage.add(pk.points);
  stage.add(Object.assign(glow(G, 14, 0.12)));
  ground(scene, -5.0, 40, G);
  shade(stage, true, false);

  const keys = [
    { p: 0, pos: [0, 0.6, 14] as [number, number, number], look: [0, -0.1, 0] as [number, number, number] },
    { p: 0.5, pos: [2.6, 1.6, 12.5] as [number, number, number], look: [0, -0.2, 0] as [number, number, number] },
    { p: 1, pos: [-2.4, 0, 13] as [number, number, number], look: [0, -0.3, 0] as [number, number, number] },
  ];
  return {
    anchor: 0.3,
    update(t, _dt, p, mx, my) {
      floatAll(list, t, mx, my);
      pk.update(t);
      rig(camera, keys, p, mx, my, 0.5, 0, 3.4);
    },
  };
}
