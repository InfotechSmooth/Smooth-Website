"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import ProblemSolution from "./ProblemSolution";

/**
 * Four-beat click-through carousel (arrows, step list, swipe, keyboard, pause control): each beat pairs one real pain point with how
 * SmartPayroll answers it. It is a true sequence (the payroll month), so the
 * step rail is meaningful. Reduced-motion users get the static comparison.
 */
const beats = [
  {
    stage: "Calculate",
    problem: "Salaries calculated by hand in Excel, every single month",
    answer: "One-click payroll for your entire team, with pay heads configured once",
  },
  {
    stage: "File",
    problem: "PF, ESIC and TDS deadlines tracked on sticky notes — and sometimes missed",
    answer: "Statutory contributions auto-calculated, with filing reminders before deadlines",
  },
  {
    stage: "Pay",
    problem: "Payslips emailed one by one, and HR fields the same questions on repeat",
    answer: "Employees pull their own payslips and leave balances from a self-service portal",
  },
  {
    stage: "Review",
    problem: "No visibility into payroll cost or compliance status until month-end",
    answer: "Live dashboards show payroll cost, attendance and compliance status any day of the month",
  },
];

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}


/** Small per-step illustrations. Keyed by step so they replay each time the step changes. */
const ease = [0.22, 1, 0.36, 1] as const;

function CalculateVisual() {
  const rows = [0.62, 0.8, 0.5, 0.72, 0.58];
  return (
    <div className="space-y-2.5">
      {rows.map((w, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-500 to-emerald-400"
              initial={{ width: 0 }}
              animate={{ width: `${w * 100}%` }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
            />
          </div>
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + i * 0.12, duration: 0.25 }}
            className="text-emerald-400"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </div>
      ))}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.4 }}
        className="pt-1 text-sm font-medium text-emerald-300"
      >
        Payroll processed
      </motion.p>
    </div>
  );
}

function FileVisual() {
  const items = ["PF", "ESIC", "TDS"];
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((label, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.35, duration: 0.45, ease }}
          className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.05] px-4 py-3"
        >
          <span className="font-heading text-base font-bold tracking-tight text-white">{label}</span>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 + i * 0.35, type: "spring", stiffness: 380, damping: 18 }}
            className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/25 text-emerald-300"
          >
            <Check className="h-3 w-3" aria-hidden="true" />
          </motion.span>
        </motion.div>
      ))}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.4 }}
        className="basis-full text-sm font-medium text-emerald-300"
      >
        Ready to file, ahead of the deadline
      </motion.p>
    </div>
  );
}

function PayVisual() {
  return (
    <div className="relative h-36 max-w-sm">
      {[2, 1, 0].map((n) => (
        <motion.div
          key={n}
          initial={{ opacity: 0, x: -30, y: 12 }}
          animate={{ opacity: 1 - n * 0.28, x: n * 16, y: n * 8 }}
          transition={{ delay: (2 - n) * 0.18, duration: 0.55, ease }}
          className="absolute inset-0 rounded-xl border border-white/10 bg-[#162036]/90 p-4"
          style={{ zIndex: 3 - n }}
        >
          {n === 0 && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">Payslip</span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9, duration: 0.3 }}
                  className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300"
                >
                  Delivered
                </motion.span>
              </div>
              <div className="mt-4 space-y-2.5">
                {[0.9, 0.7, 0.8, 0.55].map((w, i) => (
                  <motion.div
                    key={i}
                    initial={{ width: 0 }}
                    animate={{ width: `${w * 100}%` }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease }}
                    className="h-1.5 rounded-full bg-white/15"
                  />
                ))}
              </div>
            </>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function ReviewVisual() {
  const bars = [0.35, 0.5, 0.42, 0.68, 0.58, 0.82];
  return (
    <div>
      <div className="flex h-28 items-end gap-3">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h * 100}%` }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.7, ease }}
            className={`w-8 rounded-t-md ${i === bars.length - 1 ? "bg-emerald-400" : "bg-blue-500/70"}`}
          />
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="mt-3 text-sm font-medium text-emerald-300"
      >
        Compliance status: up to date
      </motion.p>
    </div>
  );
}

const visuals = [CalculateVisual, FileVisual, PayVisual, ReviewVisual];

const AUTO_MS = 7000;

export default function ScrollStory() {
  // Server snapshot is false, so hydration matches; the client then switches if needed.
  const reduce = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // pointer/focus is on the carousel
  const touchX = useRef<number | null>(null);
  const n = beats.length;
  const go = (i: number) => setActive(((i % n) + n) % n);

  // Gentle auto-advance; stops while the visitor hovers/focuses it, or after they press Pause.
  useEffect(() => {
    if (reduce || !playing || held) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [active, playing, held, reduce, n]);

  if (reduce) return <ProblemSolution />;

  const V = visuals[active];
  const b = beats[active];

  return (
    <section
      className="surface-navy relative overflow-hidden py-20 lg:py-28"
      aria-roledescription="carousel"
      aria-label="From spreadsheet payroll to something you can trust"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50% 50% at 80% 50%, rgba(37,99,235,0.22), transparent 70%)" }}
      />
      <div className="container-page relative grid w-full gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
        <div>
          <p className="eyebrow eyebrow-invert">From spreadsheet payroll to something you can trust</p>
          <ol className="mt-8 space-y-2">
            {beats.map((beat, i) => (
              <li key={beat.stage}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === active ? "step" : undefined}
                  aria-label={`Step ${i + 1} of ${n}: ${beat.stage}`}
                  className="group flex items-center gap-4 rounded-md py-1 text-left"
                >
                  <span
                    className={`h-px transition-all duration-500 ${i === active ? "w-12 bg-emerald-400" : "w-6 bg-white/25 group-hover:w-9"}`}
                  />
                  <span
                    className={`font-heading text-2xl font-bold tracking-tight transition-colors duration-500 sm:text-4xl ${
                      i === active ? "text-white" : "text-white/60 group-hover:text-white/85"
                    }`}
                  >
                    {beat.stage}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous step"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-white/40"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next step"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-white/40"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="ml-2 flex items-center gap-2" aria-hidden="true">
              {beats.map((beat, i) => (
                <span
                  key={beat.stage}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-emerald-400" : "w-1.5 bg-white/25"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause automatic advance" : "Resume automatic advance"}
              className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-white/40"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          className="relative min-h-[26rem] touch-pan-y select-none"
          aria-live={playing ? "off" : "polite"}
          onPointerDown={(e) => {
            touchX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (touchX.current === null) return;
            const dx = e.clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
          }}
          onPointerCancel={() => {
            touchX.current = null;
          }}
        >
          <motion.div
            key={b.stage}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0 flex flex-col justify-center gap-6"
            role="group"
            aria-roledescription="slide"
            aria-label={`${active + 1} of ${n}`}
          >
            <div className="flex items-start gap-3 text-slate-400">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/10">
                <X className="h-3 w-3" aria-hidden="true" />
              </span>
              <p className="text-base line-through decoration-white/30 sm:text-lg">{b.problem}</p>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/20">
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              </span>
              <p className="font-heading text-xl font-bold leading-snug tracking-tight text-white sm:text-3xl">{b.answer}</p>
            </div>
            <div className="px-1">
              <V />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
