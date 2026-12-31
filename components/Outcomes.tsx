const outcomes = [
  { value: "Payroll", label: "Repeatable salary processing with configurable pay structures" },
  { value: "Compliance", label: "Support for PF, ESIC, TDS and PT calculations" },
  { value: "Self-service", label: "Employee access to payslips, leave and attendance" },
];

export default function Outcomes() {
  return (
    <section className="container-page section-y">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow justify-center">What changes</p>
        <h2 className="mt-3 text-display-md">
          What switching to SmartPayroll looks like
        </h2>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
        {outcomes.map((o, i) => (
          <div key={o.label} className={`text-center ${i !== 0 ? "sm:border-l sm:border-slate-200 sm:pl-10" : ""}`}>
            <p className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">{o.value}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{o.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
