import { LucideIcon } from "lucide-react";

export default function PageHero({
  icon: Icon,
  eyebrow,
  title,
  subtitle,
}: {
  icon?: LucideIcon;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section
      className="py-20 lg:py-24"
      style={{ background: "radial-gradient(90% 100% at 50% 0%, rgba(4,10,30,0.55) 0%, rgba(4,10,30,0.2) 55%, transparent 100%)" }}
    >
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        {Icon && (
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-blue-400">
            <Icon className="h-6 w-6" />
          </div>
        )}
        <p className={`${Icon ? "mt-5" : ""} eyebrow eyebrow-invert justify-center`}>
          {eyebrow}
        </p>
        <h1 className="mt-3 text-display-lg !text-white">{title}</h1>
        {subtitle && <p className="mt-4 text-[17px] leading-relaxed text-slate-400">{subtitle}</p>}
      </div>
    </section>
  );
}
