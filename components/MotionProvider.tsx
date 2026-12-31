"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Site-wide motion setting. `reducedMotion="user"` makes every framer-motion
 * animation (scroll reveals, page transitions, staggered grids) skip its
 * movement for visitors who have "reduce motion" turned on in their operating
 * system, while keeping simple opacity changes. Previously only the CSS logo
 * marquee honoured that preference.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
