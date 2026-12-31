import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, ShoppingCart, Code2, Cloud, LayoutDashboard, Layers3, RefreshCw, Wrench, CheckCircle2 } from "lucide-react";
import { pageMetadata, withAbsoluteTitle, breadcrumbJsonLd, siteUrl } from "@/lib/seo";
import { webDevelopmentPath, webDevelopmentInterest, webDevelopmentServices, webDevelopmentSteps, webDevelopmentFaqs } from "@/lib/web-development";
import { workflows } from "@/lib/workflows";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import NeuralWorkflow from "@/components/NeuralWorkflow";
import WebDevelopmentVisual from "@/components/WebDevelopmentVisual";
import ContactForm from "@/components/ContactForm";
import DevelopmentTechnologyStack from "@/components/DevelopmentTechnologyStack";
import WebsiteDesignShowcase from "@/components/WebsiteDesignShowcase";

const title = "Custom Website & Web Application Development India | Smooth Infotech";
const description = "Custom website development in Mumbai for businesses across India. Explore corporate websites, e-commerce, web applications, SaaS, redesign and maintenance.";
const url = siteUrl + webDevelopmentPath;
export const metadata: Metadata = withAbsoluteTitle(pageMetadata({ title, description, path: webDevelopmentPath }));

const serviceIcons = [Building2, ShoppingCart, Code2, Cloud, LayoutDashboard, Layers3, RefreshCw, Wrench] as const;
const principles = [
  { title: "Built around your business", description: "Start with requirements, brand and audience rather than a fixed template." },
  { title: "Responsive and accessible", description: "Plan layouts for phones, tablets and desktops, with keyboard-friendly interactions." },
  { title: "Designed for discoverability", description: "Structure content for people, search engines and AI answer tools, with technical SEO where relevant." },
  { title: "Quality before launch", description: "Review functionality, security and performance against the agreed requirements before handover." },
];

