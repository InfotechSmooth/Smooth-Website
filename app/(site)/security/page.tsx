import { ShieldCheck, CheckCircle2 } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { securityPillars, dataHandling, complianceNote } from "@/lib/security-data";
import { pageMetadata } from "@/lib/seo";

const complianceStatus = [
  { label: "Provident Fund (EPFO)", detail: "ECR filed · 14 Sep 2026" },
  { label: "ESIC Contribution", detail: "Filed · 12 Sep 2026" },
  { label: "TDS on Salary / 24Q", detail: "Filed · 10 Sep 2026" },
  { label: "Professional Tax", detail: "Filed · 08 Sep 2026" },
];

export const metadata = pageMetadata({
  title: "Payroll Data Security & Statutory Compliance",
  description:
    "How Smooth Infotech protects payroll and employee data — encryption, access control, backups, and PF/ESIC/TDS statutory compliance practices.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <>
      <PageHero
        icon={ShieldCheck}
        eyebrow="Security & Compliance"
        title="Your data, protected by design"
        subtitle="Payroll and employee data is some of the most sensitive information a business holds. Here's how we protect it — and keep you compliant with Indian statutory law along the way."
      />

      <section className="container-page section-y">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="divide-y divide-slate-200 border-t border-slate-200">
            {securityPillars.map((pillar) => (
              <FadeIn key={pillar.title} y={12} className="flex items-start gap-4 py-5">
                <div className="icon-tile h-9 w-9">
                  <pillar.icon className="h-4 w-4" />
                </div>
                <div>
                  {/* h2, not h3: there's no section-level heading above this
                      repeated block, so this is the top heading level here
                      (same classes, so no visual change — fixes a heading-
                      order skip from the page's h1 straight to h3). */}
                  <h2 className="font-heading text-sm font-bold tracking-tight text-slate-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{pillar.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="card-dark surface-navy border-white/10 p-6 sm:p-8">
            <p className="text-xs font-semibold text-slate-400">
              Compliance Status — September 2026
            </p>
            <div className="mt-5 space-y-3">
              {complianceStatus.map((c) => (
                <div
                  key={c.label}
                  className="flex items-center justify-between rounded-lg border border-emerald-500/15 bg-emerald-500/[0.06] px-4 py-3"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span className="text-sm font-medium text-white">{c.label}</span>
                  </div>
                  <span className="text-xs text-emerald-300">{c.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 border-t border-slate-200 py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-display-md">
            How we handle your data
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {dataHandling.map((item) => (
              <li key={item} className="flex items-start gap-3 max-sm:pr-14">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span className="text-sm leading-relaxed text-slate-700">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 border-t border-slate-200 pt-10">
            <h3 className="font-heading text-lg font-bold tracking-tight text-slate-900">
              {complianceNote.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">{complianceNote.body}</p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have a security questionnaire to complete?"
        subtitle="Reach out and our team will work through your procurement or compliance requirements directly."
      />
    </>
  );
}
