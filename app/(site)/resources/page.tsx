import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import CtaBanner from "@/components/CtaBanner";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";


export const metadata = pageMetadata({
  title: "Payroll, Compliance & Business Software Guides",
  description:
    "Practical guides on payroll, HR, statutory compliance, accounting and quotation management for growing Indian businesses.",
  path: "/resources",
});

export default async function ResourcesPage() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        icon={BookOpen}
        eyebrow="Resources"
        title="Payroll & business software, explained"
        subtitle="Practical guides on payroll, HR, compliance, accounting and sales workflows for growing Indian businesses."
      />

      <section className="container-page section-y">
        {featured && (
          <Link
            href={`/resources/${featured.slug}`}
            className="group block rounded-xl surface-navy p-8 transition-colors hover:bg-navy-ink sm:p-10"
          >
            <span className="tag border-white/10 bg-white/[0.06] font-semibold text-blue-400">
              Latest in {featured.category}
            </span>
            <h2 className="mt-4 text-display-md !text-white">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">{featured.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span>{featured.readTime}</span>
              <span>
                {new Date(featured.publishedAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-white">
                Read more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        )}

        <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
          {rest.map((post) => (
            <FadeIn key={post.slug} y={12}>
            <Link
              href={`/resources/${post.slug}`}
              className="group grid grid-cols-1 gap-1 py-6 sm:grid-cols-12 sm:items-center sm:gap-4"
            >
              <div className="sm:col-span-3">
                <span className="text-xs font-semibold text-blue-600">
                  {post.category}
                </span>
                <p className="mt-1 text-xs text-slate-600">
                  {post.readTime} ·{" "}
                  {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="sm:col-span-8">
                <h2 className="font-heading text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600">
                  {post.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">{post.excerpt}</p>
              </div>
              <div className="hidden sm:col-span-1 sm:flex sm:justify-end">
                <ArrowRight className="h-4 w-4 text-blue-600 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
