import Image from "next/image";
import { Target, Telescope, Users } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us | Payroll & HRMS Software Company in India",
  description:
    "Smooth Infotech is a payroll software and HRMS company based in Mumbai, providing payroll, attendance management and workforce automation solutions for businesses across India.",
  path: "/about",
});

const founders = [
  { name: "Rajeshwari Gowda", title: "Founder & Director" },
  { name: "Satish Gowda", title: "Founder & Director" },
];

const values = [
  {
    title: "In-house support",
    image: "/images/about-support.jpg",
    alt: "Colleagues from the support team talking together at a desk",
    description:
      "Our support team sits with our product team — no outsourced call centres, no hand-offs. The people who help you know the software.",
  },
  {
    title: "Deployment flexibility",
    image: "/images/about-flexible.jpg",
    alt: "A professional working on a laptop at a calm home-office desk",
    description:
      "Cloud or on-premise, by employee count or by licence — we fit the way your business already runs instead of asking you to change it.",
  },
  {
    title: "30+ years of expertise in payroll & compliance",
    image: "/images/about-experience.jpg",
    alt: "A senior professional and a younger colleague reviewing documents",
    description:
      "Our team brings 30+ years of industry expertise in payroll, HR and statutory compliance for Indian businesses.",
  },
  {
    title: "Built for Indian compliance",
    image: "/images/about-india.jpg",
    alt: "The Bandra–Worli Sea Link bridge and the Mumbai skyline",
    description:
      "PF, ESIC, TDS, PT and GST rules change often. Our products are built and maintained specifically around Indian statutory requirements, not adapted from a global template.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Who we are"
        compactBottom
        subtitle="Smooth Infotech is a Mumbai-based provider of Payroll, HRMS, Attendance Management, and Workforce Automation solutions, helping organizations simplify their HR and payroll operations through innovative technology."
      />

      <section className="mx-auto max-w-3xl px-6 pt-4 pb-16 lg:px-8 lg:pt-6">
        <p className="text-[17px] leading-relaxed text-slate-600">
          Our flagship Smart Payroll platform empowers businesses to manage
          payroll processing, attendance tracking, leave management, employee
          self-service, statutory compliance, recruitment, training, and
          workforce administration — all from a single integrated system.
        </p>
        <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
          Designed for organizations of all sizes, our solutions improve
          operational efficiency, ensure compliance, and enhance employee
          engagement. With a strong focus on automation, accuracy, and user
          experience, we help businesses eliminate manual processes, reduce
          administrative effort, and gain better control over their workforce
          — so you can focus on your people while we take care of the
          processes.
        </p>
      </section>

      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Good service makes the difference</p>
            <h2 className="mt-3 text-display-md">
              Committed to quality, reliability and results
            </h2>
          </div>
          <div className="mt-12 divide-y divide-slate-200 border-t border-slate-200">
            {values.map((v) => (
              <FadeIn key={v.title} y={8} className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:gap-8">
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-slate-200 sm:w-64 sm:shrink-0">
                  <Image src={v.image} alt={v.alt} fill sizes="(min-width: 640px) 256px, 100vw" className="object-cover" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold tracking-tight text-slate-900">{v.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{v.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FadeIn className="h-full" y={16}>
          <div className="card h-full">
            <div className="icon-tile">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-slate-900">Our Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              To consistently work at a high level of performance and quality,
              providing the best satisfaction to our clients beyond their
              expectations — with the best solutions in the least turnaround
              time.
            </p>
          </div>
          </FadeIn>
          <FadeIn className="h-full" y={16} delay={0.1}>
          <div className="card h-full">
            <div className="icon-tile">
              <Telescope className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-slate-900">Our Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              To build a reputation as one of the most innovative IT solution
              and service providers, doing our work with a robust, structured
              methodology and a gradual evolution to a smart-work culture.
            </p>
          </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Leadership</p>
            <h2 className="mt-3 text-display-md">Founded and led by</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {founders.map((founder, i) => (
              <FadeIn key={founder.name} y={16} delay={i * 0.1} className="h-full">
              <div className="card flex h-full items-center gap-4">
                <div className="icon-tile h-12 w-12">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-[15px] font-bold tracking-tight text-slate-900">
                    {founder.name}
                  </h3>
                  <p className="text-sm text-slate-500">{founder.title}</p>
                </div>
              </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
