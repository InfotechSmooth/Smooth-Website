import Link from "next/link";
import WebDevelopmentTeaser from "@/components/WebDevelopmentTeaser";
import Image from "next/image";
import CtaBanner from "@/components/CtaBanner";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import type { Metadata } from "next";
import { pageMetadata, withAbsoluteTitle } from "@/lib/seo";

export const metadata: Metadata = withAbsoluteTitle(pageMetadata({
  title: "Payroll, Compliance & Web Development Services | Smooth Infotech",
  description:
    "Payroll processing, attendance and leave management, PF/ESIC statutory compliance, GST accounting, implementation and custom website development for businesses across India.",
  path: "/services",
}));

const services = [
  {
    image: "/images/services-payroll.jpg",
    alt: "An accountant working through salary sheets with a calculator",
    title: "Payroll Processing & Automation",
    description:
      "End-to-end payroll management — from salary computation to payslip generation. Automate PF, ESI, TDS, PT calculations and statutory deductions with zero manual effort.",
    points: [
      "Bulk salary processing in seconds",
      "Statutory deduction auto-calculation (PF, ESI, TDS, PT)",
      "Salary slip & bank transfer sheet generation",
      "Available on cloud and desktop platforms",
    ],
  },
  {
    image: "/images/services-attendance.jpg",
    alt: "A hand pressing a fingerprint attendance machine on an office wall",
    title: "Attendance & Leave Management",
    description:
      "Biometric integration, mobile attendance, shift scheduling, and leave workflows — all synced with payroll in real time.",
    points: [
      "Biometric device integration",
      "Mobile attendance tracking",
      "Leave approval workflows",
      "Holiday & shift calendar",
    ],
  },
  {
    image: "/images/services-selfservice.jpg",
    alt: "An employee checking her phone at her desk",
    title: "Employee Self-Service Portal",
    description:
      "A cloud-based portal for employees to view payslips, apply for leave, check attendance, and update profiles from any device.",
    points: [
      "Online payslip access",
      "Leave application & approval",
      "Profile & document management",
      "Mobile-friendly interface",
    ],
  },
  {
    image: "/images/services-compliance.jpg",
    alt: "Stacked official documents with a stamp and pen",
    title: "Statutory Compliance Management",
    description:
      "Stay fully compliant with Indian labour laws. PF, ESIC, PT, TDS — all auto-calculated, with free updates whenever government regulations change.",
    points: [
      "PF & ESIC calculation & ECR generation",
      "TDS & Form 16 / 24Q filing",
      "Professional Tax management",
      "Free statutory updates for life",
    ],
  },
  {
    image: "/images/services-gst.jpg",
    alt: "A finance professional reviewing invoices and charts",
    title: "GST Accounting & Invoicing",
    description:
      "Complete GST-compliant accounting — invoicing, vouchers, ledger, inventory, sales, purchases and final accounts in one integrated software.",
    points: [
      "GST invoice & e-invoice generation",
      "GSTR-1, 3B, 2A reconciliation",
      "General accounts & voucher posting",
      "Balance Sheet & P&L statements",
    ],
  },
  {
    image: "/images/services-inventory.jpg",
    alt: "A warehouse worker checking stock on a tablet",
    title: "Inventory & Stock Management",
    description:
      "Real-time stock tracking across multiple godowns with batch, serial number, and expiry date management.",
    points: [
      "Multi-godown stock tracking",
      "Batch & serial number management",
      "Reorder level alerts",
      "Stock ageing & valuation reports",
    ],
  },
  {
    image: "/images/services-photolab.jpg",
    alt: "A photo lab technician holding printed photographs",
    title: "Photo Lab Management (SmartPLS)",
    description:
      "A complete photo lab solution — billing, dealer accounting, production tracking and job management in one system.",
    points: [
      "Integrated billing & invoice printing",
      "Cash/credit dealer accounting",
      "Production & job tracking",
      "Camera repair & special jobs",
    ],
  },
  {
    image: "/images/services-support.jpg",
    alt: "A support executive on a headset in a bright office",
    title: "Implementation & Support Services",
    description:
      "Our dedicated support team ensures smooth onboarding, data migration, user training, and ongoing technical assistance.",
    points: [
      "On-site & remote implementation",
      "Data migration assistance",
      "User training & documentation",
      "Dedicated support helpline",
    ],
  },
  {
    image: "/images/services-deployment.jpg",
    alt: "A desktop computer and laptop side by side on an office desk",
    title: "Cloud & On-Premise Deployment",
    description:
      "Choose what works best for your business — fully hosted cloud SaaS with no setup, or a powerful on-premise desktop solution.",
    points: [
      "Cloud SaaS — browser-based, zero setup",
      "Desktop — 100% offline, local data",
      "Multi-company & multi-branch support",
      "Role-based access control",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Smart solutions for modern business"
        subtitle="Payroll automation, compliance, accounting and custom website and web application development for Indian businesses."
      />

      <WebDevelopmentTeaser />

      <section className="container-page pb-20 pt-6">
        <div className="divide-y divide-slate-200 border-t border-slate-200">
          {services.map((service) => (
            <FadeIn key={service.title} y={8} className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-slate-100 lg:col-span-4">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-4">
                {/* h2: no section-level heading precedes this repeated
                    block, so this is the top heading level here. */}
                <h2 className="font-heading text-xl font-bold tracking-tight text-slate-900">
                  {service.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{service.description}</p>
              </div>
              <ul className="grid grid-cols-1 gap-y-2 lg:col-span-4">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="text-sm leading-relaxed text-slate-700 before:mr-2 before:text-blue-600 before:content-['—']"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link href="/security" className="card card-hover">
            <p className="font-heading text-[15px] font-bold tracking-tight text-slate-900">
              How we protect your data →
            </p>
            <p className="mt-1 text-sm text-slate-500">
              See our full security &amp; compliance practices.
            </p>
          </Link>
          <Link href="/integrations" className="card card-hover">
            <p className="font-heading text-[15px] font-bold tracking-tight text-slate-900">
              Integrations we support →
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Biometric devices, bank transfers, and more.
            </p>
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
