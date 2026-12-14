import type { ReactNode } from "react";
import FadeIn from "./FadeIn";

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  accent: string;
  bullets: { key: string; content: ReactNode }[];
};

const strongClass = "font-semibold text-racing-900 dark:text-white";

const experiences: ExperienceItem[] = [
  {
    company: "CoreStory",
    role: "Enterprise Account Executive",
    period: "Nov 2026 – Present",
    location: "Greater Cleveland, Ohio",
    accent: "bg-racing-700",
    bullets: [
      {
        key: "corestory-ctos",
        content: (
          <>
            Partner with <strong className={strongClass}>CTOs and VPs of Engineering</strong> across
            financial services, insurance, healthcare, telecom, retail, and logistics to drive
            enterprise adoption of CoreStory&apos;s code intelligence platform.
          </>
        ),
      },
      {
        key: "corestory-gtm",
        content: (
          <>
            Lead full-cycle enterprise sales motions helping engineering organizations build a{" "}
            <strong className={strongClass}>persistent, AI-analyzed understanding</strong> of
            complex codebases so human teams and AI agents work from the same picture of the system.
          </>
        ),
      },
      {
        key: "corestory-exp",
        content: (
          <>
            Leverage <strong className={strongClass}>8+ years of engineering and pre-sales experience</strong>{" "}
            to earn early technical credibility with architecture leaders and translate codebase
            modernization into executive business cases.
          </>
        ),
      },
    ],
  },
  {
    company: "Datadog",
    role: "Senior Enterprise Sales Engineer → Enterprise Sales Engineer",
    period: "Jul 2024 – Nov 2026",
    location: "Cleveland, Ohio",
    accent: "bg-tan-500",
    bullets: [
      {
        key: "datadog-accounts",
        content: (
          <>
            Drove deal strategy and technical qualification across{" "}
            <strong className={strongClass}>30+ enterprise and Fortune 1000 accounts</strong>,
            advancing six- and seven-figure opportunities from discovery through close; promoted to{" "}
            <strong className={strongClass}>Senior Enterprise Sales Engineer</strong>.
          </>
        ),
      },
      {
        key: "datadog-awards",
        content: (
          <>
            Recognized as{" "}
            <strong className={strongClass}>2025 SE Overachiever of the Year</strong> and{" "}
            <strong className={strongClass}>2x SE of the Quarter</strong> (2026 Q1 at 124%, 2026 Q3
            at 310%; 2025 Q2–Q4 at 309%, 153%, and 128%).
          </>
        ),
      },
      {
        key: "datadog-pipeline",
        content: (
          <>
            Architected complex proof-of-value engagements and sourced net-new whitespace pipeline by
            defining success criteria, managing multi-threaded stakeholders, and validating outcomes
            that generated <strong className={strongClass}>$3M+ in pipeline</strong>.
          </>
        ),
      },
    ],
  },
  {
    company: "Appen",
    role: "Applied AI Solutions Architect (Pre-Sales)",
    period: "Feb 2022 – Jul 2024",
    location: "Cleveland, Ohio",
    accent: "bg-racing-600",
    bullets: [
      {
        key: "appen-rank",
        content: (
          <>
            Drove closed-won revenue across six-figure+ AI training and evaluation programs, owning
            the full sales cycle from prospecting through close; ranked{" "}
            <strong className={strongClass}>#1 Solutions Architect company-wide</strong>.
          </>
        ),
      },
      {
        key: "appen-winrate",
        content: (
          <>
            Crafted tailored demos and solution narratives that differentiated Appen against
            competitors, increasing <strong className={strongClass}>win rates by 35%</strong> on
            complex enterprise opportunities.
          </>
        ),
      },
      {
        key: "appen-expansion",
        content: (
          <>
            Expanded annual account revenue by <strong className={strongClass}>$700K+</strong> through
            strategic upsell and renewal motions tied to delivery outcomes and customer success
            criteria.
          </>
        ),
      },
    ],
  },
  {
    company: "Thentia",
    role: "Sales Engineer",
    period: "May 2021 – Feb 2022",
    location: "Cleveland, Ohio",
    accent: "bg-tan-400",
    bullets: [
      {
        key: "thentia-arr",
        content: (
          <>
            Operated as sole Sales Engineer owning the technical sales cycle for{" "}
            <strong className={strongClass}>multiple $1M+ ARR enterprise opportunities</strong>, from
            discovery and demo through contract signature.
          </>
        ),
      },
      {
        key: "thentia-demos",
        content: (
          <>
            Led executive-facing product demonstrations for regulatory and public sector buyers,
            addressing security, workflow, and integration requirements to close complex deals.
          </>
        ),
      },
      {
        key: "thentia-crm",
        content: (
          <>
            Automated CRM workflows and sales processes, improving pipeline rigor and forecasting
            accuracy while reducing manual effort.
          </>
        ),
      },
    ],
  },
  {
    company: "Lakeside Software",
    role: "Sales Engineer → Technical Account Manager → Applied Engineer",
    period: "Jun 2018 – May 2021",
    location: "Cleveland, OH · Ann Arbor, MI",
    accent: "bg-racing-400",
    bullets: [
      {
        key: "lakeside-quota",
        content: (
          <>
            Captured a multi-million-dollar enterprise deal through SI partner channels, contributing
            to <strong className={strongClass}>426% quota attainment</strong> by leading technical
            validation and co-selling motions with IBM/Kyndryl and Lenovo.
          </>
        ),
      },
      {
        key: "lakeside-tam",
        content: (
          <>
            Managed a <strong className={strongClass}>$2M+ book of business</strong> across 20
            enterprise accounts as Technical Account Manager, owning renewals, expansion, and churn
            mitigation at a <strong className={strongClass}>95% retention rate</strong>.
          </>
        ),
      },
      {
        key: "lakeside-ae",
        content: (
          <>
            Built product integrations including Power BI, Intel EMA, and custom data-forwarding
            services as Applied Engineer, expanding solution footprint and supporting cross-sell
            opportunities.
          </>
        ),
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-tan-50 dark:bg-racing-950">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-3">
              Work History
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-racing-900 dark:text-white">
              Experience
            </h2>
          </div>
        </FadeIn>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-2 bottom-2 w-px bg-tan-300/80 dark:bg-tan-400/25 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.company + exp.role} delay={i * 80}>
                <div className="md:pl-20 relative">
                  {/* Timeline dot */}
                  <div
                    className={`hidden md:block absolute left-[26px] top-5 w-5 h-5 rounded-full border-2 border-tan-50 dark:border-racing-950 shadow-md ${exp.accent}`}
                  />

                  <div className="bg-white dark:bg-racing-900 border border-tan-200 dark:border-tan-400/20 rounded-xl p-6 shadow-sm shadow-tan-900/5">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                      <div>
                        <h3 className="text-base font-bold text-racing-900 dark:text-white leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-racing-700 dark:text-tan-300 font-semibold text-sm mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <p className="text-sm text-tan-700 dark:text-tan-200">{exp.period}</p>
                        <p className="text-xs text-tan-600/80 dark:text-tan-300/70 mt-0.5">{exp.location}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet.key}
                          className="flex gap-3 text-sm text-tan-900/85 dark:text-tan-100/85 leading-relaxed"
                        >
                          <span className="text-tan-500 dark:text-tan-400 shrink-0 mt-0.5">▸</span>
                          <span>{bullet.content}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
