import PayrollComparison from "@/components/PayrollComparison";
import FadeIn from "@/components/FadeIn";
import ProductCard from "@/components/ProductCard";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import { products } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Payroll & HRMS Software Products",
  description:
    "SmartPayroll Cloud & Desktop, SmartPFESIC (PF/ESIC compliance software), SmartFA (GST accounting software) and SmartPLS — payroll and HRMS software products for Indian businesses.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Smart software built for Indian businesses"
        subtitle="Five specialized products covering payroll, compliance, accounting and industry-specific operations — on the cloud or on your desktop."
      />

      <section className="container-page py-16">
        {/* Visually hidden: keeps the heading hierarchy sequential (h1 above,
            then each card's h3) without changing the visible design. */}
        <h2 className="sr-only">All products</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <FadeIn key={p.slug} delay={(i % 3) * 0.08} y={16}>
              <ProductCard product={p} />
            </FadeIn>
          ))}
        </div>
      </section>

      <PayrollComparison />
      <CtaBanner />
    </>
  );
}
