import { LucideIcon } from "lucide-react";

export default function PageHero({
  icon: Icon,
  eyebrow,
  title,
  subtitle,
  compactBottom = false,
}: {
  icon?: LucideIcon;
  eyebrow: string;
  title: string;
  subtitle?: string;
  compactBottom?: boolean;
}) {
  return (
    <section
      className={compactBottom ? "page-hero pt-20 pb-4 lg:pt-24 lg:pb-6" : "page-hero py-20 lg:py-24"}
    >
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        {Icon && (
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-blue-200 bg-white text-blue-700">
            <Icon className="h-6 w-6" />
          </div>
        )}
        <p className={`${Icon ? "mt-5" : ""} eyebrow justify-center`}>
          {eyebrow}
        </p>
        <h1 className="mt-3 text-display-lg">{title}</h1>
        {subtitle && <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{subtitle}</p>}
      </div>
    </section>
  );
}
