import Link from "next/link";
import { Users, CalendarCheck, Layers } from "lucide-react";

export default function CinematicHero() {
  return (
    <section className="prestige-hero prestige-v5 relative overflow-hidden">
      <div className="prestige-wave" aria-hidden="true" />
      <div className="prestige-layout">
        <div className="prestige-copy relative z-10">
          <p className="eyebrow prestige-kicker">The architecture of intelligence</p>
          <h1 className="prestige-headline font-semibold tracking-tight">Simplify payroll.<br />Stay compliant.<br /><span className="prestige-gold">Focus on your business.</span></h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">Intelligent business software for payroll, HR, compliance and accounting. Built on 30+ years of expertise.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary">Book a Free Demo <span aria-hidden="true">→</span></Link><Link href="/products" className="btn-secondary">Explore Products</Link></div>
          <div className="prestige-proof" aria-label="Company highlights">
            <div><Users aria-hidden="true"/><strong>500+</strong><span>Businesses served</span></div>
            <div><CalendarCheck aria-hidden="true"/><strong>30+</strong><span>Years of expertise</span></div>
            <div><Layers aria-hidden="true"/><strong>5</strong><span>Specialized products</span></div>
          </div>
        </div>
        <div className="prestige-stage" aria-hidden="true" />

      </div>
    </section>
  );
}
