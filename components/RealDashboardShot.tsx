import Image from "next/image";

export default function RealDashboardShot() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.18)]">
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="ml-3 text-[11px] text-slate-600">app.smoothinfotech.com/dashboard</span>
      </div>
      <div className="relative aspect-[1600/794] w-full bg-white">
        <Image
          src="/product-screenshots/dashboard-real.jpg"
          alt="SmartPayroll admin dashboard showing loan, leave and expense summaries"
          fill
          className="object-cover object-top"
          priority
        />
      </div>
    </div>
  );
}
