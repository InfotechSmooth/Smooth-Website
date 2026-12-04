import Link from "next/link";
import { Lock, KeyRound, DatabaseBackup, CheckCircle2 } from "lucide-react";

const points = [
  { icon: Lock, text: "Payroll and employee data encrypted in transit and at rest" },
  { icon: KeyRound, text: "Role-based access — HR, Finance and Admin each see only what they need" },
  { icon: DatabaseBackup, text: "Automated backups with a documented recovery process" },
];

export default function SecurityTeaser() {
  return (
    <section className="surface-navy border-t border-white/[0.06] py-20 lg:py-24">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow eyebrow-invert">Security &amp; compliance</p>
          <h2 className="mt-3 text-display-md !text-white">
            Your payroll data, handled the way a bank handles yours
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
            Payroll data is some of the most sensitive information a business
            holds. It&apos;s protected at every layer — and every statutory
            calculation stays current with Indian labour law automatically.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p.text} className="flex items-start gap-3">
                <span className="icon-tile-invert h-8 w-8">
                  <p.icon className="h-4 w-4" />
                </span>
                <span className="pt-1.5 text-sm leading-relaxed text-slate-300">{p.text}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/security"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-blue-400"
          >
            See our full security &amp; compliance practices

          </Link>
        </div>

        <div className="card-dark">
          <p className="text-xs font-semibold text-slate-400">
            Compliance Status — September 2026
          </p>
          <div className="mt-5 space-y-3">
            {[
              { label: "Provident Fund (EPFO)", detail: "ECR filed · 14 Sep 2026" },
              { label: "ESIC Contribution", detail: "Filed · 12 Sep 2026" },
              { label: "TDS on Salary / 24Q", detail: "Filed · 10 Sep 2026" },
              { label: "Professional Tax", detail: "Filed · 08 Sep 2026" },
            ].map((c) => (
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
  );
}
