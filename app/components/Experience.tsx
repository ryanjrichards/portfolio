import Link from "next/link";
import type { ReactNode } from "react";
import BrandLogo from "./BrandLogo";
import FadeIn from "./FadeIn";
import { BASE_LOCATION } from "../lib/location";

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  accent: string;
  highlight?: string;
  isCurrent?: boolean;
  bullets: { key: string; content: ReactNode }[];
};

const strongClass = "font-semibold text-racing-900 dark:text-white";

const experiences: ExperienceItem[] = [
  {
    company: "CoreStory",
    role: "Enterprise Account Executive",
    period: "Nov 2026 – Present",
    location: BASE_LOCATION.label,
    accent: "bg-racing-700 dark:bg-tan-300",
    highlight: "Current Role",
    isCurrent: true,
    bullets: [
      {
        key: "corestory-ctos",
        content: (
          <>
            Partner with <strong className={strongClass}>CTOs and VPs of Engineering</strong> at
            regulated and Fortune 2000 enterprises adopting CoreStory for legacy modernization and
            AI coding workflows.
          </>
        ),
      },
      {
        key: "corestory-gtm",
        content: (
          <>
            Run full-cycle enterprise deals from technical discovery and{" "}
            <strong className={strongClass}>repo-grounded POVs</strong> through security review and
            executive business cases.
          </>
        ),
      },
      {
        key: "corestory-exp",
        content: (
          <>
            Use eight years of hands-on engineering and pre-sales work to evaluate architecture
            trade-offs directly with staff engineers and translate codebase risk for budget owners.
          </>
        ),
      },
    ],
  },
  {
    company: "Datadog",
    role: "Enterprise Sales Engineer → Senior Enterprise Sales Engineer",
    period: "Jul 2024 – Nov 2026",
    location: "Greater Cleveland, Ohio",
    accent: "bg-tan-500 dark:bg-tan-400",
    highlight: "2025 SE Overachiever of the Year",
    bullets: [
      {
        key: "datadog-accounts",
        content: (
          <>
            Led technical discovery, architecture design, and deal strategy across{" "}
            <strong className={strongClass}>30+ enterprise and Fortune 1000 accounts</strong>;
            promoted to <strong className={strongClass}>Senior Enterprise Sales Engineer</strong>.
          </>
        ),
      },
      {
        key: "datadog-awards",
        content: (
          <>
            Named <strong className={strongClass}>2025 SE Overachiever of the Year</strong> and{" "}
            <strong className={strongClass}>2x SE of the Quarter</strong> while sourcing $3M+ in
            new whitespace pipeline across APM, logs, and RUM rollouts.
          </>
        ),
      },
      {
        key: "datadog-pov",
        content: (
          <>
            Scoped multi-threaded proof-of-value engagements with upfront technical exit criteria so
            platform teams moved cleanly from sandbox validation to production.
          </>
        ),
      },
    ],
  },
  {
    company: "Appen",
    role: "Applied AI Solutions Architect (Pre-Sales)",
    period: "Feb 2022 – Jul 2024",
    location: "Greater Cleveland, Ohio",
    accent: "bg-racing-600 dark:bg-racing-400",
    highlight: "Top-Performing SA",
    bullets: [
      {
        key: "appen-rank",
        content: (
          <>
            Owned technical architecture and pre-sales execution for six-figure+ AI training and
            evaluation programs,{" "}
            <strong className={strongClass}>
              leading the Solutions Architect team in closed-won revenue
            </strong>
            .
          </>
        ),
      },
      {
        key: "appen-winrate",
        content: (
          <>
            Built custom evaluation demos tied to customer model quality targets, lifting{" "}
            <strong className={strongClass}>enterprise win rates by 35%</strong>.
          </>
        ),
      },
      {
        key: "appen-expansion",
        content: (
          <>
            Grew existing accounts by <strong className={strongClass}>$700K+</strong> annually by
            tying pipeline delivery directly to production ML milestones.
          </>
        ),
      },
    ],
  },
  {
    company: "Thentia",
    role: "Sales Engineer",
    period: "May 2021 – Feb 2022",
    location: "Greater Cleveland, Ohio",
    accent: "bg-tan-400",
    bullets: [
      {
        key: "thentia-arr",
        content: (
          <>
            Served as sole Sales Engineer on{" "}
            <strong className={strongClass}>multiple $1M+ ARR enterprise deals</strong> for
            regulatory and public-sector agencies, from discovery through contract signature.
          </>
        ),
      },
      {
        key: "thentia-demos",
        content: (
          <>
            Delivered executive demonstrations covering security, workflow automation, and system
            integration requirements.
          </>
        ),
      },
      {
        key: "thentia-crm",
        content: (
          <>
            Automated CRM and internal sales workflows to give leadership cleaner pipeline visibility
            and cut manual reporting overhead.
          </>
        ),
      },
    ],
  },
  {
    company: "Lakeside Software",
    role: "Applied Engineer → Technical Account Manager → Sales Engineer",
    period: "Jun 2018 – May 2021",
    location: "Greater Cleveland, OH · Ann Arbor, MI",
    accent: "bg-racing-400",
    bullets: [
      {
        key: "lakeside-quota",
        content: (
          <>
            Led technical validation and partner co-selling with IBM/Kyndryl and Lenovo to close a
            multi-million-dollar enterprise win, reaching{" "}
            <strong className={strongClass}>426% quota attainment</strong>.
          </>
        ),
      },
      {
        key: "lakeside-tam",
        content: (
          <>
            Managed a <strong className={strongClass}>$2M+ book of business</strong> across 20
            enterprise accounts as Technical Account Manager with a{" "}
            <strong className={strongClass}>95% retention rate</strong>.
          </>
        ),
      },
      {
        key: "lakeside-ae",
        content: (
          <>
            Started as an Applied Engineer writing SQL, PowerShell, Power BI, and Intel EMA
            integrations for enterprise telemetry deployments.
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
      className="section-parallax-scope relative overflow-clip py-24 md:py-28 bg-tan-50 dark:bg-racing-950 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div
        aria-hidden="true"
        className="section-parallax-layer pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-[38rem] w-[52rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(194,149,94,0.12),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(194,149,94,0.08),transparent_65%)] blur-2xl"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeIn variant="section">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                02 / EXPERIENCE
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              A career built on{" "}
              <span className="text-racing-700 dark:text-tan-300">
                technical credibility.
              </span>
            </h2>
          </div>
        </FadeIn>

        <div className="experience-timeline relative space-y-6">
          {/* Muted base timeline track + scroll-drawn golden spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[11px] top-6 bottom-6 w-px bg-tan-300/60 dark:bg-tan-400/20"
          />
          <div
            aria-hidden="true"
            className="experience-spine-fill hidden md:block absolute left-[10.5px] top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-tan-400 via-tan-400/80 to-racing-600/50 dark:from-tan-300 dark:via-tan-400/70 dark:to-tan-400/20"
          />

          {experiences.map((exp, i) => (
            <FadeIn key={exp.company + exp.role} delay={i * 70} stagger={0}>
              <div className="group relative md:pl-10">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`hidden md:flex absolute items-center justify-center rounded-full transition-[transform,border-color,background-color] duration-200 group-hover:scale-125 motion-reduce:transform-none ${
                    exp.isCurrent
                      ? "left-0 top-8 w-6 h-6 bg-tan-400/20 border border-tan-500 dark:border-tan-300 shadow-[0_0_12px_rgba(194,149,94,0.35)]"
                      : "left-[5px] top-9 w-3.5 h-3.5 bg-tan-50 dark:bg-racing-950 border-2 border-tan-400 dark:border-tan-400/60 group-hover:border-tan-500 group-hover:bg-tan-400/30 dark:group-hover:border-tan-300"
                  }`}
                >
                  {exp.isCurrent && (
                    <span className="w-2 h-2 rounded-full bg-tan-500 dark:bg-tan-300" />
                  )}
                </span>

                <article
                  data-spotlight
                  className={`surface-card surface-card-interactive overflow-clip bg-white dark:bg-racing-900/75 border border-tan-200/90 dark:border-tan-400/20 rounded-xl p-6 sm:p-8 hover:border-tan-400/80 ${
                    exp.isCurrent ? "border-l-2 border-l-tan-400 dark:border-l-tan-400" : ""
                  }`}
                >
                  {/* Card Top Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-tan-200/80 dark:border-tan-400/15">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-0.5">
                        <p className="text-sm font-semibold tracking-[0.12em] uppercase text-tan-700 dark:text-tan-300/90 tabular-nums">
                          {exp.period}
                        </p>
                        <span className="hidden sm:inline text-tan-300 dark:text-tan-500/60" aria-hidden="true">
                          ·
                        </span>
                        <p className="text-sm text-tan-700/85 dark:text-tan-200/75">
                          {exp.location}
                        </p>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        <BrandLogo name={exp.company} size="lg" />
                        <h3 className="font-display text-2xl font-semibold text-racing-900 dark:text-white leading-tight">
                          {exp.company}
                        </h3>
                        {exp.highlight && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium tracking-wide text-racing-800 dark:text-tan-200 border border-tan-300/80 dark:border-tan-400/30 rounded-sm bg-tan-50/70 dark:bg-racing-950/60">
                            <span
                              className="w-1 h-1 rounded-full bg-tan-500 dark:bg-tan-300"
                              aria-hidden="true"
                            />
                            {exp.highlight}
                          </span>
                        )}
                      </div>

                      <h4 className="mt-2 text-base sm:text-lg font-semibold text-racing-900/90 dark:text-tan-100 leading-snug">
                        {exp.role}
                      </h4>
                    </div>
                  </div>

                  {/* Outcomes */}
                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet.key}
                        className="flex gap-3 text-[15px] sm:text-base text-tan-900/85 dark:text-tan-100/85 leading-relaxed"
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

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium">
          <Link
            href="/resume"
            data-rum-action="experience_resume"
            className="group inline-flex items-center gap-1.5 text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white transition-colors"
          >
            <span>Full resume</span>
            <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none">→</span>
          </Link>
          <Link
            href="/certifications"
            data-rum-action="experience_certifications"
            className="group inline-flex items-center gap-1.5 text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white transition-colors"
          >
            <span>Expertise &amp; verified certifications</span>
            <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
