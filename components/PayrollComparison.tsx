import Link from "next/link";
import { products } from "@/lib/data";

export default function PayrollComparison() {
  const payroll = products.filter(p => p.slug === "smartpayroll-cloud" || p.slug === "smartpayroll-desktop");
  return <section id="payroll-comparison" className="container-page section-y" aria-labelledby="payroll-choice">
    <p className="eyebrow">Your payroll. Your choice.</p>
    <h2 id="payroll-choice" className="mt-4 text-display-lg">Cloud vs desktop <span className="prestige-gold">payroll software</span></h2>
    <p className="mt-4 max-w-2xl text-slate-600">Compare the two SmartPayroll solutions and choose the environment that fits your business.</p>
    <div className="mt-10 grid gap-5 md:grid-cols-2">
      {payroll.map(p => <article key={p.slug} className="prestige-menu flex flex-col rounded-2xl p-6 sm:p-9">
        <p className="eyebrow">{p.slug.endsWith("cloud") ? "Browser-based" : "Windows-based"}</p>
        <h3 className="mt-3 text-2xl font-semibold">{p.name}</h3>
        <p className="mt-3 text-slate-600">{p.description}</p>
        <ul className="my-6 space-y-3 text-sm text-slate-600">{p.features.map(f => <li key={f} className="flex gap-3"><span aria-hidden="true" className="prestige-gold">✓</span>{f}</li>)}</ul>
        <Link className="btn-secondary mt-auto self-start" href={`/products/${p.slug}`}>Explore {p.name} →</Link>
      </article>)}
    </div>
  </section>;
}
