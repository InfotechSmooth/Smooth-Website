import type { MetadataRoute } from "next";
import { products } from "@/lib/data";
import { webDevelopmentPath } from "@/lib/web-development";
import { blogPosts } from "@/lib/blog-data";

const siteUrl = "https://www.smoothinfotech.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/products/smartquote",
    "/services",
    webDevelopmentPath,
    "/pricing",
    "/resources",
    "/careers",
    "/contact",
    "/security",
    "/integrations",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    ...(["", "/services", webDevelopmentPath, "/contact", "/careers"].includes(path) ? { lastModified: new Date("2026-12-30") } : ["/about", "/products", "/products/smartquote", "/resources"].includes(path) ? { lastModified: new Date("2026-12-29") } : ["/security"].includes(path) ? { lastModified: new Date("2026-12-28") } : {}),
  }));

  const productRoutes = products.map((p) => ({
    url: `${siteUrl}/products/${p.slug}`,
    lastModified: new Date("2026-12-29"),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${siteUrl}/resources/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
