"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { canRun3D } from "@/lib/gpu";
import { sceneFor, type SceneId } from "./scenes/registry";
import SceneCanvas from "./scenes/SceneCanvas";

// The Earth is the signature of the whole site (home and the general pages). Product pages load their own product scene (components/scenes).
const PlanetScene = dynamic(() => import("./PlanetScene"), { ssr: false });
const noop = () => () => {};

/**
 * Fixed background behind every page.
 *  - Home: the realistic Earth.
 *  - Every other route: a purpose-built scene (products, services, about, ...), loaded only for that route.
 *  - No WebGL / reduced motion / weak device: a static gradient tinted in the page's colour.
 * Scene code is fetched only after the page has loaded and the browser is idle, so it never delays first paint.
 */
export default function SpaceBackdrop() {
  const ok = useSyncExternalStore(noop, canRun3D, () => false);
  const [go, setGo] = useState(false);
  const info = sceneFor(usePathname());

  // Keep the previous scene on screen for a moment so the change cross-fades.
  const [st, setSt] = useState<{ cur: SceneId; prev: SceneId | null }>({ cur: info.id, prev: null });
  if (st.cur !== info.id) setSt({ cur: info.id, prev: st.cur });
  useEffect(() => {
    if (!st.prev) return;
    const t = window.setTimeout(() => setSt((s) => ({ ...s, prev: null })), 1000);
    return () => window.clearTimeout(t);
  }, [st.prev]);

  useEffect(() => {
    if (!ok) return;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
        .requestIdleCallback;
      if (idle) idle(() => !cancelled && setGo(true), { timeout: 2000 });
      else window.setTimeout(() => !cancelled && setGo(true), 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
  }, [ok]);

  const ids = st.prev ? [st.prev, st.cur] : [st.cur];
  const [v0, v1, v2] = info.veil;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `radial-gradient(60% 45% at 50% 105%, rgba(${info.tint},0.35), transparent 70%), radial-gradient(40% 30% at 85% 5%, rgba(${info.tint},0.14), transparent 70%), #040a1e`,
          transition: "background 0.6s ease",
        }}
      />
      {ok && go &&
        ids.map((id) => (
          <div
            key={id}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700"
            style={{ opacity: id === st.cur ? 1 : 0 }}
          >
            {id === "earth" ? <PlanetScene pose={info.pose ?? "home"} /> : <SceneCanvas id={id} />}
          </div>
        ))}
      {/* Readability veil: keeps bright parts of a scene from washing out text */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 max-md:opacity-60"
        style={{
          background: `linear-gradient(180deg, rgba(4,10,30,${v0}) 0%, rgba(4,10,30,${v1}) 50%, rgba(4,10,30,${v2}) 100%)`,
          transition: "background 0.6s ease",
        }}
      />
      {/* Centre focus: darkens only the middle, where text sits */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 max-md:opacity-60"
        style={{
          background: `radial-gradient(ellipse 62% 58% at 50% 48%, rgba(4,10,30,${info.focus}) 0%, rgba(4,10,30,${info.focus * 0.6}) 55%, transparent 100%)`,
          transition: "background 0.6s ease",
        }}
      />
    </>
  );
}
