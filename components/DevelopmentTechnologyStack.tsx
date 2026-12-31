import { Braces, Database, Globe2, Layers3, Server, Workflow } from "lucide-react";

const technologyGroups = [
  {
    title: "Frontend development",
    Icon: Braces,
    description: "Responsive interfaces and fast, maintainable websites.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    title: "Backend & applications",
    Icon: Server,
    description: "Server-side business logic, authentication and application services.",
    tools: ["Node.js", ".NET", "ASP.NET"],
  },
  {
    title: "Databases",
    Icon: Database,
    description: "Structured data, reporting and persistent application storage.",
    tools: ["Microsoft SQL Server", "PostgreSQL"],
  },
  {
    title: "Integrations & APIs",
    Icon: Workflow,
    description: "Connect business workflows with compatible external systems.",
    tools: ["REST APIs", "JSON", "Webhooks"],
  },
  {
    title: "Animation & 3D",
    Icon: Layers3,
    description: "Interactive storytelling, motion design and immersive web experiences.",
    tools: ["Framer Motion", "Three.js", "WebGL", "CSS animation"],
  },
  {
    title: "Deployment & infrastructure",
    Icon: Globe2,
    description: "Choose hosting and release workflows that suit the application.",
    tools: ["Vercel", "Git", "Windows / IIS", "Cloud hosting"],
  },
] as const;

export default function DevelopmentTechnologyStack() {
  return (
    <section id="technology-stack" className="container-page py-14 scroll-mt-24 lg:py-20" aria-labelledby="technology-stack-title">
      <div className="rounded-3xl border border-indigo-200/80 bg-white p-6 sm:p-9 lg:p-12">
        <div className="grid gap-5 lg:grid-cols-[1fr_.95fr] lg:items-end">
          <div>
            <p className="eyebrow">Technology stack</p>
            <h2 id="technology-stack-title" className="mt-3 text-display-md">The right technology for your project.</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">We select tools based on the functionality, integration requirements, hosting needs and long-term maintenance of each application. These are technologies used in our existing work and options we can evaluate for your project.</p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map(({ title, Icon, description, tools }) => (
            <article key={title} className="flex min-w-0 flex-col rounded-2xl border border-indigo-100 bg-slate-50 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-white text-indigo-800"><Icon size={20} aria-hidden="true"/></span>
              <h3 className="mt-4 font-heading text-base font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label={`${title} technologies`}>
                {tools.map(tool => <li key={tool} className="rounded-md border border-indigo-100 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">{tool}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 border-t border-indigo-100 pt-5 text-sm leading-relaxed text-slate-600"><strong className="text-slate-900">This website is an example:</strong> it is built with Next.js, React, TypeScript and Tailwind CSS, with Three.js and Framer Motion for selected interactive effects, and designed for deployment on Vercel. The final stack for each client project is confirmed during discovery.</p>
      </div>
    </section>
  );
}
