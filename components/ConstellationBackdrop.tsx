"use client";

import { useEffect, useRef } from "react";

type NodePoint = { x: number; y: number; phase: number; speed: number; depth: number };

// A single capped-DPR 2D canvas for all routes: no WebGL/Three.js scene setup.
export default function ConstellationBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    let width = 0, height = 0, frame = 0, last = 0, start = 0;
    let active = false;
    let nodes: NodePoint[] = [];
    const pointer = { x: -1000, y: -1000 };
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Deterministic jittered grid: editorial spacing instead of random clumps.
      const count = width < 680 ? 34 : Math.min(96, Math.round(width * height / 15000));
      const cols = Math.ceil(Math.sqrt(count * width / Math.max(1, height)));
      const rows = Math.ceil(count / cols);
      nodes = Array.from({ length: count }, (_, i) => {
        const hash = (n: number) => { const v = Math.sin(n * 123.456 + 1.7) * 43758.5453; return v - Math.floor(v); };
        return {
          x: (i % cols + 0.14 + hash(i * 4 + 1) * 0.72) / cols * width,
          y: (Math.floor(i / cols) + 0.14 + hash(i * 4 + 2) * 0.72) / rows * height,
          phase: hash(i * 4 + 3) * Math.PI * 2,
          speed: 0.10 + hash(i * 4 + 4) * 0.12,
          depth: 0.4 + hash(i * 6 + 11) * 0.6,
        };
      });
      draw(reduced.matches ? 0 : performance.now() / 1000 - start);
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const reach = width < 680 ? 115 : 175;
      const points = nodes.map(n => {
        const x = n.x + Math.sin(t * n.speed + n.phase) * 17 * n.depth;
        const y = n.y + Math.cos(t * n.speed * 0.8 + n.phase) * 20 * n.depth;
        const glow = fine.matches ? Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 170) : 0;
        // A quiet left side for copy, defined right-side cluster for the hero.
        const density = 0.30 + 0.70 * Math.min(1, Math.max(0, (x / Math.max(width, 1) - 0.22) * 1.6));
        return { x, y, glow, density, depth: n.depth };
      });
      ctx.lineWidth = 0.7;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d >= reach) continue;
          const opacity = (1 - d / reach) * (0.26 * Math.min(a.density, b.density) + Math.max(a.glow, b.glow) * 0.58);
          ctx.strokeStyle = `rgba(49,46,129,${opacity})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(49,46,129,${Math.min(0.94, 0.42 * a.density + 0.52 * a.glow)})`;
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.4 + a.depth * 0.9 + a.glow * 1.05, 0, Math.PI * 2); ctx.fill();
      }
    };
    const loop = (now: number) => {
      frame = 0;
      if (!active || document.hidden || reduced.matches) return;
      if (now - last >= 33) { last = now; draw(now / 1000 - start); }
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (document.hidden || reduced.matches) { draw(0); return; }
      frame = requestAnimationFrame(loop);
    };
    const move = (event: PointerEvent) => { pointer.x = event.clientX; pointer.y = event.clientY; };
    const leave = () => { pointer.x = pointer.y = -1000; };
    start = performance.now() / 1000;
    active = true;
    resize(); sync();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      active = false; cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync); reduced.removeEventListener("change", sync);
    };
  }, []);
  return <div className="constellation-backdrop" aria-hidden="true"><canvas ref={ref} /></div>;
}
