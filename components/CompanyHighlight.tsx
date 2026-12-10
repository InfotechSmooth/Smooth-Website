import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { stats } from "@/lib/data";

const points = [
  "30+ years serving businesses across India",
  "In-house support team, not outsourced call centres",
  "Cloud and on-premise deployment options",
];

export default function CompanyHighlight() {
  const clients = stats.find((s) => s.label === "Happy Clients");
  const years = stats.find((s) => s.label === "Years of Excellence");

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-8 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.18)]">
      <div className="flex items-center gap-3">
        <Image
          src="/genesis-emblem.png"
          alt="Smooth Infotech"
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
        />
        <p className="font-heading text-[17px] font-bold tracking-tight text-slate-900">SmoothInfotech</p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-6">
        <div>
          <p className="font-heading text-3xl font-bold tracking-tight text-slate-900">{years?.value}</p>
          <p className="mt-1 text-sm text-slate-500">Years of Excellence</p>
        </div>
        <div>
          <p className="font-heading text-3xl font-bold tracking-tight text-slate-900">{clients?.value}</p>
          <p className="mt-1 text-sm text-slate-500">Businesses Served</p>
        </div>
      </div>

      <ul className="mt-8 space-y-3 border-t border-slate-100 pt-6">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
