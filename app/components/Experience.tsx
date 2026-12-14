import type { ReactNode } from "react";
import FadeIn from "./FadeIn";

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  accent: string;
  highlight?: string;
  isCurrent?: boolean;
  stat: { value: string; label: string };
  bullets: { key: string; content: ReactNode }[];
};

const strongClass = "font-semibold text-racing-900 dark:text-white";

const experiences: ExperienceItem[] = [
  {
    company: "CoreStory",
    role: "Enterprise Account Executive",
    period: "Nov 2026 – Present",
    location: "Greater Cleveland, Ohio",
    accent: "bg-racing-700 dark:bg-tan-300",
    highlight: "Current Role",
    isCurrent: true,
    stat: { value: "Fortune 1000", label: "Full-Cycle Enterprise AE" },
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
            Leverage{" "}
            <strong className={strongClass}>
              8+ years of engineering and pre-sales experience
            </strong>{" "}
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
    accent: "bg-tan-500 dark:bg-tan-400",
    highlight: "2025 SE Overachiever of the Year",
    stat: { value: "310%", label: "Peak Quarterly Attainment" },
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
    accent: "bg-racing-600 dark:bg-racing-400",
    highlight: "#1 Solutions Architect",
    stat: { value: "+35%", label: "Enterprise Win-Rate Lift" },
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
            Expanded annual account revenue by <strong className={strongClass}>$700K+</strong>{" "}
            through strategic upsell and renewal motions tied to delivery outcomes and customer
            success criteria.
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
    stat: { value: "$1M+", label: "ARR Enterprise Deals" },
    bullets: [
      {
        key: "thentia-arr",
        content: (
          <>
            Operated as sole Sales Engineer owning the technical sales cycle for{" "}
            <strong className={strongClass}>multiple $1M+ ARR enterprise opportunities</strong>,
            from discovery and demo through contract signature.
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
    highlight: "426% Quota Attainment",
    stat: { value: "426%", label: "Quota Attainment" },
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
    <section
      id="experience"
      tabIndex={-1}
      className="py-24 md:py-28 bg-tan-50 dark:bg-racing-950 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                02 / EXPERIENCE
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              A career built on{" "}
              <em className="italic font-medium text-racing-700 dark:text-tan-300">
                technical credibility.
              </em>
            </h2>
          </div>
        </FadeIn>

        <div className="relative space-y-6">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[11px] top-6 bottom-6 w-px bg-tan-300/70 dark:bg-tan-400/25"
          />

          {experiences.map((exp, i) => (
            <FadeIn key={exp.company + exp.role} delay={i * 70}>
              <div className="relative md:pl-10">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`hidden md:flex absolute left-0 top-8 items-center justify-center rounded-full ${
                    exp.isCurrent
                      ? "w-6 h-6 bg-tan-400/20 border border-tan-500 dark:border-tan-300"
                      : "left-[5px] top-9 w-3.5 h-3.5 bg-tan-50 dark:bg-racing-950 border-2 border-tan-400 dark:border-tan-400/60"
                  }`}
                >
                  {exp.isCurrent && (
                    <span className="w-2 h-2 rounded-full bg-tan-500 dark:bg-tan-300" />
                  )}
                </span>

                <article
                  className={`bg-white dark:bg-racing-900/75 border border-tan-200/90 dark:border-tan-400/20 rounded-xl p-6 sm:p-8 shadow-xs hover:border-tan-400/80 hover:shadow-md transition-[border-color,box-shadow] ${
                    exp.isCurrent ? "border-l-2 border-l-tan-400 dark:border-l-tan-400" : ""
                  }`}
                >
                  {/* Card Top Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-tan-200/80 dark:border-tan-400/15">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-0.5">
                        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-tan-700 dark:text-tan-300/90 tabular-nums">
                          {exp.period}
                        </p>
                        <span className="hidden sm:inline text-tan-300 dark:text-tan-500/60" aria-hidden="true">
                          ·
                        </span>
                        <p className="text-xs text-tan-700/80 dark:text-tan-200/70">
                          {exp.location}
                        </p>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${exp.accent}`}
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-2xl font-semibold text-racing-900 dark:text-white leading-tight">
                          {exp.company}
                        </h3>
                        {exp.highlight && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-racing-800 dark:text-tan-200 border border-tan-300/80 dark:border-tan-400/30 rounded-sm bg-tan-50/70 dark:bg-racing-950/60">
                            <span
                              className="w-1 h-1 rounded-full bg-tan-500 dark:bg-tan-300"
                              aria-hidden="true"
                            />
                            {exp.highlight}
                          </span>
                        )}
                      </div>

                      <h4 className="mt-2 text-base sm:text-[17px] font-semibold text-racing-900/90 dark:text-tan-100 leading-snug">
                        {exp.role}
                      </h4>
                    </div>

                    {/* Prominent Impact Stat Callout Box */}
                    <div className="bg-tan-50/80 dark:bg-racing-950/75 border border-tan-200/90 dark:border-tan-400/25 rounded-lg px-4 py-3 text-left sm:text-right shrink-0">
                      <p className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-racing-800 dark:text-tan-300 leading-none tabular-nums">
                        {exp.stat.value}
                      </p>
                      <p className="mt-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-tan-700 dark:text-tan-200/80">
                        {exp.stat.label}
                      </p>
                    </div>
                  </div>

                  {/* Outcomes */}
                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet.key}
                        className="flex gap-3 text-sm text-tan-900/85 dark:text-tan-100/85 leading-relaxed"
                      >
                        <span
                          className="w-2.5 h-px bg-tan-500 dark:bg-tan-400 shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{bullet.content}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
