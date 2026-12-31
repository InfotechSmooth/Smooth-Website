import type { Metadata } from "next";

export const siteUrl = "https://www.smoothinfotech.com";
export const siteName = "Smooth Infotech";

/**
 * Builds a consistent, complete Metadata object for a single page: title,
 * description, a canonical URL (fixes a real gap — no page previously set
 * one), and page-specific Open Graph / Twitter data (previously every
 * inner page silently inherited the homepage's OG title & description from
 * the root layout, so link previews for /about, /pricing, etc. all showed
 * the homepage's copy instead of their own).
 *
 * `path` is the route relative to the site root, e.g. "/about" or
 * "/products/smartpayroll-cloud". Use "" for the homepage.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  /** Optional absolute or root-relative OG image path; falls back to the site default. */
  image?: string;
}): Metadata {
  const url = `${siteUrl}${path || "/"}`;
  // No dedicated 1200x630 social-share banner exists in the project assets
  // yet, so this falls back to the real company logo rather than a
  // fabricated graphic. A proper wide banner would preview better on
  // social/chat links — flagged in the audit report as a nice-to-have.
  const ogImage = image ?? "/logo.png";

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName,
      title,
      description,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/** Builds a valid schema.org BreadcrumbList JSON-LD object for a page trail. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

/** For pages whose title already contains the brand: stops the root "%s | Smooth Infotech" template adding it twice. */
export function withAbsoluteTitle(m: Metadata): Metadata {
  return { ...m, title: { absolute: String(m.title) } };
}
