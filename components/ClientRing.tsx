"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { canRun3D } from "@/lib/gpu";

export type RingClient = { slug: string; name: string; extension?: "png" | "webp" };

const probe = canRun3D;
const noopSubscribe = () => () => {};

/**
 * Shows a 3D ring of logo cards when the browser can do it, otherwise the plain
 * marquee passed as children.
 */
export default function ClientRing({ clients, children }: { clients: RingClient[]; children: ReactNode }) {
  const canRing = useSyncExternalStore(noopSubscribe, probe, () => false);
  if (!canRing) return <>{children}</>;
  return <Ring clients={clients} />;
}

type Api = { go: (delta: number) => void };

function Ring({ clients }: { clients: RingClient[] }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const [focused, setFocused] = useState(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};
    let waitIo: IntersectionObserver | null = null;

    (async () => {
      // Do nothing until the ring is close to the screen: this keeps three.js and ~2.5 MB of logo
      // images out of the homepage's initial load (the ring sits well below the first screen).
      await new Promise<void>((resolve) => {
        waitIo = new IntersectionObserver(
          ([en]) => {
            if (en.isIntersecting) {
              waitIo?.disconnect();
              resolve();
            }
          },
          { rootMargin: "300px 0px" },
        );
        waitIo.observe(mount);
      });
      if (disposed) return;
      const THREE = await import("three");
      if (disposed) return;

      const N = clients.length;
      const step = (Math.PI * 2) / N;
      const CARD_W = 2.2;
      const CARD_H = 1.35;
      const R = (N * (CARD_W + 0.45)) / (Math.PI * 2);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      const canvas = renderer.domElement;
      canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab";
      mount.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      const group = new THREE.Group();
      scene.add(group);

      const vert = `
        uniform float uBend;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          if (abs(uBend) > 0.0001) {
            float a = p.x * uBend;
            p.z -= (1.0 - cos(a)) / uBend;
            p.x = sin(a) / uBend;
          }
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`;
      const frag = `
        uniform sampler2D uMap;
        uniform float uFocus;
        varying vec2 vUv;
        void main() {
          vec4 c = texture2D(uMap, vUv);
          float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
          vec3 grey = vec3(l) * 0.94;
          gl_FragColor = vec4(mix(grey, c.rgb, uFocus), c.a);
          #include <colorspace_fragment>
        }`;

      type Card = { mesh: InstanceType<typeof THREE.Mesh>; mat: InstanceType<typeof THREE.ShaderMaterial>; focus: number };
      const cards: Card[] = [];
      const geo = new THREE.PlaneGeometry(CARD_W, CARD_H, 32, 1);
      const textures: InstanceType<typeof THREE.CanvasTexture>[] = [];

      clients.forEach((client, i) => {
        const cv = document.createElement("canvas");
        cv.width = 512;
        cv.height = 314;
        const ctx = cv.getContext("2d")!;
        const paint = (img?: HTMLImageElement) => {
          ctx.clearRect(0, 0, cv.width, cv.height);
          const r = 26;
          ctx.beginPath();
          ctx.roundRect(2, 2, cv.width - 4, cv.height - 4, r);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = "#e2e8f0";
          ctx.stroke();
          if (img) {
            const maxW = cv.width * 0.7;
            const maxH = cv.height * 0.55;
            const s = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
            const w = img.naturalWidth * s;
            const h = img.naturalHeight * s;
            ctx.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
          }
        };
        paint();
        const tex = new THREE.CanvasTexture(cv);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        textures.push(tex);

        const img = new Image();
        img.onload = () => {
          paint(img);
          tex.needsUpdate = true;
        };
        img.src = `/client-logos/${client.slug}.${client.extension ?? "png"}`;

        const mat = new THREE.ShaderMaterial({
          uniforms: { uMap: { value: tex }, uBend: { value: 1 / R }, uFocus: { value: 0 } },
          vertexShader: vert,
          fragmentShader: frag,
          transparent: true,
          side: THREE.FrontSide,
        });
        const mesh = new THREE.Mesh(geo, mat);
        const th = i * step;
        mesh.position.set(Math.sin(th) * R, 0, Math.cos(th) * R);
        mesh.rotation.y = th;
        group.add(mesh);
        cards.push({ mesh, mat, focus: 0 });
      });

      /* ---------- layout ---------- */
      const resize = () => {
        const w = mount.clientWidth || 1;
        const h = mount.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const visibleWidth = camera.aspect > 1.6 ? 11.5 : camera.aspect > 1 ? 8 : 5;
        const d = visibleWidth / (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect);
        camera.position.set(0, 0.55, R + d);
        camera.lookAt(0, 0, R);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      /* ---------- motion state ---------- */
      let rot = 0;
      let vel = 0;
      let target: number | null = null;
      let dragging = false;
      let lastX = 0;
      let downX = 0;
      let moved = 0;
      let lastIdx = -1;

      const frontIndex = () => (((Math.round(-rot / step) % N) + N) % N);
      const aimAt = (index: number) => {
        const t = -index * step;
        target = t + Math.PI * 2 * Math.round((rot - t) / (Math.PI * 2));
        vel = 0;
      };

      api.current = {
        go: (delta) => aimAt((((frontIndex() + delta) % N) + N) % N),
      };

      const onDown = (e: PointerEvent) => {
        dragging = true;
        moved = 0;
        lastX = downX = e.clientX;
        target = null;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "grabbing";
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        moved = Math.max(moved, Math.abs(e.clientX - downX));
        const k = 0.0065;
        rot += dx * k;
        vel = dx * k;
      };
      const raycaster = new THREE.Raycaster();
      const onUp = (e: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        canvas.style.cursor = "grab";
        if (moved < 6) {
          const rect = canvas.getBoundingClientRect();
          const ndc = new THREE.Vector2(
            ((e.clientX - rect.left) / rect.width) * 2 - 1,
            -((e.clientY - rect.top) / rect.height) * 2 + 1,
          );
          raycaster.setFromCamera(ndc, camera);
          const hit = raycaster.intersectObjects(cards.map((c) => c.mesh))[0];
          if (hit) aimAt(cards.findIndex((c) => c.mesh === hit.object));
        }
      };
      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointercancel", onUp);

      /* ---------- loop (only while on screen) ---------- */
      let raf = 0;
      let visible = true;
      const io = new IntersectionObserver(([en]) => {
        visible = en.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      });
      io.observe(mount);

      const tick = () => {
        raf = 0;
        if (disposed || !visible) return;

        if (!dragging) {
          if (target === null) {
            rot += vel;
            vel *= 0.94;
            if (Math.abs(vel) < 0.0006) aimAt(frontIndex());
          } else {
            rot += (target - rot) * 0.1;
            if (Math.abs(target - rot) < 0.0004) rot = target;
          }
        } else {
          vel *= 0.8;
        }

        group.rotation.y = rot;

        const f = frontIndex();
        if (f !== lastIdx) {
          lastIdx = f;
          setFocused(f);
        }
        const bendExtra = Math.max(-0.07, Math.min(0.07, vel)) * 9;
        cards.forEach((c, i) => {
          const goal = i === f ? 1 : 0;
          c.focus += (goal - c.focus) * 0.12;
          c.mat.uniforms.uFocus.value = 0.12 + c.focus * 0.88;
          const s = 1 + c.focus * 0.22;
          c.mesh.scale.set(s, s, 1);
          const th = i * step;
          const rr = R + c.focus * 0.45;
          c.mesh.position.set(Math.sin(th) * rr, 0, Math.cos(th) * rr);
          c.mat.uniforms.uBend.value += (1 / R + bendExtra - c.mat.uniforms.uBend.value) * 0.25;
        });

        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        canvas.removeEventListener("pointerdown", onDown);
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerup", onUp);
        canvas.removeEventListener("pointercancel", onUp);
        geo.dispose();
        cards.forEach((c) => c.mat.dispose());
        textures.forEach((t) => t.dispose());
        renderer.dispose();
        canvas.remove();
        api.current = null;
      };
    })();

    return () => {
      disposed = true;
      waitIo?.disconnect();
      cleanup();
    };
  }, [clients]);

  return (
    <div>
      <p className="text-center text-xs font-semibold text-slate-600">Trusted by businesses across industries</p>
      <div
        ref={mountRef}
        className="mt-4 h-[17rem] w-full sm:h-[21rem]"
        role="group"
        aria-label="Client logos. Drag to rotate, or use the buttons."
      />
      <div className="mt-2 flex min-w-0 items-center justify-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={() => api.current?.go(-1)}
          aria-label="Previous client"
          className="shrink-0 rounded-full border border-slate-200 p-2 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="min-w-0 flex-1 max-w-[14rem] break-words text-center text-sm font-medium text-slate-800 sm:min-w-[14rem] sm:flex-none sm:max-w-none" aria-live="polite">
          {clients[focused]?.name}
        </p>
        <button
          type="button"
          onClick={() => api.current?.go(1)}
          aria-label="Next client"
          className="shrink-0 rounded-full border border-slate-200 p-2 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
