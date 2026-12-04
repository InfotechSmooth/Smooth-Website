import PageHero from "@/components/PageHero";
import { officeInfo } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: "Terms governing the use of the Smooth Infotech website.",
  path: "/terms",
});

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: `These Terms of Service ("Terms") govern your use of the Smooth Infotech Private Limited ("Smooth Infotech", "we", "us") website. By accessing or using this website, you agree to be bound by these Terms. If you do not agree, please do not use this website.`,
  },
  {
    title: "2. About This Website",
    body: `This website provides information about Smooth Infotech's products and services, including SmartPayroll Cloud, SmartPayroll Desktop, SmartPFESIC, SmartFA and SmartPLS. It is intended to help visitors learn about our offerings, request demonstrations, and contact our team. Use of our actual software products is governed by a separate customer agreement entered into at the time of purchase or subscription, not by these Terms.`,
  },
  {
    title: "3. Acceptable Use",
    body: `You agree to use this website only for lawful purposes. You may not attempt to gain unauthorized access to any part of the website, interfere with its operation, or use it to transmit harmful or unlawful content.`,
  },
  {
    title: "4. Intellectual Property",
    body: `All content on this website — including text, graphics, logos and product names — is the property of Smooth Infotech Private Limited or its licensors, and is protected by applicable intellectual property laws. You may not reproduce, distribute or create derivative works from this content without our prior written consent.`,
  },
  {
    title: "5. Accuracy of Information",
    body: `We aim to keep the information on this website accurate and up to date, but we make no warranty that it is complete, error-free, or current at all times. Product features, pricing structures and availability described on this website are subject to change and should be confirmed directly with our team before you rely on them.`,
  },
  {
    title: "6. Third-Party Links",
    body: `This website may contain links to third-party websites for your convenience. We do not control and are not responsible for the content or practices of any linked third-party website.`,
  },
  {
    title: "7. Limitation of Liability",
    body: `To the fullest extent permitted by law, Smooth Infotech shall not be liable for any indirect, incidental or consequential damages arising from your use of this website. Nothing in these Terms limits liability that cannot be excluded under applicable Indian law.`,
  },
  {
    title: "8. Governing Law",
    body: `These Terms are governed by the laws of India, and any disputes arising from them shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.`,
  },
  {
    title: "9. Changes to These Terms",
    body: `We may revise these Terms from time to time. The "last updated" date below reflects the most recent revision. Continued use of this website after changes constitutes acceptance of the updated Terms.`,
  },
  {
    title: "10. Contact Us",
    body: `Questions about these Terms can be directed to ${officeInfo.email} or ${officeInfo.phone}, or in writing to ${officeInfo.address}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        subtitle="Last updated: September 2026"
      />

      <section className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-heading text-lg font-bold tracking-tight text-slate-900">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
