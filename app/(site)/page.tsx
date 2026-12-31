import NeuralWorkflow from "@/components/NeuralWorkflow";
import { workflows } from "@/lib/workflows";
import WebDevelopmentTeaser from "@/components/WebDevelopmentTeaser";
import SmartQuoteLaunch from "@/components/SmartQuoteLaunch";
import FaqSection from "@/components/FaqSection";
import { homeFaqs } from "@/lib/product-seo";
import JsonLd from "@/components/JsonLd";
import PayrollComparison from "@/components/PayrollComparison";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata, withAbsoluteTitle } from "@/lib/seo";
import RealDashboardShot from "@/components/RealDashboardShot";
import Tilt3D from "@/components/Tilt3D";
import CinematicHero from "@/components/CinematicHero";
import ScrollStory from "@/components/ScrollStory";
import ProductShowcase from "@/components/ProductShowcase";
import Outcomes from "@/components/Outcomes";
import SecurityTeaser from "@/components/SecurityTeaser";
import Stats from "@/components/Stats";
import ClientLogos from "@/components/ClientLogos";
import ComplianceTipStrip from "@/components/ComplianceTipStrip";
import CtaBanner from "@/components/CtaBanner";
import FadeIn from "@/components/FadeIn";
import { industries } from "@/lib/data";

export const metadata: Metadata = withAbsoluteTitle(pageMetadata({
  title: "Payroll & HRMS Software India | Smooth Infotech",
  description:
    "Simplify payroll, attendance, HR and statutory compliance with Smooth Infotech. Explore cloud and desktop payroll software and custom web development for Indian businesses.",
  path: "",
}));

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": "https://www.smoothinfotech.com/#webpage", url: "https://www.smoothinfotech.com/", name: "Payroll & HRMS Software India | Smooth Infotech", isPartOf: { "@id": "https://www.smoothinfotech.com/#website" }, about: { "@id": "https://www.smoothinfotech.com/#organization" } }} />
      <SmartQuoteLaunch />
      <CinematicHero />
      <NeuralWorkflow workflow={workflows.home} />

      {/* Flagship product pitch */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="container-page grid grid-cols-1 items-center gap-14 py-20 lg:grid-cols-2 lg:py-24">
          <FadeIn>
            <p className="eyebrow">Our flagship product</p>
            <h2 className="mt-5 text-display-lg">
              Payroll automation for Indian employers
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">
              SmartPayroll helps automate salary processing, statutory reporting and
              attendance for Indian businesses — so payroll day stops being
              the most stressful day of the month.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Request Demo
              </Link>
              <Link href="/products/smartpayroll-cloud" className="btn-secondary">
                Learn More About SmartPayroll Cloud
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <Tilt3D>
              <RealDashboardShot />
            </Tilt3D>
          </FadeIn>
        </div>
      </section>


      {/* Trust */}
      <section className="surface-navy border-t border-white/[0.06] py-14">
        <div className="container-page">
          <FadeIn>
            <Stats />
          </FadeIn>
        </div>
      </section>

      {/* Compliance tip strip */}
      <ComplianceTipStrip />

      {/* Client logos */}
      <section className="bg-white py-16">
        <div className="container-page">
          <FadeIn>
            <ClientLogos />
          </FadeIn>
        </div>
      </section>

      {/* Problems -> Solutions */}
      <ScrollStory />

      {/* Proof: product breadth + industries */}
      <section className="bg-slate-50 border-t border-slate-200 section-y">
        <div className="container-page">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center">Our product suite</p>
              <h2 className="mt-3 text-display-md">
                One partner, five specialized products
              </h2>
              <p className="mt-4 leading-relaxed text-slate-500">
                Give your team a modern payroll experience — from cloud payroll
                to statutory compliance, accounting and industry-specific tools.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="mt-12">
              <ProductShowcase />
              <div className="mt-6 text-center"><Link href="/products/smartquote" className="font-semibold text-blue-700 hover:underline">Coming soon: Explore SmartQuote →</Link></div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-16 border-t border-slate-200 pt-10 text-center">
              <p className="eyebrow eyebrow-neutral justify-center uppercase tracking-[0.14em]">
                Trusted across every sector
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                {industries.map((industry) => (
                  <span key={industry} className="tag">
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <WebDevelopmentTeaser />

      {/* Outcomes */}
      <Outcomes />

      {/* Security */}
      <SecurityTeaser />

      {/* Demo CTA */}
      <PayrollComparison />
      <FaqSection title="Frequently asked questions" questions={homeFaqs} />
      <CtaBanner />
    </>
  );
}
