# Milestone 20.1 — Enquiry layout, careers and technology stack

This full source package is based on Milestone 20. Requested changes only; no deployment performed.

## Enquiry scroll behaviour

The left explanatory column on the custom website development page used desktop sticky positioning (`lg:sticky lg:top-28`). As the form and card scrolled, this could make the text appear to stay behind or move out of alignment with the card. Removed that sticky positioning. Both columns now participate in normal document flow, with explicit zero-minimum grid columns and top alignment on desktop and a single column below the desktop breakpoint. Clarified what project information to submit, without altering the form itself. The screenshot's red developer issue indicator cannot be diagnosed without the full console error; no issue indicator was suppressed.

## Careers
- Retained Senior Software Engineer, Technical Support Engineer and Business Development Executive.
- Updated Android Mobile App Developer and added iOS Mobile App Developer, Digital Marketing Executive and Client Relations & Front Desk Executive.
- Client relations responsibilities cover greeting callers/visitors, routing calls, maintaining client enquiry records with assigned team and follow-up status, outbound client calls, follow-up emails, appointments and administrative coordination.
- Kept the existing application mailbox; correctly encoded individual role names in mailto subjects. No salary, experience duration or employment terms were invented.

## Technology stack
Added a six-category technology section to the Custom Website & Web Application Development service page: frontend, backend & applications, databases, integrations/APIs, animation/3D, and deployment/infrastructure. The example website's actual dependencies are identified (Next.js, React, TypeScript, Tailwind CSS, Three.js and Framer Motion, designed for Vercel). Other listed technologies such as .NET, SQL Server, PostgreSQL and Windows/IIS are existing engineering capabilities or options subject to project-specific evaluation, rather than a claim that every project uses them. Mobile developer skills are described under Careers, not advertised as a new service.

## Verification
- Production build and TypeScript passed; 41 generated entries. ESLint reports 0 errors with two existing unused-parameter warnings in DataSphere.
- All 35 sitemap routes returned HTTP 200 on the local production server; one H1, unique title, canonical, meta description and parseable JSON-LD checked.
- Seven career roles with correct individual application subjects and client-relations responsibilities verified in rendered markup.
- Six technology groups and named technologies verified; rendered enquiry markup has no sticky class, includes the normal-flow grid and form; generated CSS contains the explicit minmax grid definition.
- Existing eight FAQs, workflow, project enquiry options, 16 blogs and 24 client logos retained. All previous public assets are byte-identical.
- ContactForm, API contact route, analytics and email configuration, Vercel configuration, package lock and dependency versions are byte-identical to Milestone 20.
- A usable local browser was unavailable, so real scrolling, responsive visual inspection and live PageSpeed measurements remain to be confirmed on the preview deployment. If the red Next.js dev error indicator returns, open it and capture the actual error for diagnosis.

## Deployment
Use this full package instead of earlier milestones. Retain the existing GitHub repository, Git history, Vercel project and environment variables, including SMTP and analytics. Replace the source on a preview branch, test the custom development page by scrolling from top to bottom on desktop and mobile, verify Careers and contact enquiries, and then merge when approved.
