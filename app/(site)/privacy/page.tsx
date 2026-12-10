import PageHero from "@/components/PageHero";
import { officeInfo } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Smooth Infotech collects, uses and protects your data.",
  path: "/privacy",
});

const sections = [
  {
    title: "1. Introduction",
    body: `Smooth Infotech Private Limited ("Smooth Infotech", "we", "us") provides payroll, HR, attendance and accounting software to businesses across India. This Privacy Policy explains what information we collect through this website and our products, how we use it, and the choices you have. By using this website or our products, you agree to the practices described here.`,
  },
  {
    title: "2. Information We Collect",
    body: `We collect information you provide directly — such as your name, company name, email address and phone number when you request a demo, contact us, or apply for a role. If your organization uses our software, your organization's authorized users may input employee data (such as names, salary details, attendance records and statutory identifiers like PF/UAN or ESIC numbers) into the product on your organization's behalf. We also collect limited technical information automatically, such as browser type and pages visited, to help us maintain and improve this website.`,
  },
  {
    title: "3. How We Use Information",
    body: `We use the information we collect to respond to inquiries, provide product demonstrations, deliver and support our software, process job applications, send updates about statutory or product changes, and improve our website and services. We do not sell personal information to third parties.`,
  },
  {
    title: "4. Payroll & Employee Data",
    body: `Where our software is used to process payroll or HR data on behalf of a customer organization, that organization remains the data controller for its employees' information, and Smooth Infotech acts as a data processor under the customer's instructions. Access to this data is restricted to authorized personnel on a need-to-know basis, consistent with the practices described on our Security & Compliance page.`,
  },
  {
    title: "5. Data Sharing",
    body: `We do not share personal information with third parties except: with service providers who help us operate our website and business (under confidentiality obligations), where required by law or a valid legal process, or with your consent.`,
  },
  {
    title: "6. Data Retention",
    body: `We retain contact and inquiry information for as long as needed to respond to your request and maintain business records, and in line with applicable statutory record-keeping requirements for payroll and compliance data processed through our products.`,
  },
  {
    title: "7. Your Rights",
    body: `You may request access to, correction of, or deletion of personal information you have shared with us directly, subject to applicable law and any statutory retention obligations. To make a request, contact us using the details below.`,
  },
  {
    title: "8. Cookies",
    body: `With your permission, this website uses Google Analytics 4, provided by Google LLC, to measure visits, pages viewed, approximate location, device information, traffic sources and interactions such as contact link clicks and successful demo requests. Google may process cookie identifiers and technical information to provide these reports. We do not intentionally send contact form contents or customer contact details to Analytics. Analytics is optional; reject it or change your choice using Cookie settings in the footer. Your choice is stored locally in your browser. You can also manage cookies in your browser settings. For more information see https://policies.google.com/privacy and https://policies.google.com/technologies/partner-sites.`,
  },
  {
    title: "9. Children's Privacy",
    body: `This website and our products are intended for business use by adults and are not directed at children. We do not knowingly collect personal information from children.`,
  },
  {
    title: "10. Changes to This Policy",
    body: `We may update this Privacy Policy from time to time. The "last updated" date below reflects the most recent revision. Continued use of this website after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: "11. Contact Us",
    body: `If you have questions about this Privacy Policy or how your information is handled, contact us at ${officeInfo.email} or ${officeInfo.phone}, or write to us at ${officeInfo.address}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Last updated: December 2026"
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
