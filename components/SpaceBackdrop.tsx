"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { canRun3D } from "@/lib/gpu";
import { sceneFor } from "./scenes/registry";
import SceneCanvas from "./scenes/SceneCanvas";

// The Earth is the signature of the whole site (home and the general pages). Product pages load their own product scene (components/scenes).
const PlanetScene = dynamic(() => import("./PlanetScene"), { ssr: false });
const noop = () => () => {};

/**
 * Fixed background behind every page.
 *  - Home: the realistic Earth.
 *  - Every other route: a purpose-built scene (products, services, about, ...), loaded only for that route.
 *  - No WebGL / reduced motion / weak device: a static gradient tinted in the page's colour.
 * Scene code starts loading right after first paint, so the page appears instantly and the 3D follows.
 */
export default function SpaceBackdrop() {
  const ok = useSyncExternalStore(noop, canRun3D, () => false);
  const [go, setGo] = useState(false);
  const info = sceneFor(usePathname());

  useEffect(() => {
    if (!ok) return;
    // Start right after the first paint (two frames) so the Earth does not wait for the page-load event.
    let cancelled = false;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => !cancelled && setGo(true));
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [ok]);

  const ids = [info.id];
  const [v0, v1, v2] = info.veil;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `${info.id === "earth" ? "radial-gradient(80% 50% at 50% 114%, rgba(197,165,114,0.25) 0%, rgba(128,96,61,0.18) 40%, transparent 68%), " : ""}radial-gradient(60% 45% at 50% 105%, rgba(${info.tint},0.35), transparent 70%), radial-gradient(40% 30% at 85% 5%, rgba(${info.tint},0.14), transparent 70%), #080e19`,
          transition: "background 0.6s ease",
        }}
      />
      {ok && go && info.id === "earth" &&
        ids.map((id) => (
          <div
            key={id}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-150"
            style={{ opacity: 1 }}
          >
            {id === "earth" ? <PlanetScene pose={info.pose ?? "home"} /> : <SceneCanvas id={id} />}
          </div>
        ))}
      {/* Readability veil: keeps bright parts of a scene from washing out text */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 max-md:opacity-100"
        style={{
          background: `linear-gradient(180deg, rgba(8,14,25,${v0}) 0%, rgba(8,14,25,${v1}) 50%, rgba(8,14,25,${v2}) 100%)`,
          transition: "background 0.6s ease",
        }}
      />
      {/* Small screens: text covers most of the view, so the Earth gets an extra soft shade there */}
      {info.id === "earth" && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[rgba(8,14,25,0.22)] md:hidden" />
      )}
      {/* Centre focus: darkens only the middle, where text sits */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 max-md:opacity-100"
        style={{
          background: `radial-gradient(ellipse 62% 58% at 50% 48%, rgba(8,14,25,${info.focus}) 0%, rgba(8,14,25,${info.focus * 0.6}) 55%, transparent 100%)`,
          transition: "background 0.6s ease",
        }}
      />
    </>
  );
}
