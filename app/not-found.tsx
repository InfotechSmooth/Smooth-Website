import type { Metadata } from "next";
import Link from "next/link";
import { SearchX } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SpaceBackdrop from "@/components/SpaceBackdrop";

// Root-level custom 404. Next.js only uses a route-group-scoped
// not-found.tsx (e.g. app/(site)/not-found.tsx) when `notFound()` is
// called explicitly from inside that group's render tree — a request to a
// URL that matches no route at all (the normal 404 case) always falls
// through to this root file, so the branded page has to live here. The
// root app/layout.tsx still wraps this in <html>/<body>, so this file only
// renders the content — it brings its own Navbar/Footer/WhatsAppButton
// since the (site) route group's layout isn't applied here.
export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <SpaceBackdrop />
      <div className="theme-indigo relative z-[1] flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="section-y">
          <div className="container-page flex flex-col items-center text-center">
            <div className="icon-tile h-14 w-14">
              <SearchX className="h-7 w-7" />
            </div>
            <p className="eyebrow mt-6 justify-center">404</p>
            <h1 className="mt-3 text-display-lg">Page not found</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
              The page you&apos;re looking for doesn&apos;t exist or may have moved.
              Check the address, or head back to explore our products and services.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/" className="btn-primary">
                Back to Home
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
      </div>
    </>
  );
}
