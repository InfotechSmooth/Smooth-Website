import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "./globals.css";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import MotionProvider from "@/components/MotionProvider";

const siteUrl = "https://www.smoothinfotech.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Payroll & HRMS Software India | Smooth Infotech",
    template: "%s | Smooth Infotech",
  },
  description:
    "Payroll software, HRMS, PF/ESIC compliance and GST accounting software for businesses across India. Cloud and desktop payroll management with automatic statutory updates.",
  keywords: [
    "payroll software India",
    "HR payroll software",
    "cloud payroll software India",
    "HRMS software India",
    "PF ESIC compliance software",
    "statutory compliance software India",
    "attendance management software",
    "GST accounting software India",
    "payroll management system",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Smooth Infotech",
    title: "Payroll & HRMS Software India | Smooth Infotech",
    description:
      "Payroll software, HRMS, PF/ESIC compliance and GST accounting software for businesses across India. Cloud and desktop payroll management with automatic statutory updates.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Payroll & HRMS Software India | Smooth Infotech",
    description:
      "Payroll software, HRMS, PF/ESIC compliance and GST accounting software for businesses across India.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Smooth Infotech Private Limited",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    "Payroll software, HRMS, PF/ESIC compliance, GST accounting software and custom web development services for businesses across India.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No.5, Gokul Building, Evershine Nagar, Malad West",
    addressLocality: "Mumbai",
    postalCode: "400064",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-85912-83762",
    contactType: "sales",
    email: "info@smoothinfotech.com",
  },
  sameAs: [
    "https://www.linkedin.com/company/smooth-infotech-private-limited/",
    "https://www.youtube.com/@SmoothInfotech",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  publisher: { "@id": `${siteUrl}/#organization` },
  name: "Smooth Infotech",
  url: siteUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <noscript><style>{".blueprint-intro{display:none!important}html:not([data-intro-seen]) body:has(> .blueprint-intro){overflow:visible!important}.theme-indigo [style*=\"opacity:0\"]{opacity:1!important;transform:none!important}"}</style></noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <AnalyticsConsent />
      </body>
    </html>
  );
}
