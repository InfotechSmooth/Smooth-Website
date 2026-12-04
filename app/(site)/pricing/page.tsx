import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { products } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Payroll Software Pricing India",
  description:
    "How SmartPayroll pricing works — payroll software priced per employee for cloud, or one-time licence for desktop, based on the products your business needs.",
  path: "/pricing",
});

const factors = [
  {
    image: "/images/pricing-employees.jpg",
    alt: "Colleagues discussing work around a laptop in a bright office",
    title: "Number of employees",
    description:
      "Cloud products are priced per employee, per month — so cost scales with your team, not a flat licence fee that overcharges small teams or underprices large ones.",
  },
  {
    image: "/images/pricing-products.jpg",
    alt: "Laptop on a desk showing business charts and dashboards",
    title: "Products you need",
    description:
      "Start with payroll alone, or bundle in compliance, accounting or industry-specific modules. You only pay for what your business actually uses.",
  },
  {
    image: "/images/pricing-deployment.jpg",
    alt: "Rows of servers in a clean, modern data centre",
    title: "Cloud or on-premise",
    description:
      "Cloud products run as a subscription with updates and support included. Desktop products are a one-time licence with optional annual maintenance.",
  },
];

const pricingBasis: Record<string, string> = {
  "smartpayroll-cloud": "Monthly subscription, per employee",
  "smartpayroll-desktop": "One-time licence + optional annual maintenance",
  smartpfesic: "Add-on to payroll, or standalone subscription",
  smartfa: "One-time licence or subscription, by deployment",
  smartpls: "One-time licence, sized to your lab",
};

const faqs = [
  {
    q: "Is there a free trial?",
    a: "We offer a guided demo with your own sample data so you can see exactly how SmartPayroll fits your process before committing.",
  },
  {
    q: "Do you charge setup or onboarding fees?",
    a: "Onboarding support — data migration, configuration and training — is scoped as part of your quote, so there are no surprise charges after signing up.",
  },
  {
    q: "Can we switch from Desktop to Cloud later?",
    a: "Yes. Many businesses start on Desktop and move to Cloud as they grow across locations — we handle the data migration for you.",
  },
  {
    q: "What happens if we want to cancel?",
    a: "Cloud subscriptions can be cancelled with notice as agreed in your contract; you retain the right to export your data before the transition ends.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Priced to fit your team, not the other way around"
        subtitle="SmartPayroll pricing is based on your employee count, the products you choose, and how you want to deploy — cloud or on-premise. Talk to us for a quote tailored to your business."
      />

      <section className="container-page section-y">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">How pricing works</p>
          <h2 className="mt-3 text-display-md">
            Three things decide your quote
          </h2>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {factors.map((f, i) => (
            <FadeIn key={f.title} y={8} delay={i * 0.08}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-slate-900">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.description}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 border-y border-slate-200 section-y">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">By product</p>
            <h2 className="mt-3 text-display-md">
              How each product is priced
            </h2>
          </div>
          <FadeIn y={16} className="mt-12 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="hidden grid-cols-12 gap-4 border-b border-slate-200 bg-slate-50 px-6 py-3 text-xs font-semibold text-slate-600 sm:grid">
              <div className="col-span-4">Product</div>
              <div className="col-span-8">Pricing basis</div>
            </div>
            <div className="divide-y divide-slate-100">
              {products.map((p) => (
                <div key={p.slug} className="grid grid-cols-1 gap-1 px-6 py-5 sm:grid-cols-12 sm:items-center sm:gap-4">
                  <p className="font-heading text-[15px] font-bold tracking-tight text-slate-900 sm:col-span-4">{p.name}</p>
                  <p className="text-sm text-slate-500 sm:col-span-8">{pricingBasis[p.slug]}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <p className="mt-4 text-center text-xs text-slate-600">
            Indicative pricing structure — final terms are confirmed on your quote.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 section-y">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="eyebrow">Included with every plan</p>
            <h2 className="mt-3 text-display-md">
              No matter your size
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Every SmartPayroll customer gets the same standard of support and
              compliance coverage, regardless of team size or budget.
            </p>
          </div>
          <ul className="space-y-3 lg:col-span-3">
            {[
              "Free statutory updates whenever PF, ESIC, TDS or PT rules change",
              "Dedicated onboarding support and data migration assistance",
              "Access to our support helpline during business hours",
              "Role-based access control at no extra cost",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span className="text-sm leading-relaxed text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 border-t border-slate-200 section-y">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center">
            <p className="eyebrow justify-center">FAQ</p>
            <h2 className="mt-3 text-display-md">
              Common pricing questions
            </h2>
          </div>
          <div className="mt-10 divide-y divide-slate-200 border-t border-slate-200">
            {faqs.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="font-heading text-[15px] font-bold tracking-tight text-slate-900">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/contact" className="btn-ghost">
              Have a different question? Get in touch
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Get a quote tailored to your team"
        subtitle="Tell us your employee count and the products you need — we'll put together a quote within a day."
      />
    </>
  );
}
