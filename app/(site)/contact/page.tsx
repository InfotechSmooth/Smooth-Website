import { MapPin, Mail, Phone, Clock, MessageCircle } from "lucide-react";
import { officeInfo } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us | Request a Payroll Software Demo",
  description: "Get in touch with Smooth Infotech for payroll software product inquiries, demos and support.",
  path: "/contact",
});

const contactCards = [
  { icon: MapPin, title: "Our Office", body: officeInfo.address },
  { icon: Mail, title: "Email Us", body: officeInfo.email, href: `mailto:${officeInfo.email}` },
  { icon: Phone, title: "Call Us", body: officeInfo.phone, href: officeInfo.phoneHref, footer: officeInfo.hours },
  { icon: Clock, title: "Support Hours", body: officeInfo.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Request a demo or contact us"
        subtitle="Have questions about our products? Want to see SmartPayroll in action? Fill in the form and our team will get back to you within 24 hours."
      />

      <section className="container-page section-y">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <FadeIn className="lg:col-span-2" y={16}>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {contactCards.map((card) => (
                <div key={card.title} className="flex items-start gap-4 p-5">
                  <div className="icon-tile h-9 w-9">
                    <card.icon className="h-4 w-4" />
                  </div>
                  <div>
                    {/* h2: no section-level heading precedes this repeated
                        block, so this is the top heading level here (same
                        classes, no visual change). */}
                    <h2 className="font-heading text-sm font-bold tracking-tight text-slate-900">
                      {card.title}
                    </h2>
                    {card.href ? (
                      <a href={card.href} className="mt-0.5 block text-sm text-slate-500 transition-colors hover:text-blue-600">
                        {card.body}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-slate-500">{card.body}</p>
                    )}
                    {card.footer && <p className="mt-0.5 text-xs text-slate-600">{card.footer}</p>}
                  </div>
                </div>
              ))}
            </div>

            <a href={officeInfo.whatsapp} className="btn-secondary mt-4 w-full border-blue-200 text-blue-600 hover:bg-blue-50">
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>

            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
              <iframe
                title="Smooth Infotech office location"
                src="https://www.google.com/maps?q=SMOOTH+INFOTECH+PRIVATE+LIMITED@19.1909777,72.8306064&z=17&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-3" y={16} delay={0.1}>
            <ContactForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
