import Link from "next/link";
import { Users, CalendarCheck, Layers } from "lucide-react";

export default function CinematicHero() {
  return (
    <section className="indigo-hero relative overflow-hidden">
      <div className="prestige-layout">
        <div className="prestige-copy relative z-10">
          <p className="eyebrow prestige-kicker">Payroll, HR &amp; compliance</p>
          <h1 className="prestige-headline font-semibold tracking-tight">Payroll and HR software <span className="prestige-gold">built for Indian businesses.</span></h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">Simplify salary processing. Manage your workforce. Stay on top of statutory requirements with intelligent business software backed by 30+ years of expertise.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary">Book a Free Demo <span aria-hidden="true">→</span></Link><Link href="/products" className="btn-secondary">Explore Products</Link></div>
          <div className="prestige-proof" aria-label="Company highlights">
            <div><Users aria-hidden="true"/><strong>500+</strong><span>Businesses served</span></div>
            <div><CalendarCheck aria-hidden="true"/><strong>30+</strong><span>Years of expertise</span></div>
            <div><Layers aria-hidden="true"/><strong>5</strong><span>Available products</span></div>
          </div>
        </div>
        <div className="indigo-stage" aria-hidden="true">
          <div className="network-orbit orbit-outer"/><div className="network-orbit orbit-inner"/>
          <div className="network-core"><span className="network-core-dot"/><span>Connected business<br/>intelligence</span></div>
          <div className="network-label network-payroll"><span/>Payroll</div>
          <div className="network-label network-hr"><span/>HR &amp; attendance</div>
          <div className="network-label network-compliance"><span/>Compliance</div>
          <div className="network-label network-accounting"><span/>Accounting</div>
        </div>
      </div>
    </section>
  );
}
