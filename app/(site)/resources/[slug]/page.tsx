import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PortableText } from "@portabletext/react";
import { getAllPostSlugs, getPostBySlug } from "@/lib/sanity-posts";
import { urlForImage } from "@/sanity/lib/image";
import CtaBanner from "@/components/CtaBanner";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/resources/${slug}`,
    image: post.coverImage ? urlForImage(post.coverImage).width(1200).height(630).url() : undefined,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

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

        <h1 className="mt-4 text-display-lg">
          {post.title}
        </h1>

        {post.coverImage && (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl">
            <Image
              src={urlForImage(post.coverImage).width(1200).height(675).url()}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="prose prose-slate prose-site mt-8 max-w-none prose-p:text-slate-700 prose-p:leading-relaxed">
          <PortableText value={post.body} />
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
