import type { MetadataRoute } from "next";
import { products } from "@/lib/data";
import { blogPosts } from "@/lib/blog-data";

const siteUrl = "https://www.smoothinfotech.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/services",
    "/pricing",
    "/resources",
    "/careers",
    "/contact",
    "/security",
    "/integrations",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const productRoutes = products.map((p) => ({
    url: `${siteUrl}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${siteUrl}/resources/${post.slug}`,
    lastModified: new Date(post.publishedAt),
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
