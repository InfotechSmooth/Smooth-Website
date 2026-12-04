import * as THREE from "three";
import { addFloater, canvasTex, card, fit, floatAll, ground, label, lights, panel, rig, rows, shade, studio, type Ctx, type Floater, type SceneInstance } from "./kit";
import { crateStack, label3d, photoTexture, printer } from "./props";

/**
 * SmartPLS: a large 3D photo printer is the centrepiece, with prints sliding out, raw-material crates, a film strip and job booking, billing and dealer panels.
 * Illustrative only: the "photos" are plain colour gradients.
 */
const W = "#ffb46e";
export default function build(ctx: Ctx): SceneInstance {
  const { scene, camera, mobile } = ctx;
  studio(ctx, 0.6);
  lights(ctx, "#fff1dd", "#4d8dff", "#ffb46e");
  const stage = new THREE.Group();
  scene.add(stage);
  fit(stage, mobile, 0.6);
  const list: Floater[] = [];

  const pr = printer();
  pr.group.position.set(1.2, 0.2, 0);
  pr.group.rotation.set(0.12, -0.5, 0);
  pr.group.scale.setScalar(0.95);
  stage.add(pr.group);

  const crates = crateStack();
  crates.position.set(-4.6, -2.2, 1.5);
  crates.scale.setScalar(0.7);
  stage.add(crates);
  const tag = label3d("Raw material", W, 2.4);
  tag.position.set(-4.6, 0.2, 1.6);
  stage.add(tag);

  // Film strip arc behind.
  const N = mobile ? 9 : 14;
  const frames: THREE.Group[] = [];
  const rail = new THREE.MeshStandardMaterial({ color: "#0d1633", metalness: 0.3, roughness: 0.6 });
  const strip = new THREE.Group();
  for (let i = 0; i < N; i++) {
    const f = new THREE.Group();
    f.add(new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 0.04), rail));
    const ph = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.9), new THREE.MeshBasicMaterial({ map: photoTexture(i), toneMapped: false }));
    ph.position.z = 0.03;
    f.add(ph);
    for (let k = 0; k < 4; k++) {
      const hole = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.06), new THREE.MeshBasicMaterial({ color: "#050a1c" }));
      hole.position.set(-0.62 + k * 0.41, 0.52, 0.03);
      f.add(hole);
    }
    strip.add(f);
    frames.push(f);
  }
  strip.position.set(0, 2.2, -3.2);
  stage.add(strip);

  const job = canvasTex(520, 400, (g, w, h) => {
    card(g, w, h, W, "Job booking");
    rows(g, 28, 84, w - 56, 5, 56, W, 12);
  });
  const bill = canvasTex(480, 360, (g, w, h) => {
    card(g, w, h, "#4da3ff", "Counter billing");
    rows(g, 28, 84, w - 56, 3, 60, "#4da3ff", 19);
    g.fillStyle = "#4da3ff";
    g.fillRect(28, h - 62, w - 56, 3);
    label(g, "Total", 28, h - 30, 20, 0.7);
  });
  const dealer = canvasTex(460, 330, (g, w, h) => {
    card(g, w, h, "#34d399", "Dealer accounts");
    label(g, "Cash  ·  Credit  ·  CC", 28, 100, 19, 0.6);
    rows(g, 28, 130, w - 56, 3, 52, "#34d399", 7);
  });
  const pj = panel(job, 3.4), pb = panel(bill, 3.2), pd = panel(dealer, 3.0);
  addFloater(list, stage, pj, -4.2, 3.4, -0.6, 0.13, 0.7, 0.16);
  addFloater(list, stage, pb, 5.0, 3.2, -0.8, 0.12, 0.6, 0.16);
  addFloater(list, stage, pd, 5.6, -2.0, 1.0, 0.12, 0.8, 0.16);
  pj.rotation.y = 0.35; pb.rotation.y = -0.35; pd.rotation.y = -0.4;
  ground(scene, -2.0, 40, W);
  shade(stage, true, false);

  const keys = [
    { p: 0, pos: [0, 2.8, 15] as [number, number, number], look: [0, 0.6, 0] as [number, number, number] },
    { p: 0.5, pos: [3.4, 3.4, 11.5] as [number, number, number], look: [0, 0.4, 0] as [number, number, number] },
    { p: 1, pos: [-3.4, 1.8, 12] as [number, number, number], look: [0, 0.4, 0] as [number, number, number] },
  ];
  return {
    anchor: 0.24,
    update(t, _dt, p, mx, my) {
      floatAll(list, t, mx, my);
      pr.update(t);
      pr.group.rotation.y = -0.5 + Math.sin(t * 0.3) * 0.08 + mx * 0.12;
      frames.forEach((f, i) => {
        const a = ((i / N + t * 0.03) % 1) * Math.PI * 2;
        f.position.set(Math.cos(a) * 7.6, Math.sin(a * 2) * 0.6 + Math.sin(a) * 0.4, Math.sin(a) * 2.2);
        f.rotation.y = -a + Math.PI / 2;
      });
      crates.rotation.y = 0.3 + Math.sin(t * 0.3) * 0.06;
      rig(camera, keys, p, mx, my, 0.5, 0, 3.2);
    },
  };
}