export default function WebDevelopmentPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Custom Website & Web Application Development", path: webDevelopmentPath }])}/>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebPage", "@id": url + "#webpage", url, name: title, description, isPartOf: { "@id": siteUrl + "/#website" }, mainEntity: { "@id": url + "#service" } },
          { "@type": "Service", "@id": url + "#service", name: webDevelopmentInterest, serviceType: "Custom web development", url, description, provider: { "@id": siteUrl + "/#organization" }, areaServed: { "@type": "Country", name: "India" }, hasOfferCatalog: { "@type": "OfferCatalog", name: "Web development services", itemListElement: webDevelopmentServices.map(service => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.title, description: service.description } })) } },
          { "@type": "FAQPage", "@id": url + "#faq", isPartOf: { "@id": url + "#webpage" }, mainEntity: webDevelopmentFaqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }
        ]
      }}/>
      <section className="container-page pb-12 pt-10 lg:pb-16 lg:pt-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
          <Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span><Link href="/services" className="hover:underline">Services</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-medium text-slate-900">Custom web development</span>
        </nav>
        <div className="mt-9 grid gap-9 lg:grid-cols-[1.04fr_1fr] lg:items-center lg:gap-12">
          <div>
            <p className="eyebrow">Web design &amp; engineering</p>
            <h1 className="mt-4 text-display-lg">Custom website development.<br/><span className="prestige-gold">Purpose-built web applications.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">Smooth Infotech provides custom website and web application development for businesses across India. We design around your brand, build around your requirements and plan for your next stage of growth.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#enquiry" className="btn-primary">Discuss your project <ArrowRight className="h-4 w-4" aria-hidden="true"/></a>
              <a href="#web-services" className="btn-secondary">Explore our services</a>
            </div>
            <a href="#design-showcase" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold prestige-gold hover:underline">View design showcase <ArrowRight className="h-4 w-4" aria-hidden="true"/></a>
            <p className="mt-1 text-sm text-slate-600">Based in Mumbai · Projects scoped to your requirements</p>
          </div>
          <WebDevelopmentVisual/>
        </div>
      </section>

      <section id="web-services" className="border-y border-indigo-100 bg-slate-50 section-y scroll-mt-24" aria-labelledby="web-services-title">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow">What we can build</p>
            <h2 id="web-services-title" className="mt-3 text-display-md">Digital solutions for every stage of business.</h2>
            <p className="mt-4 leading-relaxed text-slate-600">From a first business website to complex workflows, choose a project that fits your objectives. Functionality, integrations and maintenance are defined during discovery.</p>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {webDevelopmentServices.map((service, index) => {
              const Icon = serviceIcons[index];
              return <article key={service.title} className="card flex h-full flex-col p-5 sm:p-6">
                <span className="icon-tile h-11 w-11"><Icon className="h-5 w-5" aria-hidden="true"/></span>
                <h3 className="mt-5 font-heading text-lg font-bold leading-snug tracking-tight text-slate-900">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
                <ul className="mt-auto space-y-2 pt-5 text-xs leading-relaxed text-slate-700">
                  {service.examples.map(example => <li key={example} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 prestige-gold" aria-hidden="true"/><span>{example}</span></li>)}
                </ul>
              </article>;
            })}
          </div>
        </div>
      </section>

      <WebsiteDesignShowcase />

      <NeuralWorkflow workflow={workflows["web-development"]}/>

      <section className="surface-navy section-y" aria-labelledby="delivery-title">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Our development process</p>
            <h2 id="delivery-title" className="mt-3 text-display-md text-white">From first conversation to launch.</h2>
            <p className="mt-4 leading-relaxed text-indigo-100">A defined process keeps the requirements, design and delivery aligned.</p>
          </div>
          <ol className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {webDevelopmentSteps.map((step, index) => <li key={step.title} className="rounded-2xl border border-indigo-300/25 bg-white/5 p-6">
              <div className="flex items-center gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-indigo-100">{index + 1}</span><h3 className="font-heading text-lg font-bold text-white">{step.title}</h3></div>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100">{step.description}</p>
            </li>)}
          </ol>
        </div>
      </section>

      <section className="container-page section-y" aria-labelledby="quality-title">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div>
            <p className="eyebrow">What matters in a website</p>
            <h2 id="quality-title" className="mt-3 text-display-md">Thoughtful design. Practical engineering.</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">A website should communicate clearly, work well and support the way your business operates. Explore this Smooth Infotech website as an example of our approach to interactive interfaces and product storytelling.</p>
            <Link href="/" className="mt-6 inline-flex items-center gap-2 font-semibold prestige-gold hover:underline">Explore our own website <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map(item => <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5"><CheckCircle2 className="h-5 w-5 prestige-gold" aria-hidden="true"/><h3 className="mt-3 font-heading text-base font-bold text-slate-900">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p></div>)}
          </div>
        </div>
      </section>

      <DevelopmentTechnologyStack />

      <FaqSection title="Website development frequently asked questions" questions={webDevelopmentFaqs}/>

      <section id="enquiry" className="container-page pb-20 pt-8 scroll-mt-24" aria-labelledby="enquiry-title">
        <div className="grid gap-8 rounded-3xl border border-indigo-200 bg-slate-50 p-5 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-10 lg:p-10">
          <div className="min-w-0">
            <p className="eyebrow">Tell us what you need</p>
            <h2 id="enquiry-title" className="mt-3 text-display-md">Let&apos;s build something for your business.</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">Tell us about the website or web application you have in mind. We can assess the scope and prepare a tailored proposal.</p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
              {["Your business goals and target audience", "Pages, features and integrations you need", "Existing website, project timeline or budget, if known"].map(item => <li key={item} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 prestige-gold" aria-hidden="true"/><span>{item}</span></li>)}
            </ul>
            <p className="mt-6 border-t border-indigo-200/70 pt-5 text-sm text-slate-600">Looking for payroll or another existing product instead? <Link href="/contact" className="font-semibold prestige-gold hover:underline">Contact our product team</Link>.</p>
          </div>
          <ContactForm initialInterest={webDevelopmentInterest}/>
        </div>
      </section>
    </>
  );
}
