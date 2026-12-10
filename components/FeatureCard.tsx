import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
}) {
  const content = (
    <>
      <div className="icon-tile">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-heading text-[15px] font-bold tracking-tight text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{description}</p>
      {href && (
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className="card card-hover group block h-full">
        {content}
      </Link>
    );
  }

  return <div className="card h-full">{content}</div>;
}
