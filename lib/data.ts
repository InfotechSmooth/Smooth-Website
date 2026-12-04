import type { HighlightIconKey } from "./icons";

export type ProductHighlight = {
  icon: HighlightIconKey;
  title: string;
  description: string;
  bullets?: string[];
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: "cloud" | "monitor" | "shield-check" | "calculator" | "camera";
  features: string[];
  category: string;
  badges?: string[];
  highlights?: ProductHighlight[];
  heroImage?: string;
};

export const products: Product[] = [
  {
    slug: "smartpayroll-cloud",
    name: "SmartPayroll Cloud",
    tagline: "Run payroll from anywhere, anytime",
    description:
      "A fully hosted, browser-based payroll solution. No servers, no installations — just log in and get to work from any device, any location.",
    icon: "cloud",
    category: "Payroll & HRMS",
    heroImage: "/product-screenshots/dashboard-real.jpg",
    features: [
      "Automatic statutory updates (TDS, PF, ESI, PT)",
      "Role-based access for HR, Finance & Admin",
      "One-click salary slips & bank transfer sheets",
      "Real-time dashboards & compliance alerts",
      "Secure cloud backup with 99.9% uptime SLA",
      "Mobile app for iOS & Android",
    ],
    badges: ["CLOUD HOSTED", "AUTO-COMPLIANCE", "MULTI-BRANCH", "ESS PORTAL", "99.9% UPTIME"],
    highlights: [
      {
        icon: "cloud",
        title: "Cloud-Based Payroll Management",
        description:
          "Process payroll from anywhere with a fully cloud-hosted solution. Real-time data sync, automatic updates, and zero infrastructure setup required.",
      },
      {
        icon: "shield-check",
        title: "Automated Tax & Compliance",
        description:
          "Stay compliant with the latest statutory rules. Automatic TDS, PF and ESI calculations, with challan-ready output every cycle.",
      },
      {
        icon: "building",
        title: "Multi-Branch & Multi-Company",
        description:
          "Manage payroll across multiple branches and entities from a single dashboard, with role-based access and consolidated reporting.",
      },
      {
        icon: "users",
        title: "Employee Self-Service Dashboard",
        description:
          "Employees view payslips, attendance records and leave status from any device — fully cloud-synced and always up to date.",
      },
      {
        icon: "calendar-clock",
        title: "Attendance & Leave Management",
        description:
          "Real-time attendance tracking, leave approvals and holiday calendars, all in one screen with instant payroll sync.",
      },
      {
        icon: "chart",
        title: "Payroll Reports & Analytics",
        description:
          "Payroll summaries, statutory reports and MIS dashboards — downloadable in PDF and Excel formats with one click.",
      },
    ],
  },
  {
    slug: "smartpayroll-desktop",
    name: "SmartPayroll Desktop",
    tagline: "Full control, zero internet required",
    description:
      "A robust Windows-based payroll application that runs entirely on your local machine. Ideal for low-connectivity zones or businesses that prefer on-premise data control.",
    icon: "monitor",
    category: "Payroll & HRMS",
    heroImage: "/product-images/desktop-tablet-ai.jpg",
    features: [
      "Works 100% offline — no internet needed",
      "Configurable pay heads, grades & structures",
      "Form 16, 24Q, and all statutory reports",
      "Fast bulk salary processing for large teams",
      "Local data backup & restore utility",
      "Multi-branch support from a single installation",
    ],
    badges: ["100% OFFLINE", "BULK PROCESSING", "LOCAL BACKUP", "MULTI-BRANCH"],
    highlights: [
      {
        icon: "hard-drive",
        title: "100% Offline Operation",
        description:
          "Run payroll without any internet connection. Full functionality on your local machine — no cloud dependency, no downtime risk.",
      },
      {
        icon: "zap",
        title: "Bulk Salary Processing",
        description:
          "Process salaries for hundreds of employees in seconds. Configurable pay heads, grade-wise structures, and allowance components.",
      },
      {
        icon: "file-text",
        title: "Statutory Reports",
        description:
          "One-click generation of Form 16, 24Q, salary slips and bank transfer sheets — all in print-ready, audit-compliant formats.",
      },
      {
        icon: "lock",
        title: "Local Data Security",
        description:
          "Your payroll data stays on your own infrastructure. Built-in backup, restore and data encryption utilities for complete peace of mind.",
      },
      {
        icon: "shield-check",
        title: "PF, ESI & TDS Auto-Calc",
        description:
          "Automatic computation of all statutory deductions — PF, ESI, PT and TDS — updated to the latest regulatory requirements.",
      },
      {
        icon: "building",
        title: "Multi-Branch Support",
        description:
          "Manage multiple branches and departments from a single installation, with consolidated reporting and role-based access.",
      },
    ],
  },
  {
    slug: "smartpfesic",
    name: "SmartPFESIC",
    tagline: "PF & ESIC compliance, simplified",
    description:
      "Takes the complexity out of statutory compliance. Manage PF and ESIC contributions, generate challans, and file returns from one interface with zero manual calculation errors.",
    icon: "shield-check",
    category: "Compliance",
    heroImage: "/product-images/pfesic-banner.png",
    features: [
      "Auto-compute employee & employer contributions",
      "Monthly challan generation in one click",
      "ECR file export in EPFO-ready format",
      "UAN generation & KYC management",
      "Compliance calendar with deadline reminders",
      "Cloud and desktop versions available",
    ],
    badges: ["CLOUD & DESKTOP", "AUTO CHALLAN", "ECR READY", "UAN & KYC"],
    highlights: [
      {
        icon: "shield-check",
        title: "PF & ESIC Compliance Management",
        description:
          "End-to-end management of Provident Fund and Employee State Insurance contributions, challans, and statutory filings — all in one place.",
      },
      {
        icon: "receipt",
        title: "Auto Challan Generation",
        description:
          "Automatically generate monthly PF and ESIC challans with employee-wise breakdowns, ready for online portal submission.",
      },
      {
        icon: "download-cloud",
        title: "ECR & Return Filing Support",
        description:
          "Generate ECR files in the correct EPFO format, manage UAN linking, and maintain a complete compliance calendar with deadline alerts.",
      },
      {
        icon: "lock",
        title: "Backup & Security",
        description:
          "Regular database backups to prevent data loss, with secure access controls to protect employee and payroll data from unauthorised access.",
      },
      {
        icon: "download-cloud",
        title: "Bulk Employee Data Import",
        description:
          "Upload employee data in bulk via Excel — PF and ESIC contributions are auto-calculated instantly, with no manual entry needed.",
      },
    ],
  },
  {
    slug: "smartfa",
    name: "SmartFA",
    tagline: "Your business finances, under control",
    description:
      "A complete financial accounting solution built for Indian businesses — from day-to-day bookkeeping to GST filing and MIS reporting, everything you need to stay audit-ready.",
    icon: "calculator",
    category: "Accounting & GST",
    heroImage: "/product-images/fa-banner.png",
    features: [
      "Double-entry accounting with ledger management",
      "GST invoicing & GSTR-1 / GSTR-3B returns",
      "TDS computation & challan generation",
      "P&L, Balance Sheet & Trial Balance reports",
      "Multi-company & multi-year support",
      "Inventory tracking across multiple godowns",
    ],
    badges: ["GST READY", "MULTI-COMPANY", "CLOUD & DESKTOP", "AUDIT-READY", "100% COMPLIANT"],
    highlights: [
      {
        icon: "receipt",
        title: "GST Invoice Management",
        description:
          "Create, manage and file GST-compliant invoices effortlessly. Auto-populate GSTR-1 and GSTR-3B returns with reconciliation built in.",
        bullets: [
          "B2B & B2C invoice generation",
          "E-invoice & e-way bill integration",
          "Auto ITC reconciliation",
          "GSTR-1, 3B, 2A filing ready",
        ],
      },
      {
        icon: "book-open",
        title: "General Accounting & Vouchers",
        description:
          "Full double-entry bookkeeping with support for all voucher types — payment, receipt, journal, contra, and debit/credit notes.",
        bullets: [
          "Chart of accounts management",
          "Multi-currency vouchers",
          "Day book & ledger reports",
          "Bank reconciliation module",
        ],
      },
      {
        icon: "package",
        title: "Inventory Management",
        description:
          "Track stock in real time across multiple godowns and locations. Manage goods movement with batch, serial number and expiry tracking.",
        bullets: [
          "Multi-godown & warehouse support",
          "Batch & serial number tracking",
          "Stock ageing & valuation reports",
          "Reorder level alerts",
        ],
      },
      {
        icon: "cart",
        title: "Sales & Purchase Management",
        description:
          "End-to-end order management from quotation to delivery, with integrated purchase orders, supplier billing and customer invoicing.",
        bullets: [
          "Sales order to invoice workflow",
          "Purchase order & GRN management",
          "Customer & supplier ageing reports",
          "Discount & scheme management",
        ],
      },
      {
        icon: "landmark",
        title: "Taxation & TDS",
        description:
          "Automated computation of all direct and indirect taxes — TDS, TCS, advance tax — with complete statutory compliance built in.",
        bullets: [
          "Auto TDS & TCS calculation",
          "Form 16A & 26Q generation",
          "Advance tax challan tracking",
          "Tax audit report preparation",
        ],
      },
      {
        icon: "file-bar-chart",
        title: "Final Accounts & Reports",
        description:
          "Instantly generate Balance Sheet, Profit & Loss, Cash Flow and Trial Balance reports — formatted for audit submission and CA review.",
        bullets: [
          "P&L & Balance Sheet (Schedule VI)",
          "Ratio analysis & MIS reports",
          "Cash flow & fund flow statements",
          "Multi-year comparison reports",
        ],
      },
    ],
  },
  {
    slug: "smartpls",
    name: "SmartPLS",
    tagline: "Photo lab software, built for performance",
    description:
      "Purpose-built for photo processing labs, mini-labs and studios. Covers billing, job booking, accounts, transactions and detailed reports in one integrated platform.",
    icon: "camera",
    category: "Industry-Specific",
    heroImage: "/product-images/pls-banner.png",
    features: [
      "Full counter billing & lab operation management",
      "Dealer accounts — cash, credit & CC dealers",
      "Production & raw material consumption tracking",
      "Complete accounting: Trial Balance, P&L, Balance Sheet",
      "Employee attendance & salary processing",
      "Camera repair & function job booking",
    ],
    badges: ["MINI-LAB READY", "JOB TRACKING", "DEALER ACCOUNTS", "FULL ACCOUNTING"],
    highlights: [
      {
        icon: "clipboard",
        title: "Job Booking & Counter Billing",
        description:
          "Full counter billing and job-booking workflow for photo labs, mini-labs and studios — built on a minimum-input, maximum-output design.",
      },
      {
        icon: "file-bar-chart",
        title: "Camera & Studio Job Reports",
        description:
          "Detailed job-level reporting for camera repairing and studio operations — collection statements, sales registers and group-wise reports.",
        bullets: [
          "Camera job collection & pending statements",
          "Camera job completed & delivered statements",
          "Studio job sales register (bill-wise, date-wise)",
          "Studio details statement",
        ],
      },
      {
        icon: "wallet",
        title: "Dealer & Accounts Management",
        description:
          "Manage dealer accounts — cash, credit and CC dealers — alongside complete lab accounting: Trial Balance, P&L and Balance Sheet.",
      },
      {
        icon: "chart",
        title: "Production & Raw Material Tracking",
        description:
          "Track production output and raw-material consumption in real time, alongside employee attendance and salary processing.",
      },
    ],
  },
];

