import * as THREE from "three";
import { addFloater, bars, canvasTex, card, fit, floatAll, ground, label, lights, panel, rig, rows, shade, spark, studio, type Ctx, type Floater, type SceneInstance } from "./kit";
import { keyboard, monitor, tower } from "./props";

/** SmartPayroll Desktop: a real-looking workstation with a large monitor and floating application windows. Illustrative interface only. */
const A = "#8a96ff";
export default function build(ctx: Ctx): SceneInstance {
  const { scene, camera, mobile } = ctx;
  studio(ctx, 0.6);
  lights(ctx);
  const stage = new THREE.Group();
  scene.add(stage);
  fit(stage, mobile, 0.62);
  const list: Floater[] = [];

  const screenTex = canvasTex(960, 580, (g, w, h) => {
    card(g, w, h, A, "Salary processing");
    g.fillStyle = "rgba(138,150,255,0.2)";
    g.fillRect(28, 84, w - 56, 36);
    label(g, "Employee      Pay heads      Net pay", 44, 102, 19, 0.6);
    for (let i = 0; i < 9; i++) {
      g.fillStyle = i % 2 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.1)";
      g.fillRect(28, 128 + i * 44, w - 56, 38);
      g.fillStyle = "rgba(255,255,255,0.4)";
      g.fillRect(48, 142 + i * 44, 140 + (i * 41) % 90, 9);
      g.fillStyle = "rgba(138,150,255,0.9)";
      g.fillRect(w - 230, 142 + i * 44, 110 + (i * 29) % 60, 9);
    }
    g.fillStyle = "#34d399";
    g.fillRect(w - 190, h - 56, 150, 30);
  });
  const ws = new THREE.Group();
  const mon = monitor(screenTex, 6, A);
  mon.position.set(0, 2.6, -0.4);
  ws.add(mon);
  const desk = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.25, 4.4), new THREE.MeshStandardMaterial({ color: "#16275e", metalness: 0.6, roughness: 0.3 }));
  desk.position.set(0, -0.35, 0.8);
  ws.add(desk);
  const kb = keyboard(4);
  kb.position.set(-0.4, -0.15, 2.2);
  ws.add(kb);
  const mouse = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.25, 6, 12), new THREE.MeshStandardMaterial({ color: "#2c4192", metalness: 0.4, roughness: 0.4 }));
  mouse.rotation.x = Math.PI / 2;
  mouse.scale.set(1, 1, 0.6);
  mouse.position.set(3, -0.1, 2.2);
  ws.add(mouse);
  const tw = tower();
  tw.position.set(4.9, 1.3, 0.2);
  ws.add(tw);
  ws.position.set(0, -0.8, 0);
  ws.rotation.y = -0.18;
  stage.add(ws);
  shade(ws);

  const rep = canvasTex(520, 380, (g, w, h) => {
    card(g, w, h, "#34d399", "Reports");
    bars(g, 28, 90, w - 56, 240, 9, "#34d399", 17);
  });
  const rec = canvasTex(480, 420, (g, w, h) => {
    card(g, w, h, A, "Employee record");
    rows(g, 28, 84, w - 56, 6, 50, A, 6, true);
  });
  const slip = canvasTex(480, 340, (g, w, h) => {
    card(g, w, h, "#7cc4ff", "Payslips");
    rows(g, 28, 84, w - 56, 3, 56, "#7cc4ff", 31);
    spark(g, 28, 250, w - 56, 50, "#7cc4ff", 4);
  });
  const pr = panel(rep, 3.4), pc = panel(rec, 3.2), ps = panel(slip, 3.0);
  addFloater(list, stage, pr, 5.4, 2.8, 0.8, 0.14, 0.7, 0.16);
  addFloater(list, stage, pc, -5.6, 3.0, 0.6, 0.14, 0.6, 0.16);
  addFloater(list, stage, ps, 4.6, -1.4, 2.4, 0.12, 0.8, 0.16);
  pr.rotation.y = -0.4; pc.rotation.y = 0.4; ps.rotation.y = -0.25;
  ground(scene, -1.25, 40, "#8a96ff");
  shade(stage, true, false);

  const keys = [
    { p: 0, pos: [0, 2.4, 13] as [number, number, number], look: [0, 1.0, 0] as [number, number, number] },
    { p: 0.5, pos: [-3.4, 3.2, 11.5] as [number, number, number], look: [0, 1.0, 0] as [number, number, number] },
    { p: 1, pos: [3.4, 1.6, 12] as [number, number, number], look: [0, 1.0, 0] as [number, number, number] },
  ];
  return {
    anchor: 0.24,
    update(t, _dt, p, mx, my) {
      floatAll(list, t, mx, my);
      ws.rotation.y = -0.18 + Math.sin(t * 0.25) * 0.07 + mx * 0.1;
      rig(camera, keys, p, mx, my, 0.5, 0, 3.0);
    },
  };
}
