"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, RotateCcw, Sparkles, X } from "lucide-react";
import { officeInfo, products } from "@/lib/data";
import { nodes, START_NODE, type FinderOption, type FinderResult } from "@/lib/product-finder";

/**
 * Guided Product Finder. A fixed question-and-answer flow (see
 * lib/product-finder.ts) that recommends a product from lib/data.ts.
 * It makes no network requests and keeps its state only in this component:
 * nothing the visitor selects is sent anywhere or stored.
 */

type Message =
  | { id: number; from: "bot"; text: string }
  | { id: number; from: "user"; text: string }
  | { id: number; from: "result"; result: FinderResult };

const BOT_DELAY_MS = 350;

export default function ProductFinder() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: 0, from: "bot", text: nodes[START_NODE].prompt },
  ]);
  const [currentNode, setCurrentNode] = useState<string | null>(START_NODE);
  const [thinking, setThinking] = useState(false);
  const nextId = useRef(1);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const id = () => nextId.current++;

  const reset = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    nextId.current = 1;
    setThinking(false);
    setCurrentNode(START_NODE);
    setMessages([{ id: 0, from: "bot", text: nodes[START_NODE].prompt }]);
  }, []);

  // Move focus into the panel when it opens; return it to the launcher on close.
  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  function choose(option: FinderOption) {
    if (thinking) return;
    setMessages((m) => [...m, { id: id(), from: "user", text: option.label }]);
    setCurrentNode(null);
    setThinking(true);
    timer.current = setTimeout(() => {
      setThinking(false);
      if (option.next && nodes[option.next]) {
        setMessages((m) => [...m, { id: id(), from: "bot", text: nodes[option.next!].prompt }]);
        setCurrentNode(option.next);
      } else if (option.result) {
        setMessages((m) => [...m, { id: id(), from: "result", result: option.result! }]);
      }
    }, BOT_DELAY_MS);
  }

  const node = currentNode ? nodes[currentNode] : null;
  const finished = !node && !thinking && messages.some((m) => m.from === "result");

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-label="Product Finder"
            id="product-finder-panel"
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
            }}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-24 right-4 z-50 flex max-h-[min(34rem,calc(100dvh-8rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(11,18,32,0.45)] outline-none sm:right-6 sm:w-[24rem]"
          >
            <div className="surface-navy flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-blue-400">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="font-heading text-sm font-bold tracking-tight text-white">Product Finder</p>
                  <p className="text-[11px] text-slate-400">Find the right product in a few clicks</p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close Product Finder"
                className="rounded-md p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={listRef}
              role="log"
              aria-live="polite"
              aria-label="Conversation"
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  {m.from === "bot" && (
                    <p className="max-w-[88%] rounded-xl rounded-tl-sm bg-slate-100 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800">
                      {m.text}
                    </p>
                  )}
                  {m.from === "user" && (
                    <p className="ml-auto max-w-[88%] rounded-xl rounded-tr-sm bg-blue-600 px-3.5 py-2.5 text-sm leading-relaxed text-white">
                      {m.text}
                    </p>
                  )}
                  {m.from === "result" && <ResultView result={m.result} onNavigate={close} />}
                </motion.div>
              ))}

              {thinking && (
                <p className="inline-flex gap-1 rounded-xl rounded-tl-sm bg-slate-100 px-3.5 py-3" aria-label="Typing">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-500" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-500 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-500 [animation-delay:300ms]" />
                </p>
              )}
            </div>

            <div className="border-t border-slate-200 bg-white px-4 py-3">
              {node && !thinking && (
                <div className="flex flex-wrap gap-2">
                  {node.options.map((o) => (
                    <button
                      key={o.label}
                      type="button"
                      onClick={() => choose(o)}
                      className="rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-left text-[13px] font-medium text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50"
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
              {finished && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-700 hover:text-blue-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Start over
                </button>
              )}
              <p className="mt-2 text-[11px] leading-snug text-slate-600">
                A guided assistant, not a person. Your selections stay in your browser and are not stored or sent.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="product-finder-panel"
        aria-label="Find your product"
        className="surface-navy fixed bottom-6 right-24 z-50 inline-flex h-14 w-14 items-center justify-center gap-2 rounded-full border border-white/10 text-sm sm:w-auto sm:px-5 font-semibold text-white shadow-lg transition hover:bg-navy-ink hover:shadow-xl sm:right-[6.5rem]"
      >
        <Sparkles className="h-4 w-4 text-blue-400" aria-hidden="true" />
        <span className="hidden sm:inline">Find your product</span>
      </button>
    </>
  );
}

function ResultView({ result, onNavigate }: { result: FinderResult; onNavigate: () => void }) {
  return (
    <div className="space-y-3">
      {result.kind === "products" && (
        <>
          <p className="max-w-[92%] rounded-xl rounded-tl-sm bg-slate-100 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800">
            {result.reason}
          </p>
          {result.slugs.map((slug, i) => {
            const p = products.find((x) => x.slug === slug);
            if (!p) return null;
            return (
              <div key={slug} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-[11px] font-semibold text-blue-600">
                  {i === 0 ? "Best match" : "Also consider"}
                </p>
                <p className="mt-1 font-heading text-[15px] font-bold tracking-tight text-slate-900">{p.name}</p>
                <p className="mt-0.5 text-sm text-slate-600">{p.tagline}</p>
                <ul className="mt-3 space-y-1">
                  {p.features.slice(0, 4).map((f) => (
                    <li
                      key={f}
                      className="text-[13px] leading-snug text-slate-700 before:mr-2 before:text-blue-600 before:content-['—']"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/products/${p.slug}`}
                  onClick={onNavigate}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  View {p.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </>
      )}

      {result.kind === "pricing" && (
        <div className="max-w-[92%] space-y-2 rounded-xl rounded-tl-sm bg-slate-100 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800">
          <p>
            Pricing depends on the products your business needs: cloud payroll is priced per employee, and the
            desktop version is a one-time licence. Final terms are confirmed on your quote.
          </p>
          <Link
            href="/pricing"
            onClick={onNavigate}
            className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800"
          >
            See how pricing works
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      {result.kind === "overview" && (
        <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-800">Here is what we offer:</p>
          <ul className="space-y-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  onClick={onNavigate}
                  className="block text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  {p.name}
                </Link>
                <span className="text-[13px] text-slate-600">{p.tagline}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <Link href="/contact" onClick={onNavigate} className="btn-primary !px-4 !py-2 !text-[13px]">
          Request a demo
        </Link>
        <a
          href={officeInfo.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary !px-4 !py-2 !text-[13px]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
