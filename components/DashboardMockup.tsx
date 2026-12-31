import {
  LayoutGrid,
  Users,
  Wallet,
  ShieldCheck,
  Clock,
  Settings,
  Search,
  Bell,
  ChevronDown,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const navItems = [
  { icon: LayoutGrid, label: "Dashboard", active: true },
  { icon: Wallet, label: "Payroll" },
  { icon: Users, label: "Employees" },
  { icon: Clock, label: "Attendance" },
  { icon: ShieldCheck, label: "Compliance" },
  { icon: Settings, label: "Settings" },
];

const employees = [
  { name: "Ananya Rao", dept: "Engineering", net: "₹92,400", status: "Processed" },
  { name: "Vikram Shah", dept: "Sales", net: "₹68,150", status: "Processed" },
  { name: "Priya Nair", dept: "Finance", net: "₹78,900", status: "Processed" },
  { name: "Karan Mehta", dept: "Operations", net: "₹55,200", status: "Pending" },
];

const complianceItems = [
  { label: "PF (EPFO)", detail: "Filed on 14 Sep" },
  { label: "ESIC", detail: "Filed on 12 Sep" },
  { label: "TDS / 24Q", detail: "Filed on 10 Sep" },
];

const attendanceBars = [72, 88, 65, 94, 80, 90, 76];

export default function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-navy shadow-[0_24px_60px_-20px_rgba(11,18,32,0.55)]">
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 text-[11px] text-slate-400">app.smoothinfotech.com/dashboard</span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-40 shrink-0 border-r border-white/10 bg-white/[0.02] px-3 py-4 sm:block">
          <div className="mb-4 px-1 text-xs font-bold text-white">
            SmoothInfotech
          </div>
          <nav className="space-y-0.5">
            {navItems.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium ${
                  item.active
                    ? "bg-blue-600 text-white"
                    : "text-slate-400"
                }`}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </div>
            ))}
          </nav>
        </div>

        {/* Main content */}
        <div className="flex-1 bg-slate-50 p-4 sm:p-5">
          {/* Top bar */}
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-bold text-slate-900">Payroll Run — September 2026</p>
              <p className="text-[11px] text-slate-500">Mumbai HQ · 248 employees</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-400 sm:flex">
                <Search className="h-3 w-3" />
                <span className="text-[10px]">Search</span>
              </div>
              <div className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white">
                <Bell className="h-3 w-3 text-slate-500" />
              </div>
              <div className="flex items-center gap-1 rounded-full bg-white px-1.5 py-1 pr-2">
                <div className="h-5 w-5 rounded-full bg-blue-600" />
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </div>
            </div>
          </div>

          {/* Stat tiles */}
          <div className="mb-4 grid grid-cols-4 gap-2.5">
            <div className="rounded-xl border border-slate-200 bg-white p-2.5">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">Net Payroll</p>
              <p className="mt-1 text-[15px] font-bold text-slate-900">₹1.42Cr</p>
              <p className="mt-0.5 flex items-center gap-0.5 text-[9px] font-medium text-emerald-600">
                <ArrowUpRight className="h-2.5 w-2.5" /> On schedule
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2.5">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">Employees</p>
              <p className="mt-1 text-[15px] font-bold text-slate-900">248</p>
              <p className="mt-0.5 text-[9px] font-medium text-slate-400">244 processed</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2.5">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">Attendance</p>
              <p className="mt-1 text-[15px] font-bold text-slate-900">96.2%</p>
              <p className="mt-0.5 text-[9px] font-medium text-emerald-600">This month</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-emerald-700">Compliance</p>
              <p className="mt-1 flex items-center gap-1 text-[15px] font-bold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> Filed
              </p>
              <p className="mt-0.5 text-[9px] font-medium text-emerald-600">PF · ESIC · TDS</p>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2.5">
            {/* Employee table */}
            <div className="col-span-3 rounded-xl border border-slate-200 bg-white p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10px] font-bold text-slate-900">Payroll Status</p>
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-semibold text-blue-600">
                  4 of 248
                </span>
              </div>
              <div className="space-y-1.5">
                {employees.map((e) => (
                  <div key={e.name} className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5">
                    <div className="flex items-center gap-1.5">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-navy text-[8px] font-bold text-white">
                        {e.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-[9.5px] font-semibold text-slate-900 leading-tight">{e.name}</p>
                        <p className="text-[8.5px] text-slate-400 leading-tight">{e.dept}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9.5px] font-semibold text-slate-700">{e.net}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${
                          e.status === "Processed"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {e.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: attendance chart + compliance */}
            <div className="col-span-2 space-y-2.5">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="mb-2 text-[10px] font-bold text-slate-900">Weekly Attendance</p>
                <div className="flex h-12 items-end gap-1">
                  {attendanceBars.map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm ${i === 3 ? "bg-blue-600" : "bg-blue-200"}`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="mb-2 text-[10px] font-bold text-slate-900">Statutory Filings</p>
                <div className="space-y-1.5">
                  {complianceItems.map((c) => (
                    <div key={c.label} className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                        <span className="text-[9px] font-medium text-slate-700">{c.label}</span>
                      </div>
                      <span className="text-[8px] text-slate-400">{c.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
