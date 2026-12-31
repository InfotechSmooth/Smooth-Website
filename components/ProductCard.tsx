import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product } from "@/lib/data";
import { productIcons } from "@/lib/icons";

export default function ProductCard({ product }: { product: Product }) {
  const Icon = productIcons[product.icon];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="card card-hover group flex h-full flex-col"
    >
      <div className="icon-tile h-12 w-12">
        <Icon className="h-6 w-6" />
      </div>
      <p className="mt-4 text-xs font-semibold text-blue-600">
        {product.category}
      </p>
      <h3 className="mt-1 font-heading text-[17px] font-bold tracking-tight text-slate-900">
        {product.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{product.tagline}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
        Explore
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
