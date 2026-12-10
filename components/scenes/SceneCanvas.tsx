"use client";

import { useEffect, useRef } from "react";
import { loaders, type SceneId } from "./registry";

/**
 * One small runtime shared by every page scene (everything except the home planet).
 * It owns the renderer, the render loop and clean-up, so scene files only describe objects.
 *  - loads three + the scene chunk lazily
 *  - pauses in hidden tabs, caps the frame rate (30fps on phones), lowers resolution if frames are slow
 *  - smooths scroll progress and pointer position for the scene
 *  - disposes every geometry, material, texture and the GL context on unmount
 */
export default function SceneCanvas({ id }: { id: Exclude<SceneId, "earth"> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [THREE, mod] = await Promise.all([import("three"), loaders[id]()]);
      if (disposed) return;

      const mobile = window.innerWidth < 900 || window.matchMedia("(pointer: coarse)").matches;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
      const dprMax = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5);
      let dpr = dprMax;
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.shadowMap.enabled = false;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      scene.name = `smooth-infotech:${id}`;
      scene.fog = new THREE.FogExp2(0x040a1e, 0.012); // depth cue: far objects sink into the page colour
      const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 120);
      camera.position.set(0, 0, 9);
      scene.add(camera);

      let inst: ReturnType<typeof mod.default>;
      try {
        inst = mod.default({ scene, camera, mobile, renderer });
      } catch (err) {
        console.warn("[scene] could not build", id, err);
        renderer.dispose();
        return;
      }

      let p = 0;
      let pTarget = 0;
      let mx = 0, my = 0, mxT = 0, myT = 0;
      const readScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        pTarget = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      };
      const onMove = (e: PointerEvent) => {
        mxT = (e.clientX / window.innerWidth) * 2 - 1;
        myT = (e.clientY / window.innerHeight) * 2 - 1;
      };
      const onResize = () => {
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        camera.aspect = window.innerWidth / window.innerHeight;
        // Keep the scene framed on narrow screens by widening the field of view.
        camera.fov = window.innerWidth < 900 ? 56 : 42;
        camera.updateProjectionMatrix();
        const W = window.innerWidth, H = window.innerHeight;
        if (inst.anchor && W >= 1024) camera.setViewOffset(W, H, -W * inst.anchor, 0, W, H);
        else camera.clearViewOffset();
        readScroll();
      };
      const onActivate = () => inst.trigger?.();
      window.addEventListener("product-sculpture-activate", onActivate);
      onResize();
      window.addEventListener("scroll", readScroll, { passive: true });
      window.addEventListener("resize", onResize);
      window.addEventListener("pointermove", onMove, { passive: true });

      const onLost = (e: Event) => {
        e.preventDefault();
        canvas.style.opacity = "0";
      };
      canvas.addEventListener("webglcontextlost", onLost);

      const minDt = mobile ? 1000 / 30 : 1000 / 45;
      let raf = 0;
      let last = performance.now();
      let acc = 0;
      let frames = 0;
      let t = 0;
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (document.hidden) {
          last = now;
          return;
        }
        const ms = now - last;
        if (ms < minDt - 1) return;
        last = now;
        const dt = Math.min(ms / 1000, 0.1);
        t += dt;
        p += (pTarget - p) * Math.min(1, dt * 4);
        mx += (mxT - mx) * Math.min(1, dt * 3);
        my += (myT - my) * Math.min(1, dt * 3);
        inst.update(t, dt, p, mx, my);
        renderer.render(scene, camera);

        // Adaptive resolution: if frames are slow, render fewer pixels.
        acc += ms;
        if (++frames === 30) {
          const avg = acc / frames;
          if (avg > (mobile ? 45 : 30) && dpr > Math.min(1, dprMax)) {
            dpr = Math.max(Math.min(1, dprMax), dpr * 0.85);
            renderer.setPixelRatio(dpr);
            renderer.setSize(window.innerWidth, window.innerHeight, false);
          }
          acc = 0;
          frames = 0;
        }
      };
      raf = requestAnimationFrame(loop);
      requestAnimationFrame(() => (canvas.style.opacity = "1"));

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("product-sculpture-activate", onActivate);
        window.removeEventListener("scroll", readScroll);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("webglcontextlost", onLost);
        scene.traverse((o) => {
          const m = o as import("three").Mesh;
          m.geometry?.dispose?.();
          const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
          for (const mat of mats) {
            (mat as import("three").MeshBasicMaterial).map?.dispose?.();
            mat.dispose();
          }
        });
        (scene.environment as import("three").Texture | null)?.dispose();
        scene.traverse((o) => {
          const l = o as import("three").DirectionalLight;
          l.shadow?.map?.dispose();
        });
        renderer.dispose();
        renderer.forceContextLoss();
      };
      if (disposed) cleanup();
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [id]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      style={{ opacity: 0, transition: "opacity 0.9s ease" }}
    />
  );
}
