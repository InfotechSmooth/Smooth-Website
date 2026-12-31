import Link from "next/link";
import { Lock, KeyRound, DatabaseBackup, CheckCircle2 } from "lucide-react";

const points = [
  { icon: Lock, text: "Discuss encryption requirements for your deployment." },
  { icon: KeyRound, text: "Review HR, Finance and Admin access permissions." },
  { icon: DatabaseBackup, text: "Confirm backup and recovery arrangements with our team." },
];
export default function SecurityTeaser() {
  return (
    <section className="surface-navy py-20 lg:py-24">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow eyebrow-invert">Security &amp; compliance</p>
          <h2 className="mt-3 text-display-md !text-white">Payroll data security and statutory compliance</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-400">Payroll data is sensitive. Understand the deployment, data access, backup and statutory reporting options that fit your organisation.</p>
          <ul className="mt-7 space-y-4">{points.map(p => <li key={p.text} className="flex items-center gap-3 text-sm text-slate-300"><p.icon className="h-5 w-5 shrink-0 text-blue-400"/>{p.text}</li>)}</ul>
          <Link href="/security" className="mt-8 inline-flex text-sm font-semibold text-white hover:text-blue-400">Explore security &amp; compliance →</Link>
        </div>
        <div className="card-dark">
          <h3 className="font-semibold text-white">Statutory reporting workflows</h3>
          <p className="mt-2 text-sm text-slate-400">Reporting support, subject to the applicable requirements for your business.</p>
          <ul className="mt-5 space-y-3">{["Provident Fund (EPFO)","ESIC contributions","Salary TDS / Form 24Q","Professional Tax"].map(label => <li key={label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] p-3 text-sm text-white"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300"/>{label}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