export const stats = [
  { label: "Happy Clients", value: "500+" },
  { label: "Employees Managed", value: "1,00,000+" },
  { label: "Years of Excellence", value: "15+" },
  { label: "Uptime", value: "99.9%" },
];

export const industries = [
  "Manufacturing",
  "Construction",
  "Hospitals",
  "Educational Institutes",
  "Hotels",
  "Retail",
  "Logistics",
  "Security Agencies",
  "IT Companies",
  "Consultants",
];

export const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks = [
  { href: "/security", label: "Security & Compliance" },
  { href: "/integrations", label: "Integrations" },
];

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export const officeInfo = {
  address: "Office No.5, Gokul Building, Evershine Nagar, Malad West, Mumbai 400064",
  email: "info@smoothinfotech.com",
  phone: "+91 85912 83762",
  phoneHref: "tel:+918591283762",
  whatsapp: "https://api.whatsapp.com/send/?phone=918591283762&text=Hi%2C+I+would+like+to+know+more+about+Smooth+Infotech%27s+products.&type=phone_number&app_absent=0",
  hours: "Mon–Sat, 10:00am–7:00pm IST",
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/company/smooth-infotech-private-limited/",
  youtube: "https://www.youtube.com/@SmoothInfotech",
};

export const appLinks = {
  ios: "https://apps.apple.com/in/app/smart-payroll/id6478829690",
  googlePlay: "https://play.google.com/store/apps/details?id=com.sdk.smartpayrollnew&pcampaignid=web_share",
};

export const complianceTips = [
  "PF (EPFO) returns must be filed every month — even a NIL return is required when there are no contributions to report.",
  "Just one employee earning within the ESIC wage ceiling can bring your entire establishment under ESIC coverage.",
  "TDS on salary (Section 192) is calculated on an employee's projected annual income, not just that month's pay.",
  "Professional Tax rules and slabs differ by state — operating in multiple states usually means separate PT registrations.",
  "Form 16 must be issued to every employee whose salary had TDS deducted, however small the amount.",
  "PF withdrawn before 5 years of continuous service can attract TDS, with a few exceptions such as termination due to ill health.",
  "GSTR-1 and GSTR-3B aren't interchangeable — one reports your outward supplies, the other is a summary return with tax payment.",
  "Delayed PF payments attract interest automatically, and can also trigger penal damages under the EPF Act.",
];
