"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { navLinks, products } from "@/lib/data";
import { webDevelopmentPath } from "@/lib/web-development";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesTrigger = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-50 site-header border-b border-slate-200">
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
            <span className="block font-heading text-[15px] font-bold tracking-tight text-slate-900">
              SmoothInfotech
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-slate-600 sm:block">
              Innovate. Deliver. Excel.
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex" onKeyDown={(e) => { if (e.key === "Escape") { if (productsOpen) { setProductsOpen(false); trigger.current?.focus(); } if (servicesOpen) { setServicesOpen(false); servicesTrigger.current?.focus(); } } }}>
          {navLinks.map((link) => link.href === "/products" ? (
            <div key={link.href} className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setProductsOpen(false); }}>
              <button ref={trigger} type="button" aria-expanded={productsOpen} aria-controls="product-navigation" onClick={() => { setProductsOpen(!productsOpen); setServicesOpen(false); }} className="flex items-center gap-1 text-sm font-medium text-slate-600">Products <ChevronDown size={15} /></button>
              {productsOpen && <div id="product-navigation" className="prestige-menu absolute left-1/2 top-full mt-5 grid w-[min(620px,80vw)] -translate-x-1/2 grid-cols-2 gap-2 rounded-xl p-4">
                {products.map((p) => <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setProductsOpen(false)} className="rounded-lg p-3 hover:bg-blue-50"><span className="block font-semibold prestige-gold">{p.name}</span><span className="mt-1 block text-xs text-slate-600">{p.tagline}</span></Link>)}
                <Link href="/products/smartquote" onClick={() => setProductsOpen(false)} className="rounded-lg p-3 hover:bg-blue-50"><span className="block font-semibold prestige-gold">SmartQuote <span className="ml-1 rounded-full bg-blue-100 px-2 py-0.5 text-[10px]">Coming soon</span></span><span className="mt-1 block text-xs text-slate-600">Quotation management</span></Link>
                <Link href="/products" onClick={() => setProductsOpen(false)} className="rounded-lg p-3 font-medium prestige-gold">Explore all products →</Link>
              </div>}
            </div>
          ) : link.href === "/services" ? (
            <div key={link.href} className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false); }}>
              <button ref={servicesTrigger} type="button" aria-expanded={servicesOpen} aria-controls="service-navigation" onClick={() => { setServicesOpen(!servicesOpen); setProductsOpen(false); }} className="flex items-center gap-1 text-sm font-medium text-slate-600">Services <ChevronDown size={15}/></button>
              {servicesOpen && <div id="service-navigation" className="prestige-menu absolute left-1/2 top-full mt-5 grid w-[min(350px,80vw)] -translate-x-1/2 gap-1 rounded-xl p-3">
                <Link href="/services" onClick={() => setServicesOpen(false)} className="rounded-lg p-3 hover:bg-blue-50"><span className="block font-semibold prestige-gold">All services</span><span className="mt-1 block text-xs text-slate-600">Payroll, compliance, accounting &amp; implementation</span></Link>
                <Link href={webDevelopmentPath} onClick={() => setServicesOpen(false)} className="rounded-lg p-3 hover:bg-blue-50"><span className="block font-semibold prestige-gold">Custom website development</span><span className="mt-1 block text-xs text-slate-600">Websites, web applications &amp; digital experiences</span></Link>
              </div>}
            </div>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700"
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
          className="text-slate-900 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <div key={link.href} className="flex flex-col gap-3">
                <Link href={link.href} className="text-sm font-medium text-slate-600" onClick={() => setOpen(false)}>{link.label}</Link>
                {link.href === "/services" && <Link href={webDevelopmentPath} className="ml-3 border-l border-indigo-200 pl-3 text-sm font-medium prestige-gold" onClick={() => setOpen(false)}>Custom website development</Link>}
              </div>
            ))}
            <Link href="/products/smartquote" className="text-sm font-medium text-slate-600" onClick={() => setOpen(false)}>SmartQuote (coming soon)</Link>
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
