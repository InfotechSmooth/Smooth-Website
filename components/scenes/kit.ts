import type * as THREE from "three";

/** Shared types for the page scenes (see SceneCanvas.tsx for the runtime and particles.ts / motifs.ts for the scenes). */
export type Ctx = { scene: THREE.Scene; camera: THREE.PerspectiveCamera; mobile: boolean; renderer: THREE.WebGLRenderer };
export type SceneInstance = {
  update(t: number, dt: number, p: number, mx: number, my: number): void;
  /** Fraction of the screen width to shift the whole scene to the right on wide screens (clears room for hero text). */
  anchor?: number;
  trigger?(): void;
};
export type Factory = (c: Ctx) => SceneInstance;
