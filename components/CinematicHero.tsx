"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const facts = [
  "15+ years serving businesses across India",
  "In-house support team, not outsourced call centres",
  "Cloud and on-premise deployment options",
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 0.7, 0.2, 1] as const },
});

/**
 * Hero copy only: the planet itself is the site-wide background (SpaceBackdrop).
 * A top scrim keeps the headline readable while the globe shows through below.
 */
export default function CinematicHero() {
  return (
    <section
      className="relative flex min-h-[100svh] flex-col"
      style={{
        background:
          "radial-gradient(125% 62% at 50% -10%, rgba(4,10,30,0.88) 0%, rgba(4,10,30,0.4) 46%, transparent 70%)",
      }}
    >
      <div className="container-page flex flex-1 flex-col items-center justify-center pb-10 pt-28 text-center lg:-translate-y-[17vh] lg:pt-32">
        <motion.p {...rise(0.06)} className="eyebrow eyebrow-invert">
          About Smooth Infotech
        </motion.p>
        {/* The headline is visible from the first paint (it only slides up), so it is never an invisible LCP element. */}
        <motion.h1
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-4xl font-heading text-[2rem] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[3.1rem]"
        >
          A Mumbai-based technology company trusted by 500+ businesses across India
        </motion.h1>
        <motion.p {...rise(0.18)} className="mt-5 max-w-3xl text-base leading-relaxed text-[#e8eefb] [text-shadow:0_1px_24px_rgba(0,0,0,0.9)] lg:text-[1.05rem]">
          For over 15 years, Smooth Infotech has built payroll, HR, compliance and accounting software for Indian
          businesses — backed by real, in-house support and a track record of reliability.
        </motion.p>
        <motion.div {...rise(0.3)} className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/about" className="btn-primary">About Us</Link>
          <Link href="/products" className="btn-secondary">Explore Our Products</Link>
        </motion.div>
      </div>

      <motion.ul
        {...rise(0.45)}
        className="container-page grid w-full gap-x-8 gap-y-3 py-6 text-sm text-slate-300 max-sm:pr-20 sm:grid-cols-3"
      >
        {facts.map((f) => (
          <li key={f} className="flex items-start justify-center gap-2 sm:justify-start">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            {f}
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
