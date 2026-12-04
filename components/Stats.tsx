import { BadgeCheck } from "lucide-react";
import { stats } from "@/lib/data";
import AnimatedCounter from "./AnimatedCounter";

export default function Stats() {
  return (
    <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06] border border-white/[0.06] rounded-xl md:grid-cols-4 md:divide-y-0">
      {stats.map((s) => (
        <div key={s.label} className="px-4 py-6 text-center">
          <div className="flex items-center justify-center gap-1.5">
            <p className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              <AnimatedCounter value={s.value} />
            </p>
            <BadgeCheck className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="mt-1 text-sm text-slate-400">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
