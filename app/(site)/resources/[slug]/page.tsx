import JsonLd from "@/components/JsonLd";
import { resourceContent } from "@/lib/resource-content";
import { products } from "@/lib/data";
import { siteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllPostSlugs, getPostBySlug } from "@/lib/posts";
import CtaBanner from "@/components/CtaBanner";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/resources/${slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const content = resourceContent[slug];
  const url = `${siteUrl}/resources/${slug}`;
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: post.title, path: `/resources/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", "@id": `${url}#article`, headline: post.title, description: post.excerpt, url, mainEntityOfPage: url, datePublished: post.publishedAt, ...(post.updatedAt ? { dateModified: post.updatedAt } : {}), publisher: { "@id": `${siteUrl}/#organization` } }} />
      <article className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-navy"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Resources
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          <span className="tag border-blue-100 bg-blue-50 py-1 font-semibold text-blue-600">
            {post.category}
          </span>
          <span className="text-slate-500">{post.readTime}</span>
          <span className="text-slate-500">
            {new Date(post.publishedAt).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        {post.updatedAt && <p className="mt-2 text-xs text-slate-600">Updated {new Date(post.updatedAt).toLocaleDateString("en-IN", { year:"numeric",month:"long",day:"numeric" })}</p>}
        <h1 className="mt-4 text-display-lg">
          {post.title}
        </h1>

        <div className="prose prose-slate prose-site mt-8 max-w-none prose-p:text-slate-700 prose-p:leading-relaxed">
          {post.body.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {content?.sections?.map(section => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(p => <p key={p}>{p}</p>)}{section.list && <ul>{section.list.map(item => <li key={item}>{item}</li>)}</ul>}</section>)}
          {content?.sources && <section><h2>Official reference portals</h2><p>Verify current rules, rates, formats and deadlines with the relevant authority.</p><ul>{content.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a></li>)}</ul></section>}
          {content && (content.products.length > 0 || content.upcomingSmartQuote) && <section><h2>Explore relevant Smooth Infotech products</h2><ul>{content.products.map(slug => {const product = products.find(p => p.slug === slug); return product ? <li key={slug}><Link href={`/products/${slug}`}>{product.name}</Link> — {product.category}</li> : null;})}{content.upcomingSmartQuote && <li><Link href="/products/smartquote">SmartQuote (coming soon)</Link> — upcoming quotation management software, not yet available for purchase.</li>}</ul></section>}
          {content?.related?.length ? <section><h2>Related guides</h2><ul>{content.related.map(slug => {const related = getPostBySlug(slug); return related ? <li key={slug}><Link href={`/resources/${slug}`}>{related.title}</Link></li> : null;})}</ul></section> : null}

        </div>
      </article>

      <CtaBanner />
    </>
  );
}
