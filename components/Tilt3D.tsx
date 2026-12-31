"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Lets a real product screenshot sit "in" the 3D scene: it tilts in perspective as it scrolls
 * through the viewport and settles flat when centred, with a soft glow underneath.
 * With reduced motion it renders flat and still.
 */
export default function Tilt3D({ children, glow = "58,140,255" }: { children: ReactNode; glow?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rx = useSpring(useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [12, 0, 0, -8]), { stiffness: 90, damping: 20 });
  const ry = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [-6, 0, 6]), { stiffness: 90, damping: 20 });
  return (
    <div ref={ref} className="relative" style={{ perspective: 1200, overflowX: "clip" }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-6 inset-x-0 -z-10 rounded-[2rem] blur-2xl"
        style={{ background: `radial-gradient(60% 60% at 50% 55%, rgba(${glow},0.35), transparent 75%)` }}
      />
      <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>{children}</motion.div>
    </div>
  );
}
