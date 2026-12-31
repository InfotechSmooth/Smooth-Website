import { horizon, makeFactory, type Motif } from "./particles";

type V3 = [number, number, number];
const TAU = Math.PI * 2;

/** Random point on a unit sphere. */
function onSphere(m: Motif): V3 {
  const u = m.r() * 2 - 1, th = m.r() * TAU, r = Math.sqrt(1 - u * u);
  return [r * Math.cos(th), u, r * Math.sin(th)];
}

/** Nearest-neighbour network over a list of points (adds line segments). */
function network(m: Motif, pts: V3[], k: number, maxD: number, kind: number) {
  for (let i = 0; i < pts.length; i++) {
    const near: [number, number][] = [];
    for (let j = 0; j < pts.length; j++) {
      if (j === i) continue;
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], pts[i][2] - pts[j][2]);
      if (d < maxD) near.push([d, j]);
    }
    near.sort((a, b) => a[0] - b[0]);
    for (let c = 0; c < Math.min(k, near.length); c++) if (near[c][1] > i) m.seg(pts[i], pts[near[c][1]], kind);
  }
}

/* ---------------- SmartPayroll Cloud: a particle cloud with data flowing up into it ---------------- */
export const cloud = makeFactory({
  anchor: 0.22,
  scale: 0.85,
  build(m, mobile) {
    const k = mobile ? 0.55 : 1;
    const balls: [number, number, number, number][] = [
      [-1.35, 0.35, 0, 0.9], [-0.45, 0.85, 0.1, 1.2], [0.75, 0.9, -0.1, 1.15], [1.55, 0.35, 0.05, 0.85], [0.2, 0.3, 0.3, 0.95],
    ];
    const surf: V3[] = [];
    let guard = 0;
    for (let i = 0; i < 2600 * k && guard < 60000; guard++) {
      const b = balls[Math.floor(m.r() * balls.length)];
      const d = onSphere(m);
      const p: V3 = [b[0] + d[0] * b[3], b[1] + d[1] * b[3] * 0.85, b[2] + d[2] * b[3]];
      if (p[1] < -0.1 - m.r() * 0.15) continue; // flat underside
      if (balls.some((o) => o !== b && Math.hypot(p[0] - o[0], (p[1] - o[1]) / 0.85, p[2] - o[2]) < o[3] * 0.97)) continue;
      m.add([p[0], p[1] + 0.9, p[2]], m.r() < 0.55 ? 1 : 2, 0.6 + m.r() * 1.0, 0.6 + m.r() * 0.7);
      if (surf.length < 70 * (mobile ? 0.6 : 1) && m.r() < 0.05) surf.push([p[0], p[1] + 0.9, p[2]]);
      i++;
    }
    network(m, surf, 2, 1.4, 1);
    // data streams rising from the base into the cloud
    const cols = mobile ? 9 : 16;
    for (let c = 0; c < cols; c++) {
      const x = -2.7 + (5.4 * c) / (cols - 1);
      const z = (m.r() - 0.5) * 1.6;
      const sp = 0.12 + m.r() * 0.1;
      const kind = c % 3 === 0 ? 0 : c % 3 === 1 ? 3 : 1;
      for (let j = 0; j < 22 * k + 6; j++) m.add([x + (m.r() - 0.5) * 0.08, -0.75, z], kind, 0.7 + m.r() * 0.6, 0.9, m.r(), [0, 3.2, 0, sp]);
      m.seg([x, -2.2, z], [x, -0.7, z], kind);
    }
    // base ring of nodes
    for (let r = 1; r <= 3; r++) for (let i = 0; i < 40 * r * k; i++) {
      const th = m.r() * TAU, rr = r * 1.0;
      m.add([Math.cos(th) * rr * 1.15, -2.3, Math.sin(th) * rr * 0.55], 1, 0.7, 0.55);
    }
    horizon(m, Math.floor(1700 * k));
  },
});

