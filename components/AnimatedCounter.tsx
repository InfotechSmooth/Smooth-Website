"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";

/**
 * Animates the leading number inside a stat string (e.g. "500+", "1,00,000+",
 * "99.9%", "15+") counting up from 0 when it scrolls into view, then renders
 * the original string's prefix/suffix formatting untouched.
 */
export default function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  // Visitors who prefer reduced motion see the final number straight away.
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(() => formatFallback(value));

  const match = value.match(/[\d,]+(\.\d+)?/);
  const numericStr = match ? match[0] : null;
  const target = numericStr ? parseFloat(numericStr.replace(/,/g, "")) : null;
  const prefix = numericStr ? value.slice(0, value.indexOf(numericStr)) : "";
  const suffix = numericStr ? value.slice(value.indexOf(numericStr) + numericStr.length) : "";
  const decimals = numericStr && numericStr.includes(".") ? numericStr.split(".")[1].length : 0;
  const hasIndianGrouping = /\d,\d{2},/.test(numericStr ?? "");

  useEffect(() => {
    if (!isInView || target === null || reduceMotion) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        const num = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString();
        setDisplay(`${prefix}${formatNumber(num, hasIndianGrouping)}${suffix}`);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, target, reduceMotion]);

  return (
    <motion.span ref={ref}>
      {target === null || reduceMotion ? value : display}
    </motion.span>
  );
}

function formatFallback(value: string) {
  return value;
}

function formatNumber(numStr: string, indian: boolean) {
  const [intPart, decPart] = numStr.split(".");
  let grouped: string;
  if (indian) {
    // Indian numbering: last 3 digits, then groups of 2
    const last3 = intPart.slice(-3);
    const rest = intPart.slice(0, -3);
    grouped = rest
      ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3
      : last3;
  } else {
    grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  return decPart ? `${grouped}.${decPart}` : grouped;
}
