export const webDevelopmentPath = "/services/custom-website-development";
export const webDevelopmentInterest = "Custom Website & Web Application Development";
export const webDevelopmentEnquiry = `${webDevelopmentPath}#enquiry`;

export const webDevelopmentServices = [
  { title: "Corporate Website Development", description: "A distinct, responsive business website that explains your services, showcases your brand and gives prospects a clear way to enquire.", examples: ["Business and corporate sites", "Product catalogues and landing pages"] },
  { title: "E-commerce Development", description: "Online stores with structured product catalogues, checkout and order management. Payment and fulfilment integrations are scoped to your business.", examples: ["Retail and B2B catalogues", "Checkout and order workflows"] },
  { title: "Custom Web Application Development", description: "Purpose-built browser-based software that supports your operational processes, with requirements-led workflows and integrations.", examples: ["Booking and approval systems", "Business process automation"] },
  { title: "SaaS Platform Development", description: "Subscription-ready web applications designed around defined user roles, workspaces and data boundaries, with architecture reviewed for the agreed scope.", examples: ["Multi-user business platforms", "Subscription and account workflows"] },
  { title: "Business Portals & Dashboards", description: "Secure, role-aware interfaces that make business information easier to access, manage and review.", examples: ["Customer and employee portals", "Reporting and operations dashboards"] },
  { title: "Interactive 3D & Premium Web Experiences", description: "Story-driven websites with interactive visualisations, animated interfaces and immersive details, balanced with accessibility and mobile usability.", examples: ["2.5D and 3D experiences", "Interactive diagrams and storytelling"] },
  { title: "Website Redesign & Modernisation", description: "Refresh an existing website with a clearer information architecture, modern design and a measured migration plan that preserves important content and URLs.", examples: ["Design and usability upgrades", "Content and platform migration"] },
  { title: "Website Maintenance & Optimisation", description: "Ongoing updates, testing, maintenance and discoverability improvements through an agreed support plan.", examples: ["Technical and content updates", "Performance, SEO and accessibility reviews"] },
] as const;

export const webProjectTypes = [...webDevelopmentServices.map(service => service.title), "Not sure yet"] as const;

export const webDevelopmentSteps = [
  { title: "Discover", description: "Understand your business, audience, requirements and project constraints." },
  { title: "Design", description: "Define page structure and visual concepts for your review before development." },
  { title: "Develop", description: "Build the agreed interfaces, functionality, data flows and integrations." },
  { title: "Validate", description: "Review functionality, responsive layouts, accessibility, security and search readiness." },
  { title: "Launch", description: "Prepare deployment, domain configuration and handover after your approval." },
  { title: "Support", description: "Plan ongoing improvements and maintenance according to the agreed scope." },
] as const;

export const webDevelopmentFaqs = [
  { question: "What does Smooth Infotech's custom web development service include?", answer: "Smooth Infotech offers custom business websites, e-commerce websites, web applications, SaaS platforms, business portals and dashboards, interactive experiences, redesigns and maintenance. Each project starts with a discussion of requirements and an agreed scope." },
  { question: "Can you build a website for businesses outside Mumbai?", answer: "Yes. Our custom website and web application development service is intended for businesses across India. Requirements, reviews and handover can be coordinated remotely." },
  { question: "How much does a custom website or web application cost in India?", answer: "Pricing depends on the number of pages, design requirements, functionality, integrations, content and ongoing support. Share your requirements so the team can prepare a project-specific quotation rather than a generic package price." },
  { question: "How long does website development take?", answer: "The timeline depends on the project's size, complexity, content readiness and approval process. We establish milestones and a delivery plan after discussing requirements." },
  { question: "Can you redesign my existing website without losing important content?", answer: "Yes. A redesign can include an inventory of existing pages, content and URLs, followed by a migration and redirect plan. The exact migration process depends on the current platform and access available." },
  { question: "Do you provide SEO, AEO and GEO optimisation?", answer: "The agreed project can include clear page content, metadata, structured data, internal links, accessible markup and a crawlable site structure. This supports search and answer-engine discoverability, but no search ranking, AI citation or Lighthouse score is guaranteed." },
  { question: "Can my website integrate with payments, APIs or existing business software?", answer: "Integrations can be evaluated during discovery. Feasibility depends on the external service, available APIs, account access, security requirements and compatibility. Third-party fees and approvals are scoped separately." },
  { question: "Do you provide hosting and ongoing maintenance?", answer: "Deployment, hosting configuration and ongoing maintenance can be included in the agreed scope. Ownership, hosting fees, updates and support responsibilities are defined before handover." },
] as const;
