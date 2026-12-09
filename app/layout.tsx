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
    default: "Payroll Software India | Smooth Infotech — SmartPayroll",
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
    title: "Payroll Software India | Smooth Infotech — SmartPayroll",
    description:
      "Payroll software, HRMS, PF/ESIC compliance and GST accounting software for businesses across India. Cloud and desktop payroll management with automatic statutory updates.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Payroll Software India | Smooth Infotech — SmartPayroll",
    description:
      "Payroll software, HRMS, PF/ESIC compliance and GST accounting software for businesses across India.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Smooth Infotech Private Limited",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    "Payroll software, HRMS, PF/ESIC compliance and GST accounting software provider for businesses across India.",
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
  name: "Smooth Infotech",
  url: siteUrl,
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SmartPayroll",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Windows",
  description:
    "Cloud and desktop payroll software for Indian businesses with PF, ESIC, TDS and PT compliance automation.",
  // No "offers" block: actual pricing varies by employee count and
  // products selected (see /pricing), so there is no single real price to
  // report here — a placeholder like "0" would be an invented/misleading
  // business claim in structured data.
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <AnalyticsConsent />
      </body>
    </html>
  );
}
