import type { Faq } from "@/components/FaqSection";
import { siteUrl } from "@/lib/seo";

type ProductSeo = {
  title: string; description: string; h1: string; featureHeading: string;
  bestFor: string; subcategory: string; features: string[];
  faqs: Faq[]; guidePaths: { path: string; label: string }[];
};
const q = (question: string, answer: string): Faq => ({question, answer});

export const homeFaqs: Faq[] = [
  q("What is Smooth Infotech?", "Smooth Infotech is a Mumbai-based business software provider offering payroll, HRMS, statutory compliance, accounting and specialised photo lab management solutions for Indian businesses."),
  q("What software products does Smooth Infotech offer?", "SmartPayroll Cloud, SmartPayroll Desktop, SmartPFESIC, SmartFA and SmartPLS are available software solutions. SmartQuote, a quotation management product, is coming soon."),
  q("Does Smooth Infotech offer cloud and desktop payroll software?", "Yes. SmartPayroll Cloud is browser-based, while SmartPayroll Desktop is a Windows-based solution designed for businesses that prefer local payroll processing."),
];

export const productSeo: Record<string, ProductSeo> = {
  "smartpayroll-cloud": {
    title:"SmartPayroll Cloud | Cloud Payroll Software India",
    description:"Manage salaries, attendance, leave, PF, ESIC, TDS and employee self-service with SmartPayroll Cloud, a browser-based payroll solution for Indian businesses.",
    h1:"SmartPayroll Cloud — Cloud Payroll & HRMS Software",
    featureHeading:"Cloud payroll management for Indian businesses",
    bestFor:"HR and finance teams managing payroll across locations, including businesses that want browser access, employee self-service and attendance management in one workflow.",
    subcategory:"Payroll and HRMS",
    features:["Payroll processing","Statutory deduction calculations","Multi-branch payroll","Employee self-service","Attendance and leave management"],
    faqs:[
      q("What is SmartPayroll Cloud?", "SmartPayroll Cloud is a browser-based payroll and HRMS solution combining salary processing, statutory calculations, attendance management, leave management and employee self-service."),
      q("Does SmartPayroll Cloud support Indian statutory deductions?", "SmartPayroll Cloud supports payroll calculations involving PF, ESIC, TDS and Professional Tax. Employers should confirm applicable rules and filing requirements for their workforce."),
      q("Can SmartPayroll Cloud manage multiple branches?", "Yes. SmartPayroll Cloud supports payroll across multiple branches and companies, with role-based access and consolidated reporting."),
      q("How much does SmartPayroll Cloud cost?", "Pricing depends on employee count, required modules and implementation needs. Contact Smooth Infotech for a quotation specific to your organisation."),
    ],
    guidePaths:[{path:"cloud-vs-desktop-payroll-software",label:"Compare cloud and desktop payroll"},{path:"multi-branch-payroll-keeping-every-location-consistent",label:"Multi-branch payroll guide"},{path:"payroll-processing-checklist-before-you-run-payroll",label:"Payroll processing checklist"},{path:"payroll-software-migration-checklist-india",label:"Payroll software migration checklist"},{path:"attendance-to-payroll-reconciliation-workflow",label:"Attendance-to-payroll reconciliation"}],
  },
  "smartpayroll-desktop": {
    title:"SmartPayroll Desktop | Offline Payroll Software India",
    description:"Process salaries, statutory deductions and payslips offline with SmartPayroll Desktop, a Windows-based payroll application for Indian businesses.",
    h1:"SmartPayroll Desktop — Offline Payroll Software",
    featureHeading:"Offline payroll and statutory reporting",
    bestFor:"Businesses that prefer local Windows deployment, on-site payroll processing and control over their own infrastructure. Online submissions and connected services may still require internet access.",
    subcategory:"Offline payroll management",
    features:["Local payroll processing","Configurable pay heads","Payslip generation","Statutory reporting","Local backup and restore"],
    faqs:[
      q("Can SmartPayroll Desktop work without internet access?", "Yes. SmartPayroll Desktop is designed for local Windows-based payroll processing without a continuous internet connection. Online statutory submissions and connected services may still require internet access."),
      q("Where is payroll data stored?", "SmartPayroll Desktop is deployed on the customer's local infrastructure and includes backup and restore functionality."),
      q("Can SmartPayroll Desktop generate statutory reports?", "SmartPayroll Desktop supports reports including Form 16, Form 24Q, payslips, bank transfer sheets and statutory deduction reports. Confirm the current supported formats during your demonstration."),
    ],
    guidePaths:[{path:"cloud-vs-desktop-payroll-software",label:"Compare cloud and desktop payroll"},{path:"keeping-payroll-records-audit-ready",label:"Keeping payroll records audit-ready"},{path:"payroll-software-migration-checklist-india",label:"Payroll software migration checklist"},{path:"attendance-to-payroll-reconciliation-workflow",label:"Attendance-to-payroll reconciliation"}],
  },
  "smartpfesic": {
    title:"SmartPFESIC | PF, ESIC & ECR Software India",
    description:"Manage PF and ESIC contributions, prepare challans, generate ECR files and import employee data with SmartPFESIC compliance software for Indian employers.",
    h1:"SmartPFESIC — PF & ESIC Compliance Software",
    featureHeading:"Provident Fund and ESIC management",
    bestFor:"Employers and compliance teams who need to prepare PF and ESIC contributions, employee data, challans and submission files. Employers remain responsible for final statutory submissions.",
    subcategory:"Statutory compliance",
    features:["PF and ESIC contribution calculations","Challan preparation","ECR file export","Bulk employee data import"],
    faqs:[
      q("What is SmartPFESIC?", "SmartPFESIC is a statutory compliance application designed to help employers manage Provident Fund and Employees' State Insurance contributions and related reporting workflows."),
      q("Can SmartPFESIC generate EPFO ECR files?", "SmartPFESIC supports Electronic Challan-cum-Return file generation for EPFO submission. Confirm the currently supported format with the product team."),
      q("Can employee data be imported from Excel?", "Yes. SmartPFESIC supports bulk employee data import from Excel and calculation of PF and ESIC contributions."),
      q("Does SmartPFESIC replace the government filing portals?", "SmartPFESIC assists with contribution calculations and preparation of submission files. Employers remain responsible for completing applicable submissions through the appropriate channels."),
    ],
    guidePaths:[{path:"pf-esic-compliance-guide-for-employers",label:"PF and ESIC guide for employers"},{path:"payroll-compliance-calendar-monthly-quarterly-annual",label:"Payroll compliance calendar"}],
  },
  "smartfa": {
    title:"SmartFA | GST Accounting & Inventory Software India",
    description:"Manage GST invoicing, ledgers, inventory, purchases, sales and financial reporting with SmartFA accounting software for Indian businesses.",
    h1:"SmartFA — GST Accounting & Inventory Software",
    featureHeading:"GST billing, accounting and inventory management",
    bestFor:"Finance teams and businesses that want bookkeeping, GST invoicing, inventory and financial reporting in a single accounting workflow.",
    subcategory:"Accounting and GST",
    features:["GST invoicing","Ledger and voucher management","Inventory tracking","Sales and purchases","Financial reports"],
    faqs:[
      q("What is SmartFA?", "SmartFA is accounting software for Indian businesses, covering GST invoices, bookkeeping, ledgers, inventory, sales, purchases and financial reporting."),
      q("Does SmartFA support GST-related reporting?", "SmartFA includes GST invoicing and return-related reporting functionality. Confirm the supported return formats and portal integrations during your demonstration."),
      q("Can SmartFA generate financial statements?", "SmartFA supports financial reports including profit and loss statements, balance sheets and trial balances."),
    ],
    guidePaths:[{path:"gst-accounting-software-beyond-bookkeeping",label:"GST accounting software buyer guide"},{path:"month-end-accounting-reconciliation-checklist",label:"Month-end accounting checklist"}],
  },
  "smartpls": {
    title:"SmartPLS | Photo Lab Management Software India",
    description:"Manage photo lab billing, job bookings, dealer accounts, production and financial reports with SmartPLS software for photo labs and studios.",
    h1:"SmartPLS — Photo Lab & Studio Management Software",
    featureHeading:"Photo lab billing and operational management",
    bestFor:"Photo processing labs, mini-labs and studios that need job booking, billing, dealer accounts, production and reporting in an integrated workflow.",
    subcategory:"Photo lab management",
    features:["Job booking","Counter billing","Dealer accounts","Production and raw material tracking","Financial reporting"],
    faqs:[
      q("What is SmartPLS?", "SmartPLS is business management software designed specifically for photo processing labs, mini-labs and studios."),
      q("Can SmartPLS manage photo lab job bookings and billing?", "Yes. SmartPLS includes job booking, counter billing and reporting workflows for photo lab and studio operations."),
      q("Can SmartPLS manage dealer accounts?", "SmartPLS supports dealer account management, including cash and credit accounts, alongside lab accounting and reporting."),
    ],
    guidePaths:[{path:"photo-lab-management-software-guide",label:"Photo lab management software guide"}],
  },
};

export function softwareJsonLd(slug: string, name: string) {
  const seo = productSeo[slug];
  if (!seo) return null;
  const url = `${siteUrl}/products/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": slug === "smartpayroll-cloud" ? ["SoftwareApplication", "WebApplication"] : "SoftwareApplication",
    "@id": `${url}#software`,
    name, url, description: seo.description,
    applicationCategory: slug === "smartfa" ? "FinanceApplication" : "BusinessApplication",
    applicationSubCategory: seo.subcategory,
    ...(slug === "smartpayroll-desktop" ? { operatingSystem: "Windows" } : {}),
    publisher: { "@id": `${siteUrl}/#organization` },
    featureList: seo.features,
  };
}
