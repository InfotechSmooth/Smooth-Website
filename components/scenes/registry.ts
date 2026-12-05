import type { Factory } from "./kit";

/**
 * Route-based scene loading: each scene is its own chunk, fetched only when its page is visited.
 * ("earth" is the home page's planet and lives in components/PlanetScene.tsx.)
 */
export type SceneId =
  | "earth" | "payrollCloud" | "payrollDesktop" | "compliance" | "accounting" | "photolab";

type Loader = () => Promise<{ default: Factory }>;
export const loaders: Record<Exclude<SceneId, "earth">, Loader> = {
  payrollCloud: () => import("./motifs").then((m) => ({ default: m.cloud })),
  payrollDesktop: () => import("./motifs").then((m) => ({ default: m.desktop })),
  compliance: () => import("./motifs").then((m) => ({ default: m.shield })),
  accounting: () => import("./motifs").then((m) => ({ default: m.bars })),
  photolab: () => import("./motifs").then((m) => ({ default: m.photos })),
};

export type SceneInfo = {
  id: SceneId;
  /** Brand colour for the no-WebGL fallback glow, so each page keeps its identity without 3D. */
  tint: string;
  /** Readability veil opacity: top / middle / bottom. */
  veil: [number, number, number];
  /** Extra darkening in the middle of the screen, where text sits, so the scene stays lively at the edges. */
  focus: number;
  /** Earth camera pose (only for id "earth"). */
  pose?: "home" | "horizon" | "left" | "right";
};

const PRODUCT: Record<string, SceneInfo> = {
  "smartpayroll-cloud": { id: "payrollCloud", tint: "58,140,255", veil: [0.2, 0.24, 0.36], focus: 0.18 },
  "smartpayroll-desktop": { id: "payrollDesktop", tint: "122,134,255", veil: [0.2, 0.24, 0.36], focus: 0.18 },
  smartpfesic: { id: "compliance", tint: "52,211,153", veil: [0.2, 0.24, 0.36], focus: 0.18 },
  smartfa: { id: "accounting", tint: "74,144,255", veil: [0.2, 0.24, 0.36], focus: 0.18 },
  smartpls: { id: "photolab", tint: "255,180,110", veil: [0.2, 0.24, 0.36], focus: 0.18 },
};
const earth = (pose: "horizon" | "left" | "right", tint: string, veil: [number, number, number] = [0.28, 0.42, 0.52], focus = 0.3): SceneInfo => ({ id: "earth", tint, veil, focus, pose });

export function sceneFor(pathname: string): SceneInfo {
  if (pathname === "/") return { id: "earth", tint: "58,108,255", veil: [0.4, 0.26, 0.4], focus: 0.32, pose: "home" };
  const m = pathname.match(/^\/products\/([^/]+)/);
  if (m && PRODUCT[m[1]]) return PRODUCT[m[1]];
  if (pathname.startsWith("/products")) return earth("horizon", "58,140,255", [0.24, 0.4, 0.52], 0.4);
  if (pathname.startsWith("/services")) return earth("horizon", "58,140,255", [0.28, 0.42, 0.52], 0.4);
  if (pathname.startsWith("/about")) return earth("left", "52,211,153");
  if (pathname.startsWith("/resources")) return earth("right", "58,140,255", [0.4, 0.4, 0.5], 0.4);
  if (pathname.startsWith("/careers")) return earth("left", "52,211,153");
  if (pathname.startsWith("/contact")) return earth("horizon", "58,140,255", [0.4, 0.4, 0.5], 0.45);
  if (pathname.startsWith("/integrations")) return earth("horizon", "58,140,255", [0.28, 0.42, 0.52], 0.4);
  if (pathname.startsWith("/security")) return earth("horizon", "52,211,153", [0.3, 0.46, 0.56], 0.5);
  return earth("right", "58,108,255", [0.5, 0.5, 0.55], 0.35);
}
