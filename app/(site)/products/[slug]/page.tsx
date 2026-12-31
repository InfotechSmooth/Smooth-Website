import NeuralWorkflow from "@/components/NeuralWorkflow";
import { workflows } from "@/lib/workflows";
import { productSeo, softwareJsonLd } from "@/lib/product-seo";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { products } from "@/lib/data";
import { productIcons } from "@/lib/icons";
import CtaBanner from "@/components/CtaBanner";
import FadeIn from "@/components/FadeIn";
import ProductCard from "@/components/ProductCard";
import MobileAppShowcase from "@/components/MobileAppShowcase";
import AppStoreBadges from "@/components/AppStoreBadges";
import FeatureGrid from "@/components/FeatureGrid";
import LivingInterface from "@/components/LivingInterface";
import Tilt3D from "@/components/Tilt3D";
import { pageMetadata, breadcrumbJsonLd, withAbsoluteTitle } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  const seo = productSeo[slug];
  return withAbsoluteTitle(pageMetadata({
    title: seo?.title ?? `${product.name} | Smooth Infotech`,
    description: seo?.description ?? product.description,
    path: `/products/${product.slug}`,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const seo = productSeo[slug];
  const schema = softwareJsonLd(slug, product.name);
  const Icon = productIcons[product.icon];
  const otherProducts = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      {schema && <JsonLd data={schema} />}
      <div className={`living-page living-${product.slug}`}>
      <section className={`product-hero product-${product.slug} py-16 lg:py-20`}>
        <div className="container-page">
          <nav className="text-sm text-slate-600">
            <Link href="/products" className="transition-colors hover:text-blue-700">Products</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-slate-900">{product.name}</span>
          </nav>

          <div className={`mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 living-hero-grid`}>
            <div className="max-w-xl">
              <div className="flex items-start gap-4">
                <div className="icon-tile h-14 w-14">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <p className="living-kicker">
                    {product.category}
                  </p>
                  <h1 className="mt-1 text-display-lg living-title">
                    {seo?.h1 ?? product.name}
                  </h1>
                  <p className="mt-2 text-lg text-slate-600">{product.tagline}</p>
                </div>
              </div>

              <p className="mt-6 leading-relaxed text-slate-600">{seo?.description ?? product.description}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">
                  Request a Demo
                </Link>
                <a href="#product-features" className="btn-secondary">Explore features</a>
              </div>

            </div>

            <LivingInterface product={product} />
          </div>
        </div>
      </section>

      {workflows[product.slug] && <NeuralWorkflow workflow={workflows[product.slug]} />}

      {product.heroImage && product.slug !== "smartpayroll-cloud" && (
        <section className="py-12">
          <div className="container-page max-w-4xl">
            {product.heroImage.startsWith("/product-screenshots/") ? (
                // Genuine product screenshot — framed like a real browser window,
                // not a stylized dark tile, since the image itself is a plain
                // light-UI capture rather than marketing artwork.
                <Tilt3D>
                <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)]">
                  <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="ml-3 text-[11px] text-slate-600">app.smoothinfotech.com/dashboard</span>
                  </div>
                  <Image
                    src={product.heroImage}
                    alt={`${product.name} dashboard screenshot`}
                    width={1600}
                    height={794}
                    className="w-full"
                  />
                </div>
                </Tilt3D>
              ) : (
                <div className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)]">
                  <Image
                    src={product.heroImage}
                    alt={`${product.name} marketing illustration`}
                    width={1200}
                    height={800}
                    className="w-full"
                  />
                </div>
              )}
          </div>
        </section>
      )}

      {seo && <section className="container-page pt-14 pb-4"><h2 className="text-display-md">Who is {product.name} for?</h2><p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{seo.bestFor}</p><div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-blue-700"><Link href="/pricing">View pricing</Link><Link href="/contact">Discuss your requirements</Link></div></section>}
      <div id="product-features" className="scroll-mt-28"><FeatureGrid product={product} heading={seo?.featureHeading} /></div>

      {product.slug === "smartpayroll-cloud" && (
        <section className="bg-slate-50 border-y border-slate-200 section-y">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center">On your phone too</p>
              <h2 className="mt-3 text-display-md">
                Manage payroll and attendance on the go
              </h2>
              <p className="mt-4 leading-relaxed text-slate-500">
                The SmartPayroll mobile app lets employees punch attendance
                with location tracking, apply for leave, view payslips, and
                raise queries — all from their phone.
              </p>
            </div>
            <div className="mt-12">
              <MobileAppShowcase />
            </div>
            <div className="mt-10">
              <AppStoreBadges />
            </div>
          </div>
        </section>
      )}

      {product.slug === "smartpayroll-desktop" && (
        <section className="bg-slate-50 border-y border-slate-200 py-16">
          <div className="mx-auto max-w-2xl px-6 lg:px-8">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <Image
                src="/product-screenshots/sample-payslip.jpg"
                alt="Sample payslip generated by SmartPayroll Desktop"
                width={823}
                height={762}
                className="w-full"
              />
            </div>
            <p className="mt-3 text-center text-xs text-slate-600">
              Sample payslip generated by SmartPayroll — employee details shown are illustrative, not a real record.
            </p>
          </div>
        </section>
      )}

      <section className="container-page section-y">
        <h2 className="text-display-md">Everything included</h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span className="text-sm leading-relaxed text-slate-700">{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-slate-50 border-t border-slate-200 py-16">
        <div className="container-page">
          <h2 className="text-display-md">Explore our other products</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherProducts.map((p, i) => (
              <FadeIn key={p.slug} delay={(i % 3) * 0.08} y={16}>
                <ProductCard product={p} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {seo && <section className="container-page pt-14">
        <h2 className="text-display-md">Related guides</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">{seo.guidePaths.map(g => <li key={g.path}><Link className="block rounded-xl border border-slate-200 bg-white p-4 font-medium text-blue-700 hover:border-blue-300" href={`/resources/${g.path}`}>{g.label} →</Link></li>)}</ul>
      </section>}
      {seo && <FaqSection title={`Frequently asked questions about ${product.name}`} questions={seo.faqs}/>}
      <CtaBanner
        title={`Ready to get started with ${product.name}?`}
        subtitle="Book a personalised walkthrough with our team."
      />
      </div>
    </>
  );
}
