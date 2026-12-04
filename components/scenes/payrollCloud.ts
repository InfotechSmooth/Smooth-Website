import * as THREE from "three";
import { addFloater, bars, canvasTex, card, fit, floatAll, glow, ground, label, lights, link, Packets, panel, ring, rig, rows, shade, spark, studio, type Ctx, type Floater, type SceneInstance } from "./kit";
import { cloudShape, serverRack } from "./props";

/** SmartPayroll Cloud: a large payroll dashboard in a 3D space, with a cloud, servers and data flowing to employee and payslip panels. Illustrative only. */
const A = "#4da3ff";
export default function build(ctx: Ctx): SceneInstance {
  const { scene, camera, mobile } = ctx;
  studio(ctx, 0.5);
  lights(ctx);
  const stage = new THREE.Group();
  scene.add(stage);
  fit(stage, mobile, 0.6);
  const list: Floater[] = [];

  const dash = canvasTex(900, 560, (g, w, h) => {
    card(g, w, h, A, "Payroll dashboard");
    for (let i = 0; i < 4; i++) {
      g.fillStyle = "rgba(77,163,255,0.14)";
      g.fillRect(28 + i * 212, 80, 196, 78);
      g.fillStyle = i % 2 ? "#34d399" : A;
      g.fillRect(44 + i * 212, 98, 70, 10);
      g.fillStyle = "rgba(255,255,255,0.35)";
      g.fillRect(44 + i * 212, 124, 120, 8);
    }
    bars(g, 34, 190, 520, 320, 12, A, 4);
    ring(g, 710, 290, 88, 0.82, "#34d399");
    label(g, "Payroll processed", 616, 420, 22, 0.75);
    spark(g, 600, 450, 270, 70, "#7cc4ff", 33);
  });
  const dp = panel(dash, 6.4, 0.97);
  addFloater(list, stage, dp, 0, 0.9, 0.4, 0.1, 0.6, 0.14);
  const frame = new THREE.Mesh(new THREE.PlaneGeometry(6.55, 4.1), new THREE.MeshBasicMaterial({ color: A, transparent: true, opacity: 0.1 }));
  frame.position.z = -0.12;
  dp.add(frame);
  dp.add(glow(A, 11, 0.22));

  const slip = canvasTex(420, 520, (g, w, h) => {
    card(g, w, h, "#34d399", "Payslip");
    rows(g, 28, 84, w - 56, 6, 44, "#34d399", 8);
    g.fillStyle = "#34d399";
    g.fillRect(28, h - 92, w - 56, 3);
    label(g, "Net pay", 28, h - 56, 22, 0.85);
    g.fillStyle = "rgba(52,211,153,0.9)";
    g.fillRect(w - 170, h - 64, 140, 16);
  });
  const emp = canvasTex(460, 440, (g, w, h) => {
    card(g, w, h, A, "Employees");
    rows(g, 28, 84, w - 56, 6, 48, A, 12, true);
  });
  const calc = canvasTex(520, 330, (g, w, h) => {
    card(g, w, h, "#7cc4ff", "Salary breakdown");
    label(g, "Earnings", 28, 96, 18, 0.6);
    label(g, "Deductions", 28, 184, 18, 0.6);
    g.fillStyle = "#4da3ff"; g.fillRect(28, 118, 330, 16);
    g.fillStyle = "#34d399"; g.fillRect(28, 140, 220, 16);
    g.fillStyle = "#ffb86b"; g.fillRect(28, 206, 150, 16);
    g.fillStyle = "#ff7a8a"; g.fillRect(28, 228, 90, 16);
    ring(g, 440, 210, 50, 0.66, "#ffb86b");
  });
  const sp = panel(slip, 2.9);
  const ep = panel(emp, 3.2);
  const cp = panel(calc, 3.8);
  addFloater(list, stage, sp, 4.6, 0.3, -0.4, 0.12, 0.7, 0.16);
  addFloater(list, stage, ep, -4.6, -0.3, -0.8, 0.12, 0.8, 0.16);
  addFloater(list, stage, cp, 0.9, -2.9, 1.2, 0.1, 0.65, 0.14);
  sp.rotation.y = -0.35; ep.rotation.y = 0.35;

  // Cloud + servers above/behind.
  const cloud = cloudShape();
  cloud.position.set(0.2, 4.4, -2.6);
  cloud.scale.setScalar(1.05);
  stage.add(cloud);
  const rackL = serverRack("#34d399");
  rackL.position.set(-4.6, 2.4, -4);
  rackL.rotation.y = 0.5;
  const rackR = serverRack("#4da3ff");
  rackR.position.set(5, 2.6, -4);
  rackR.rotation.y = -0.5;
  stage.add(rackL, rackR);

  // Progress bar.
  const track = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.16), new THREE.MeshBasicMaterial({ color: "#1b2c58" }));
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.16), new THREE.MeshBasicMaterial({ color: "#34d399" }));
  fill.geometry.translate(2, 0, 0.01);
  const bar = new THREE.Group();
  bar.add(track, fill);
  bar.position.set(-2, -1.9, 0.5);
  stage.add(bar);

  // Data flows: cloud -> panels.
  const src = new THREE.Vector3(0.2, 4.1, -2.6);
  const targets = [dp.position, sp.position, ep.position, cp.position];
  const links: [THREE.Vector3, THREE.Vector3][] = [];
  targets.forEach((tp) => {
    stage.add(link(src, tp, A, 0.4));
    links.push([src, tp], [tp, src]);
  });
  [rackL, rackR].forEach((r) => {
    stage.add(link(r.position, src, "#9fd0ff", 0.35));
    links.push([r.position, src]);
  });
  const pk = new Packets(links, mobile ? 2 : 4, "#e6f3ff", 0.34);
  stage.add(pk.points);
  ground(scene, -4.2);
  shade(stage, true, false);

  const keys = [
    { p: 0, pos: [0, 1.4, 12.5] as [number, number, number], look: [0, 0.6, 0] as [number, number, number] },
    { p: 0.5, pos: [3.2, 2.2, 11] as [number, number, number], look: [0, 0.4, 0] as [number, number, number] },
    { p: 1, pos: [-3, 0.6, 11.5] as [number, number, number], look: [0, 0.4, 0] as [number, number, number] },
  ];
  return {
    anchor: 0.24,
    update(t, _dt, p, mx, my) {
      floatAll(list, t, mx, my);
      cloud.position.y = 4.4 + Math.sin(t * 0.8) * 0.15;
      fill.scale.x = Math.max(0.02, (t * 0.16) % 1.2 > 1 ? 1 : (t * 0.16) % 1.2);
      pk.update(t);
      rig(camera, keys, p, mx, my, 0.5, 0, 3.2);
    },
  };
}
