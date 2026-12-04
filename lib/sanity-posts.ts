import type { PortableTextBlock } from "sanity";
import { client } from "@/sanity/lib/client";
import { projectId } from "@/sanity/env";
import { blogPosts as seedPosts } from "@/lib/blog-data";

export type SanityPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  coverImage?: { asset: { _ref: string } } | null;
  body: PortableTextBlock[];
};

// Until a real Sanity project is connected (NEXT_PUBLIC_SANITY_PROJECT_ID is
// set), fall back to the static seed posts so the Resources section keeps
// working. Once connected, live Sanity content takes over automatically.
const isSanityConfigured = projectId !== "placeholder-project-id";

const seedAsSanityShape: SanityPost[] = seedPosts.map((p) => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  category: p.category,
  readTime: p.readTime,
  publishedAt: p.publishedAt,
  coverImage: null,
  body: p.body.map((paragraph) => ({
    _type: "block",
    style: "normal",
    children: [{ _type: "span", text: paragraph }],
  })) as unknown as PortableTextBlock[],
}));

const allPostsQuery = `*[_type == "post"] | order(publishedAt desc) {
  "slug": slug.current,
  title,
  excerpt,
  category,
  readTime,
  publishedAt,
  coverImage,
  body
}`;

const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  "slug": slug.current,
  title,
  excerpt,
  category,
  readTime,
  publishedAt,
  coverImage,
  body
}`;

export async function getAllPosts(): Promise<SanityPost[]> {
  if (!isSanityConfigured) return seedAsSanityShape;
  try {
    const posts = await client.fetch<SanityPost[]>(allPostsQuery);
    return posts.length > 0 ? posts : seedAsSanityShape;
  } catch {
    return seedAsSanityShape;
  }
}

export async function getPostBySlug(slug: string): Promise<SanityPost | undefined> {
  if (!isSanityConfigured) return seedAsSanityShape.find((p) => p.slug === slug);
  try {
    const post = await client.fetch<SanityPost | null>(postBySlugQuery, { slug });
    return post ?? seedAsSanityShape.find((p) => p.slug === slug);
  } catch {
    return seedAsSanityShape.find((p) => p.slug === slug);
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await getAllPosts();
  return posts.map((p) => p.slug);
}