/* ---------------- SmartPayroll Desktop: a luminous monitor, keyboard and floating record panels ---------------- */
export const desktop = makeFactory({
  anchor: 0.27,
  scale: 0.72,
  build(m, mobile) {
    const k = mobile ? 0.6 : 1;
    const W = 4.3, H = 2.6, cy = 0.55;
    m.rect(0, cy, 0, W, H, Math.floor(900 * k), 2, 1.1);
    m.rect(0, cy, 0, W - 0.18, H - 0.18, Math.floor(480 * k), 1, 0.55);
    // salary rows inside the screen
    const widths = [0.78, 0.55, 0.9, 0.66, 0.82, 0.48, 0.7];
    widths.forEach((w, i) => {
      const y = cy + H / 2 - 0.5 - i * 0.28;
      const x0 = -W / 2 + 0.4;
      m.run([x0, y, 0.02], [x0 + (W - 0.8) * w, y, 0.02], Math.floor(70 * k), i % 3 === 0 ? 0 : 1, 0.8, 0.9);
      m.add([x0 - 0.12, y, 0.02], 3, 1.3, 1.2);
    });
    // faint scan field
    for (let i = 0; i < 520 * k; i++) m.add([(m.r() - 0.5) * (W - 0.3), cy + (m.r() - 0.5) * (H - 0.3), (m.r() - 0.5) * 0.12], 2, 0.5, 0.35);
    // stand
    m.run([0, cy - H / 2, 0], [0, -1.85, 0], Math.floor(60 * k), 1, 0.9, 0.7);
    for (let i = 0; i < 160 * k; i++) {
      const th = m.r() * TAU;
      m.add([Math.cos(th) * 0.9, -1.9, Math.sin(th) * 0.35], 2, 0.8, 0.7);
    }
    // keyboard grid
    for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) m.add([-2.0 + c * 0.285, -2.25 - r * 0.0, 0.5 + r * 0.26], (r + c) % 5 === 0 ? 3 : 2, 0.9, 0.7);
    // floating record panels, linked to the screen
    m.rect(-3.3, 0.9, 0.9, 1.4, 1.0, Math.floor(260 * k), 1, 0.8);
    m.rect(3.2, 0.3, 0.7, 1.5, 1.1, Math.floor(260 * k), 0, 0.8);
    for (let i = 0; i < 4; i++) {
      m.run([-3.55, 1.1 - i * 0.2, 0.9], [-3.55 + 0.7 * (0.5 + 0.4 * ((i * 7) % 3) / 3), 1.1 - i * 0.2, 0.9], Math.floor(26 * k), 1, 0.7, 0.8);
      m.run([2.95, 0.55 - i * 0.2, 0.7], [2.95 + 0.9 * (0.4 + 0.5 * ((i * 5) % 3) / 3), 0.55 - i * 0.2, 0.7], Math.floor(30 * k), 0, 0.7, 0.8);
    }
    m.seg([-W / 2, cy + 0.6, 0], [-2.6, 0.9, 0.9], 1);
    m.seg([W / 2, cy - 0.2, 0], [2.45, 0.3, 0.7], 0);
    m.seg([-W / 2, cy - 0.8, 0], [-2.6, 0.4, 0.9], 1);
    horizon(m, Math.floor(1500 * k));
  },
});

