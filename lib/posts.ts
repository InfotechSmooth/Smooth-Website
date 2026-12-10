import { blogPosts, type BlogPost } from "@/lib/blog-data";

// Blog posts live in lib/blog-data.ts. Add a new entry there to publish a post.
export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllPostSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}
