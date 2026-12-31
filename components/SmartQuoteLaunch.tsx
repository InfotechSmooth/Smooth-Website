"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, FileText, ArrowRight } from "lucide-react";

const sessionKey = "smooth-smartquote-launch-v1";
let shownInDocument = false;

export default function SmartQuoteLaunch() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || shownInDocument) return;
    try { if (sessionStorage.getItem(sessionKey)) return; } catch { /* document-level fallback */ }
    let timer: number | undefined;
    let readyAt = 0;
    let stopped = false;
    const tick = () => {
      if (stopped) return;
      // Intro must actually be gone, including its exit transition. Do not
      // steal focus from another already open modal or a background tab.
      if (document.querySelector("[data-site-intro]") || document.hidden || document.querySelector("dialog[open]")) {
        readyAt = 0;
      } else {
        if (!readyAt) readyAt = Date.now() + 3500;
        if (Date.now() >= readyAt) {
          if (shownInDocument || !dialog.isConnected) return;
          try { dialog.showModal(); } catch { return; }
          shownInDocument = true;
          try { sessionStorage.setItem(sessionKey, "1"); } catch { /* document fallback */ }
          return;
        }
      }
      timer = window.setTimeout(tick, 250);
    };
    timer = window.setTimeout(tick, 250);
    return () => {
      stopped = true;
      if (timer !== undefined) window.clearTimeout(timer);
      if (dialog.open) dialog.close();
    };
  }, []);
  return (
    <dialog ref={ref} className="quote-dialog" aria-labelledby="smartquote-launch-title" aria-describedby="smartquote-launch-copy"
      onClick={e => { if (e.target === e.currentTarget) ref.current?.close(); }}>
      <div className="quote-dialog-content">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">Coming soon</span>
          <button type="button" className="quote-close" aria-label="Close SmartQuote announcement" onClick={() => ref.current?.close()} autoFocus><X size={21} aria-hidden="true" /></button>
        </div>
        <div className="quote-visual" aria-hidden="true">
          <div className="quote-paper">
            <div className="quote-paper-header"><span><FileText size={15}/></span>QUOTATION</div>
            {[1,2,3,4].map(i => <div className="quote-paper-row" key={i}><b/><i/></div>)}
            <div className="quote-paper-total"/>
          </div>
        </div>
        <div className="mt-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Introducing</p>
          <h2 id="smartquote-launch-title" className="mt-1 text-4xl font-bold tracking-tight text-blue-800">SmartQuote</h2>
          <p className="mt-2 text-lg font-semibold">From quotation to opportunity.</p>
          <p id="smartquote-launch-copy" className="mt-3 text-sm leading-relaxed text-slate-600">A smarter way to create professional quotations, manage proposals and streamline your sales operations.</p>
          <Link href="/products/smartquote" className="quote-launch-cta mt-5" onClick={() => ref.current?.close()}>Explore SmartQuote <ArrowRight aria-hidden="true" className="ml-1 inline h-4 w-4" /></Link>
          <button type="button" onClick={() => ref.current?.close()} className="mt-3 rounded px-3 py-2 text-sm font-medium text-slate-600 hover:text-blue-700">Continue to website</button>
        </div>
      </div>
    </dialog>
  );
}
