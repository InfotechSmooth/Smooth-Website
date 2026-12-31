import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";

export default function SmartQuoteComingSoon() {
  return (
    <section id="smartquote" className="container-page scroll-mt-28 py-10">
      <div className="grid gap-6 rounded-2xl border border-blue-200 bg-blue-50 p-6 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <div className="flex items-center gap-3"><FileText className="h-6 w-6 text-blue-700" aria-hidden="true"/><span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700">Coming soon</span></div>
          <h2 className="mt-4 text-display-md">SmartQuote — Quotation management software</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-slate-600">A new product from Smooth Infotech designed to help businesses create professional quotations and manage proposals. SmartQuote is not yet available for purchase.</p>
        </div>
        <Link href="/products/smartquote" className="btn-primary self-start md:self-center">Explore SmartQuote <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link>
      </div>
    </section>
  );
}
