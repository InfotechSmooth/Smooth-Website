import type { Factory } from "./kit";

/**
 * Route-based scene loading: each scene is its own chunk, fetched only when its page is visited.
 * ("earth" is the home page's planet and lives in components/PlanetScene.tsx.)
 */
export type SceneId =
  | "earth" | "payrollCloud" | "payrollDesktop" | "compliance" | "accounting" | "photolab";

type Loader = () => Promise<{ default: Factory }>;
export const loaders: Record<Exclude<SceneId, "earth">, Loader> = {
  payrollCloud: () => import("./sculptures").then((m) => ({ default: m.cloud })),
  payrollDesktop: () => import("./sculptures").then((m) => ({ default: m.desktop })),
  compliance: () => import("./sculptures").then((m) => ({ default: m.shield })),
  accounting: () => import("./sculptures").then((m) => ({ default: m.bars })),
  photolab: () => import("./sculptures").then((m) => ({ default: m.photos })),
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
  "smartpayroll-cloud": { id: "payrollCloud", tint: "50,127,219", veil: [0.2, 0.24, 0.36], focus: 0.18 },
  "smartpayroll-desktop": { id: "payrollDesktop", tint: "135,85,205", veil: [0.2, 0.24, 0.36], focus: 0.18 },
  smartpfesic: { id: "compliance", tint: "25,150,110", veil: [0.2, 0.24, 0.36], focus: 0.18 },
  smartfa: { id: "accounting", tint: "201,154,71", veil: [0.2, 0.24, 0.36], focus: 0.18 },
  smartpls: { id: "photolab", tint: "77,183,197", veil: [0.2, 0.24, 0.36], focus: 0.18 },
};
const earth = (pose: "horizon" | "left" | "right", tint: string, veil: [number, number, number] = [0.28, 0.42, 0.52], focus = 0.3): SceneInfo => ({ id: "earth", tint, veil, focus, pose });

export function sceneFor(pathname: string): SceneInfo {
  if (pathname === "/") return { id: "earth", tint: "197,165,114", veil: [0.04, 0.04, 0.12], focus: 0.06, pose: "home" };
  const m = pathname.match(/^\/products\/([^/]+)/);
  if (m && PRODUCT[m[1]]) return PRODUCT[m[1]];
  if (pathname.startsWith("/products")) return earth("horizon", "197,165,114", [0.24, 0.4, 0.52], 0.4);
  if (pathname.startsWith("/services")) return earth("horizon", "197,165,114", [0.28, 0.42, 0.52], 0.4);
  if (pathname.startsWith("/about")) return earth("left", "197,165,114");
  if (pathname.startsWith("/resources")) return earth("right", "197,165,114", [0.4, 0.4, 0.5], 0.4);
  if (pathname.startsWith("/careers")) return earth("left", "197,165,114");
  if (pathname.startsWith("/contact")) return earth("horizon", "197,165,114", [0.4, 0.4, 0.5], 0.45);
  if (pathname.startsWith("/integrations")) return earth("horizon", "197,165,114", [0.28, 0.42, 0.52], 0.4);
  if (pathname.startsWith("/security")) return earth("horizon", "197,165,114", [0.3, 0.46, 0.56], 0.5);
  return earth("right", "197,165,114", [0.5, 0.5, 0.55], 0.35);
}
