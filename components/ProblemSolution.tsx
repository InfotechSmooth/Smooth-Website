import { X, Check } from "lucide-react";

const problems = [
  "Salaries calculated by hand in Excel, every single month",
  "PF, ESIC and TDS deadlines tracked on sticky notes — and sometimes missed",
  "Payslips emailed one by one, and HR fields the same questions on repeat",
  "No visibility into payroll cost or compliance status until month-end",
];

const solutions = [
  "One-click payroll for your entire team, with pay heads configured once",
  "Statutory contributions auto-calculated, with filing reminders before deadlines",
  "Employees pull their own payslips and leave balances from a self-service portal",
  "Live dashboards show payroll cost, attendance and compliance status any day of the month",
];

export default function ProblemSolution() {
  return (
    <section className="container-page section-y">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow eyebrow-neutral justify-center">The shift</p>
        <h2 className="mt-3 text-display-md">
          From spreadsheet payroll to something you can trust
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 lg:grid-cols-2">
        <div className="bg-white p-8 sm:p-10">
          <p className="text-xs font-semibold text-slate-600">
            Without SmartPayroll
          </p>
          <ul className="mt-6 space-y-5">
            {problems.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100">
                  <X className="h-3 w-3 text-slate-400" />
                </span>
                <span className="text-sm leading-relaxed text-slate-500">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="surface-navy border-t border-white/[0.06] p-8 sm:border-t-0 sm:border-l sm:p-10">
          <p className="text-xs font-semibold text-blue-400">
            With SmartPayroll
          </p>
          <ul className="mt-6 space-y-5">
            {solutions.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-500/15">
                  <Check className="h-3 w-3 text-emerald-400" />
                </span>
                <span className="text-sm leading-relaxed text-slate-200">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
