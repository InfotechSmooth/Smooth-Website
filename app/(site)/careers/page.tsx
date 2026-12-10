import { Code2, Headset, Smartphone, TrendingUp, Mail } from "lucide-react";
import { officeInfo } from "@/lib/data";
import CtaBanner from "@/components/CtaBanner";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import type { Metadata } from "next";
import { pageMetadata, withAbsoluteTitle } from "@/lib/seo";

export const metadata: Metadata = withAbsoluteTitle(pageMetadata({
  title: "Careers at Smooth Infotech",
  description: "Open positions at Smooth Infotech — join our engineering, support, mobile and sales teams building payroll software for India.",
  path: "/careers",
}));

const positions = [
  {
    icon: Code2,
    department: "Engineering",
    title: "Senior Software Engineer",
    points: [
      "Develop and maintain web-based applications using .NET framework, SQL Server, and WebForms technology.",
      "Design, code, test, debug, and document software applications to meet business requirements.",
      "Develop efficient, scalable database structures and optimize database performance.",
      "Stay up to date with the latest technologies and best practices in .NET development.",
    ],
  },
  {
    icon: Headset,
    department: "Support",
    title: "Technical Support Engineer",
    points: [
      "Support customers contacting for technical assistance.",
      "Track unresolved issues through to resolution within agreed time limits.",
      "Strong customer focus — respond quickly to maintain a high level of satisfaction.",
      "Explain technical issues to technical and non-technical employees and customers.",
    ],
  },
  {
    icon: Smartphone,
    department: "Mobile",
    title: "Android Developer",
    points: [
      "Sound knowledge of Java development and mobile development on Android.",
      "Experience wiring up REST API services.",
      "Excellent debugging and optimization skills.",
      "Exposure to social network API SDKs.",
    ],
  },
  {
    icon: TrendingUp,
    department: "Sales",
    title: "Business Development Executive",
    points: [
      "Promote company products through effective sales strategies and demonstrations.",
      "Demonstrate software products through calls and in-person visits.",
      "Source new sales opportunities through inbound and outbound outreach.",
      "Understand customer needs and route qualified opportunities to the right team.",
    ],
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Join Our Team"
        title="Start your career with us"
        subtitle="Working at Smooth Infotech is challenging, fun and stimulating. We're always seeking motivated people who want to work independently and grow with us."
      />

      <section className="container-page section-y">
        <h2 className="text-display-md">Open Positions</h2>
        <div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
          {positions.map((position) => (
            <FadeIn key={position.title} y={16} className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <div className="icon-tile h-9 w-9">
                    <position.icon className="h-4 w-4" />
                  </div>
                  <p className="text-xs font-semibold text-blue-600">
                    {position.department}
                  </p>
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold tracking-tight text-slate-900">
                  {position.title}
                </h3>
                <a
                  href={`mailto:${officeInfo.email}?subject=Application: ${encodeURIComponent(position.title)}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition-colors hover:text-navy"
                >
                  Apply Now →
                </a>
              </div>
              <ul className="space-y-1.5 lg:col-span-8">
                {position.points.map((point) => (
                  <li
                    key={point}
                    className="text-sm leading-relaxed text-slate-500 before:mr-2 before:text-blue-600 before:content-['—']"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 border-t border-slate-200 py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 text-center lg:px-8">
          <div className="icon-tile">
            <Mail className="h-5 w-5" />
          </div>
          <h3 className="text-display-md">Don&apos;t see your role?</h3>
          <p className="max-w-md text-sm leading-relaxed text-slate-500">
            We&apos;re always looking for talented people. Send us your resume and
            we&apos;ll get in touch when the right opportunity comes up.
          </p>
          <a
            href={`mailto:${officeInfo.email}?subject=Resume Submission`}
            className="btn-primary"
          >
            Send Your Resume
          </a>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
