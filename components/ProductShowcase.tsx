import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import { productIcons } from "@/lib/icons";

export default function ProductShowcase() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="hidden grid-cols-12 gap-4 border-b border-slate-200 bg-slate-50 px-6 py-3 text-xs font-semibold text-slate-600 sm:grid">
        <div className="col-span-4">Product</div>
        <div className="col-span-3">Category</div>
        <div className="col-span-4">Best for</div>
        <div className="col-span-1"></div>
      </div>
      <div className="divide-y divide-slate-100">
        {products.map((p) => {
          const Icon = productIcons[p.icon];
          return (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group grid grid-cols-1 items-center gap-3 px-6 py-5 transition-colors hover:bg-slate-50 sm:grid-cols-12 sm:gap-4"
            >
              <div className="flex items-center gap-3 sm:col-span-4">
                <div className="icon-tile">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-heading text-[15px] font-bold tracking-tight text-slate-900">{p.name}</p>
              </div>
              <div className="sm:col-span-3">
                <span className="text-xs font-semibold text-blue-600">
                  {p.category}
                </span>
              </div>
              <p className="text-sm text-slate-500 sm:col-span-4">{p.tagline}</p>
              <div className="flex items-center gap-1 text-sm font-semibold text-blue-600 sm:col-span-1 sm:justify-end">
                <span className="sm:hidden">Explore</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
