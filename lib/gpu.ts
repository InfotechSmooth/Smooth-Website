/**
 * One shared check for "can this browser run the 3D scenes properly?"
 * True only when WebGL exists, it is a real GPU (not a software renderer),
 * and the visitor has not asked for reduced motion. Result is cached.
 */
let cached: boolean | null = null;

export function canRun3D(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (cached !== null) return cached;
  // Skip the heavy scene on weak devices and slow or data-saving connections.
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.deviceMemory && nav.deviceMemory <= 2) return (cached = false);
  if (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) return (cached = false);
  if (nav.connection?.saveData || /^(slow-2g|2g|3g)$/.test(nav.connection?.effectiveType ?? "")) return (cached = false);
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return (cached = false);
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    cached = !/swiftshader|llvmpipe|software/i.test(name);
  } catch {
    cached = false;
  }
  return cached;
}
