import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function CtaBanner({
  title = "Ready to transform your HR operations?",
  subtitle = "Let's build a smarter, more compliant workplace together.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="prestige-horizon surface-navy border-t border-white/[0.06]">
      <FadeIn className="mx-auto max-w-2xl px-6 py-20 text-center lg:px-8">
        <h2 className="text-display-md !text-white">{title}</h2>
        <p className="mt-3 text-slate-400">{subtitle}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn-primary">
            Request Demo
          </Link>
          <Link href="/contact" className="btn-secondary-invert">
            Contact Us
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
