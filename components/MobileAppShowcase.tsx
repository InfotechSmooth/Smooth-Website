"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const screens = [
  {
    src: "/product-screenshots/mobile-app/dashboard.jpg",
    title: "Dashboard",
    text: "Leave and loan balances, announcements and the birthday list in one view.",
    alt: "SmartPayroll mobile app dashboard with leave and loan balances",
  },
  {
    src: "/product-screenshots/mobile-app/punch-attendance.jpg",
    title: "Punch attendance",
    text: "Employees punch in and out, with their location shown on a map.",
    alt: "SmartPayroll mobile app location-based attendance punch",
  },
  {
    src: "/product-screenshots/mobile-app/apply-leave.jpg",
    title: "Apply for leave",
    text: "Choose a leave type and dates, add a document, and track approval status.",
    alt: "SmartPayroll mobile app apply leave form",
  },
  {
    src: "/product-screenshots/mobile-app/payslip.jpg",
    title: "Payslips",
    text: "Pick a month and open the payslip from the phone.",
    alt: "SmartPayroll mobile app payslip screen",
  },
  {
    src: "/product-screenshots/mobile-app/employee-query.jpg",
    title: "Employee queries",
    text: "Raise a question to HR and see its status, without a phone call.",
    alt: "SmartPayroll mobile app employee query screen",
  },
  {
    src: "/product-screenshots/mobile-app/menu.jpg",
    title: "Everything in the menu",
    text: "Attendance, reimbursement, leave, loan, income tax, documents and reports.",
    alt: "SmartPayroll mobile app navigation menu",
  },
];

const INTERVAL = 5000;

export default function MobileAppShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setMotionOk(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  const running = motionOk && inView && !paused;

  // Move to the next screen after a pause; restarts whenever the screen changes.
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % screens.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, active]);

  const current = screens[active];

  return (
    <div
      ref={root}
      className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_17rem_minmax(0,1fr)] lg:gap-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Feature list */}
      <div className="order-2 lg:order-1" role="tablist" aria-label="App screens" aria-orientation="vertical">
        <ul role="presentation" className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:block lg:overflow-visible lg:pb-0">
          {screens.map((s, i) => {
            const on = i === active;
            return (
              <li role="presentation" key={s.src} className="shrink-0 lg:mb-1">
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`relative w-full rounded-lg px-4 py-2.5 text-left font-heading text-base font-bold tracking-tight transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 lg:rounded-none lg:px-5 lg:py-3 lg:text-xl ${
                    on ? "bg-white text-slate-900 shadow-sm lg:bg-transparent lg:shadow-none" : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <span className="absolute inset-y-0 left-0 hidden w-[3px] bg-slate-200 lg:block" aria-hidden="true">
                    {on && (
                      <span
                        key={`${active}-${running}`}
                        className="block w-full origin-top bg-emerald-500"
                        style={{
                          height: "100%",
                          animation: running ? `story-fill ${INTERVAL}ms linear forwards` : "none",
                        }}
                      />
                    )}
                  </span>
                  {s.title}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Phone */}
      <div className="order-1 mx-auto w-full max-w-[15rem] lg:order-2 lg:max-w-none">
        <div className="rounded-[2.2rem] border-[5px] border-[#0b1220] bg-[#0b1220] shadow-[0_24px_50px_-12px_rgba(15,23,42,0.35)]">
          <div className="relative aspect-[739/1600] overflow-hidden rounded-[1.8rem]">
            {screens.map((s, i) => (
              <Image
                key={s.src}
                src={s.src}
                alt={s.alt}
                fill
                sizes="272px"
                aria-hidden={i !== active}
                className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  i === active
                    ? "translate-y-0 opacity-100"
                    : i < active
                      ? "-translate-y-6 opacity-0"
                      : "translate-y-6 opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="order-3 text-center lg:text-left" aria-live="polite">
        <p key={active} className="font-heading text-2xl font-bold tracking-tight text-slate-900 animate-[story-in_500ms_ease-out]">
          {current.title}
        </p>
        <p key={`t${active}`} className="mx-auto mt-3 max-w-xs leading-relaxed text-slate-600 animate-[story-in_500ms_ease-out_80ms_both] lg:mx-0">
          {current.text}
        </p>
      </div>
    </div>
  );
}
