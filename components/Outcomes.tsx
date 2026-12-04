const outcomes = [
  { value: "1 click", label: "To process payroll for your entire team, every cycle" },
  { value: "Zero", label: "Manual statutory calculations — PF, ESIC, TDS and PT" },
  { value: "24/7", label: "Employee self-service for payslips, leave and attendance" },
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
            <p className="font-heading text-4xl font-bold tracking-tight text-navy sm:text-5xl">{o.value}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{o.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
