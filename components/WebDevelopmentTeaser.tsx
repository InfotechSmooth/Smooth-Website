import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { webDevelopmentPath, webDevelopmentEnquiry } from "@/lib/web-development";
import WebDevelopmentVisual from "./WebDevelopmentVisual";

export default function WebDevelopmentTeaser() {
  return (
    <section className="container-page section-y" aria-labelledby="web-development-intro">
      <div className="grid gap-8 rounded-3xl border border-indigo-200/70 bg-white p-6 sm:p-9 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12 lg:p-12">
        <div>
          <p className="eyebrow">Custom development services</p>
          <h2 id="web-development-intro" className="mt-3 text-display-md">Your business. Your vision. Your website.</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">Go beyond off-the-shelf solutions with a bespoke website or web application designed around your business goals. From corporate websites and online stores to business portals and interactive digital experiences.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={webDevelopmentPath} className="btn-primary">Explore web development <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
            <Link href={webDevelopmentEnquiry} className="btn-secondary">Discuss your project</Link>
          </div>
        </div>
        <WebDevelopmentVisual compact/>
      </div>
    </section>
  );
}
