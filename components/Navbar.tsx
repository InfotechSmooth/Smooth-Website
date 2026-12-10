"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { navLinks, products } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-50 surface-navy border-b border-white/[0.06]">
      <nav className="container-page flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/genesis-emblem.png"
            alt="Smooth Infotech"
            width={34}
            height={34}
            className="h-[34px] w-[34px] object-contain"
            priority
          />
          <span className="leading-tight">
            <span className="block font-heading text-[15px] font-bold tracking-tight text-white">
              SmoothInfotech
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-slate-400 sm:block">
              Innovate. Deliver. Excel.
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex" onKeyDown={(e) => { if (e.key === "Escape" && productsOpen) { setProductsOpen(false); trigger.current?.focus(); } }}>
          {navLinks.map((link) => link.href === "/products" ? (
            <div key={link.href} className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setProductsOpen(false); }}>
              <button ref={trigger} type="button" aria-expanded={productsOpen} aria-controls="product-navigation" onClick={() => setProductsOpen(!productsOpen)} className="flex items-center gap-1 text-sm font-medium text-slate-300">Products <ChevronDown size={15} /></button>
              {productsOpen && <div id="product-navigation" className="prestige-menu absolute left-1/2 top-full mt-5 grid w-[min(620px,80vw)] -translate-x-1/2 grid-cols-2 gap-2 rounded-xl p-4">
                {products.map((p) => <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setProductsOpen(false)} className="rounded-lg p-3 hover:bg-white/5"><span className="block font-semibold prestige-gold">{p.name}</span><span className="mt-1 block text-xs text-slate-300">{p.tagline}</span></Link>)}
                <Link href="/products" onClick={() => setProductsOpen(false)} className="rounded-lg p-3 font-medium prestige-gold">Explore all products →</Link>
              </div>}
            </div>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link href="/contact" className="btn-primary">
            Request Demo
          </Link>
        </div>

        <button
          className="text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/[0.06] px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn-primary mt-2 w-full"
              onClick={() => setOpen(false)}
            >
              Request Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