/* ---------------- SmartPFESIC: a shield formed by a network, with a check mark and filing cards ---------------- */
export const shield = makeFactory({
  anchor: 0.24,
  scale: 0.88,
  build(m, mobile) {
    const k = mobile ? 0.55 : 1;
    const half = (y: number) => (y > 0.3 ? 1.3 - Math.max(0, y - 1.2) * 0.9 : 1.3 * Math.sqrt(Math.max(0, (y + 1.75) / 2.05)));
    const nodes: V3[] = [];
    for (let i = 0, g = 0; i < 2500 * k && g < 90000; g++) {
      const y = -1.75 + m.r() * 3.35;
      const hw = half(y);
      const x = (m.r() * 2 - 1) * hw;
      if (Math.abs(x) > hw) continue;
      const z = 0.4 * (1 - (x / 1.35) ** 2) * (0.6 + 0.4 * ((y + 1.75) / 3.35)) + (m.r() - 0.5) * 0.06;
      const edge = 1 - Math.abs(x) / Math.max(hw, 0.01);
      if (edge < 0.18 && m.r() < 0.4) continue; // keep the rim crisp but not solid
      m.add([x, y, z], edge < 0.12 ? 3 : m.r() < 0.7 ? 0 : 1, 0.55 + m.r() * 0.9, 0.5 + m.r() * 0.7);
      if (nodes.length < 90 * (mobile ? 0.6 : 1) && m.r() < 0.04) nodes.push([x, y, z]);
      i++;
    }
    // bright outline
    for (let i = 0; i < 520 * k; i++) {
      const y = -1.75 + m.r() * 3.35;
      const s = m.r() < 0.5 ? -1 : 1;
      m.add([s * half(y), y, 0.0 + 0.4 * (1 - 1) + (m.r() - 0.5) * 0.04], 3, 1.0, 1.15);
    }
    m.run([-1.3, 1.6, 0], [1.3, 1.6, 0], Math.floor(90 * k), 3, 1.0, 1.1);
    network(m, nodes, 2, 1.0, 0);
    // check mark
    m.run([-0.6, -0.05, 0.46], [-0.18, -0.55, 0.46], Math.floor(110 * k), 3, 1.5, 1.6, 0.03);
    m.run([-0.18, -0.55, 0.46], [0.62, 0.5, 0.46], Math.floor(190 * k), 3, 1.5, 1.6, 0.03);
    // filing cards on both sides, linked to the shield
    const cards: [number, number, number, number][] = [[-3.4, 0.9, 0.2, 1], [-3.2, -0.7, 0.5, 2], [3.4, 0.5, 0.3, 1]];
    cards.forEach(([cx, cy, z, kind], i) => {
      m.rect(cx, cy, z, 1.3, 0.9, Math.floor(200 * k), kind, 0.85);
      m.run([cx - 0.45, cy + 0.12, z], [cx + 0.3, cy + 0.12, z], Math.floor(24 * k), kind, 0.7, 0.8);
      m.run([cx - 0.45, cy - 0.12, z], [cx + 0.1, cy - 0.12, z], Math.floor(18 * k), kind, 0.7, 0.8);
      m.seg([cx + (cx < 0 ? 0.65 : -0.65), cy, z], [cx < 0 ? -1.2 : 1.2, i === 1 ? -0.5 : 0.4, 0.3], 0);
    });
    // slow orbit of nodes round the shield
    for (let i = 0; i < 60 * k; i++) {
      const th = m.r() * TAU;
      m.add([Math.cos(th) * 2.4, Math.sin(th) * 1.9 - 0.1, (m.r() - 0.5) * 0.6], 2, 0.8, 0.7);
    }
    horizon(m, Math.floor(1500 * k));
  },
});

/* ---------------- SmartFA: a field of luminous bars rising to a growth curve ---------------- */
export const bars = makeFactory({
  anchor: 0.24,
  scale: 0.85,
  build(m, mobile) {
    const k = mobile ? 0.55 : 1;
    const hs = [0.7, 1.05, 0.9, 1.45, 1.25, 1.85, 1.6, 2.25, 2.0];
    const base = -1.55;
    const tops: V3[] = [];
    hs.forEach((h, i) => {
      const x = -3.0 + i * 0.75;
      for (let j = 0; j < 150 * k; j++) {
        const y = base + m.r() * h;
        m.add([x + (m.r() - 0.5) * 0.46, y, (m.r() - 0.5) * 0.46], i >= 6 ? 0 : 2, 0.55 + m.r() * 0.8, 0.45 + 0.5 * (y - base) / h);
      }
      // bright top cap
      for (let j = 0; j < 40 * k; j++) {
        const th = m.r() * TAU, r = 0.23 * Math.sqrt(m.r());
        m.add([x + Math.cos(th) * r, base + h, Math.sin(th) * r], 3, 0.9, 1.2);
      }
      m.seg([x, base, 0], [x, base + h, 0], i >= 6 ? 0 : 2);
      tops.push([x, base + h + 0.2, 0]);
    });
    // growth curve over the tops, with points travelling along it
    for (let i = 0; i < tops.length - 1; i++) m.seg(tops[i], tops[i + 1], 3);
    for (let i = 0; i < 420 * k; i++) {
      const t = m.r() * (tops.length - 1);
      const a = tops[Math.floor(t)], b = tops[Math.min(tops.length - 1, Math.floor(t) + 1)];
      const f = t - Math.floor(t);
      m.add([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + 0.02, 0.05], 3, 1.0, 1.1);
    }
    for (let i = 0; i < 26 * k + 8; i++) {
      const x0 = tops[0][0], x1 = tops[tops.length - 1][0];
      m.add([(x0 + x1) / 2, (tops[0][1] + tops[tops.length - 1][1]) / 2, 0.1], 3, 1.5, 1.4, m.r(), [x1 - x0, tops[tops.length - 1][1] - tops[0][1], 0, 0.11]);
    }
    // floor grid
    for (let i = -6; i <= 6; i++) m.seg([i * 0.62, base, -1.3], [i * 0.62, base, 1.3], 1);
    for (let j = -2; j <= 2; j++) m.seg([-3.8, base, j * 0.6], [3.8, base, j * 0.6], 1);
    horizon(m, Math.floor(1400 * k));
  },
});

