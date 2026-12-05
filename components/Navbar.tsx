"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 surface-navy border-b border-white/[0.06]">
      <nav className="container-page flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo-icon.png"
            alt="Smooth Infotech"
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-md"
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

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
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
