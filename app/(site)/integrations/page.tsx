import { Plug } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { integrations } from "@/lib/integrations-data";
import { pageMetadata } from "@/lib/seo";

const categories = Array.from(new Set(integrations.map((i) => i.category)));

export const metadata = pageMetadata({
  title: "Biometric Attendance & Payroll Integrations",
  description:
    "SmartPayroll integrates with biometric attendance devices, GPS attendance, bank transfer systems and Excel — connect your existing tools to your payroll software.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        icon={Plug}
        eyebrow="Integrations"
        title="Connects with what you already use"
        subtitle="SmartPayroll fits into your existing setup — from the biometric device at reception to the bank you pay salaries through."
      />

      <section className="container-page section-y">
        <div className="space-y-12">
          {categories.map((category) => (
            <FadeIn key={category} y={16}>
              {/* This category label is the real section heading for the
                  integrations listed under it — was a <p>, which skipped
                  straight from the page's h1 to each integration's h3. */}
              <h2 className="text-xs font-semibold text-blue-600">
                {category}
              </h2>
              <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                {integrations
                  .filter((i) => i.category === category)
                  .map((integration) => (
                    <div key={integration.name} className="flex items-start gap-4 py-5">
                      <div className="icon-tile h-9 w-9">
                        <integration.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-heading text-[15px] font-bold tracking-tight text-slate-900">
                            {integration.name}
                          </h3>
                          {integration.status === "available" ? (
                            <span className="tag border-emerald-100 bg-emerald-50 py-0.5 font-semibold text-emerald-700">
                              Available now
                            </span>
                          ) : (
                            <span className="tag border-blue-100 bg-blue-50 py-0.5 font-semibold text-blue-700">
                              On request
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{integration.description}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-slate-200 pt-10 text-center">
          <h3 className="font-heading text-lg font-bold tracking-tight text-slate-900">
            Don&apos;t see the integration you need?
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-slate-500">
            Tell us what system you&apos;d like SmartPayroll to connect with and
            we&apos;ll let you know what&apos;s possible.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Ready to connect your systems?"
        subtitle="Talk to our team about which integrations fit your setup."
      />
    </>
  );
}