/* ---------------- SmartPLS: photo frames streaming through a glowing printer slot ---------------- */
export const photos = makeFactory({
  anchor: 0.24,
  scale: 0.9,
  arc: -0.06,
  focus: 1,
  build(m, mobile) {
    const k = mobile ? 0.7 : 1.5;
    const frames = 6;
    const span = 9.0;
    for (let f = 0; f < frames; f++) {
      const phase = f / frames;
      const x0 = 0;
      const w = 1.25, h = 0.9;
      const flow: [number, number, number, number] = [span, 0, 0, 0.055];
      const add = (x: number, y: number, kind: number, size: number, b: number) =>
        m.add([x0 + x, y, 0.2 * Math.sin(f)], kind, size, b, phase, flow);
      // outline
      for (let i = 0; i < 150 * k; i++) {
        const t = m.r() * 4, s = t % 1;
        const side = Math.floor(t);
        const x = side === 0 ? -w / 2 + w * s : side === 1 ? w / 2 : side === 2 ? w / 2 - w * s : -w / 2;
        const y = side === 0 ? -h / 2 : side === 1 ? -h / 2 + h * s : side === 2 ? h / 2 : h / 2 - h * s;
        add(x, y, 3, 0.9, 1.0);
      }
      // picture area: horizon gradient (sky -> land) with a warm sun
      for (let i = 0; i < 260 * k; i++) {
        const x = (m.r() - 0.5) * (w - 0.18), y = (m.r() - 0.5) * (h - 0.18);
        const sky = y > -0.05;
        add(x, y, sky ? 1 : 0, 0.6, sky ? 0.55 : 0.7);
      }
      for (let i = 0; i < 26 * k; i++) {
        const th = m.r() * TAU, r = 0.1 * Math.sqrt(m.r());
        add(0.25 + Math.cos(th) * r, 0.12 + Math.sin(th) * r, 4, 0.8, 1.3);
      }
    }
    // printer slot the frames pass through
    m.run([0, -1.1, 0.1], [0, 1.1, 0.1], Math.floor(120 * k), 3, 1.1, 1.3, 0.02);
    m.run([-0.9, -1.2, 0.1], [0.9, -1.2, 0.1], Math.floor(60 * k), 2, 1.0, 1.0);
    m.run([-0.9, 1.2, 0.1], [0.9, 1.2, 0.1], Math.floor(60 * k), 2, 1.0, 1.0);
    m.seg([-0.9, -1.2, 0.1], [-0.9, 1.2, 0.1], 2);
    m.seg([0.9, -1.2, 0.1], [0.9, 1.2, 0.1], 2);
    // guide rails
    m.seg([-4.6, -0.75, 0], [4.6, -0.75, 0], 1);
    m.seg([-4.6, 0.75, 0], [4.6, 0.75, 0], 1);
    horizon(m, Math.floor(1400 * k));
  },
});
