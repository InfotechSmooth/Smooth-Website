import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Calculator, Users, ClipboardList, ArrowRight } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd, withAbsoluteTitle, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import NeuralWorkflow from "@/components/NeuralWorkflow";
import { workflows } from "@/lib/workflows";

const title = "SmartQuote – Quotation Software (Coming Soon) | Smooth Infotech";
const description = "Discover SmartQuote, upcoming quotation management software from Smooth Infotech for Indian businesses. Create quotations and manage proposals. Coming soon.";
export const metadata: Metadata = withAbsoluteTitle(pageMetadata({ title, description, path: "/products/smartquote" }));
const features = [
  { Icon: Users, title: "Client & product details", copy: "Organise client information and the products or services included in a quotation." },
  { Icon: Calculator, title: "Pricing, GST & discounts", copy: "Plan quotation totals with prices, taxes and discounts." },
  { Icon: FileText, title: "Professional quotations", copy: "Create and prepare PDF proposals to share with prospective customers." },
  { Icon: ClipboardList, title: "Quotation status", copy: "Keep track of quotation records and their progress." },
];
const faqs = [
  { question: "What is SmartQuote?", answer: "SmartQuote is an upcoming quotation management product from Smooth Infotech, intended to help Indian businesses prepare professional quotations and manage proposals." },
  { question: "Is SmartQuote available now?", answer: "No. SmartQuote is coming soon. A public launch date has not been announced." },
  { question: "What are the planned features?", answer: "Client details, product and service details, quotation creation, pricing and GST calculations, discounts, PDF proposals and status tracking are planned. Features may change before launch." },
  { question: "How much will SmartQuote cost?", answer: "Pricing has not yet been announced. Contact Smooth Infotech to enquire about the upcoming product." },
];
export default function SmartQuotePage() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name:"Home",path:"/" },{ name:"Products",path:"/products" },{ name:"SmartQuote",path:"/products/smartquote" }])}/>
    <JsonLd data={{ "@context":"https://schema.org","@type":"WebPage","@id":`${siteUrl}/products/smartquote#webpage`,url:`${siteUrl}/products/smartquote`,name:title,description,isPartOf:{"@id":`${siteUrl}/#website`},about:{"@id":`${siteUrl}/#organization`} }}/>
    <div className="living-page">
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-600"><Link href="/products" className="hover:underline">Products</Link><span className="mx-2">/</span><span className="font-medium text-slate-900">SmartQuote</span></nav>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-flex rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800">Coming soon</p>
              <h1 className="mt-5 text-display-lg">SmartQuote — Quotation management software</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">A new product from Smooth Infotech, designed to help Indian businesses prepare professional quotations and manage proposals. SmartQuote is not yet available for purchase.</p>
              <div className="mt-7 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary">Enquire about SmartQuote <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link><a href="#workflow" className="btn-secondary">Explore planned workflow</a></div>
            </div>
            <div className="rounded-3xl border border-rose-200 bg-rose-50/90 p-7 sm:p-10">
              <div className="mx-auto max-w-sm rounded-2xl border border-rose-200 bg-white p-7 shadow-lg">
                <FileText className="h-9 w-9 text-rose-700" aria-hidden="true"/>
                <p className="mt-5 text-xl font-bold text-slate-900">Professional quotation</p>
                <p className="mt-1 text-sm text-slate-600">Illustrative planned document</p>
                <div className="mt-5 space-y-3 rounded-xl border border-slate-200 p-4">
                  {["Client details","Products & services","Pricing, GST & discounts","Proposal total"].map(t=><div key={t} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2 last:border-0 last:pb-0"><span className="text-xs font-medium text-slate-600">{t}</span><span className="h-2 w-12 rounded-full bg-rose-100" aria-hidden="true"/></div>)}
                </div>
                <span className="mt-5 inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800">Planned PDF proposal</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <NeuralWorkflow workflow={workflows.smartquote}/>
      <section className="container-page section-y">
        <h2 className="text-display-md">What we are planning for SmartQuote</h2>
        <p className="mt-3 max-w-2xl text-slate-600">These intended capabilities are subject to change before the product launches.</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {features.map(({Icon,title,copy})=><div key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><Icon className="h-6 w-6 text-rose-700" aria-hidden="true"/><h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{copy}</p></div>)}
        </div>
      </section>
      <FaqSection title="SmartQuote frequently asked questions" questions={faqs}/>
      <section className="container-page pb-12">
        <h2 className="text-display-md">Related guide</h2>
        <Link href="/resources/quotation-management-workflow-small-business" className="mt-5 block rounded-xl border border-slate-200 bg-white p-4 font-medium text-blue-700 hover:border-blue-300">Quotation management: from customer enquiry to approved proposal →</Link>
      </section>
      <section className="container-page pb-20"><div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center"><h2 className="text-display-md">Interested in SmartQuote?</h2><p className="mt-3 text-slate-600">Contact our team about the upcoming product.</p><Link href="/contact" className="btn-primary mt-6">Enquire about SmartQuote</Link></div></section>
    </div>
  </>;
}
