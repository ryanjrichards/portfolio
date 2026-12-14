import type { ReactNode } from "react";
import FadeIn from "./FadeIn";

type SkillGroup = {
  numeral: string;
  category: string;
  subtitle: string;
  icon: ReactNode;
  skills: string[];
};

const skillGroups: SkillGroup[] = [
  {
    numeral: "I.",
    category: "Code Intelligence & AI",
    subtitle:
      "Translating complex enterprise repos into shared developer and AI agent context.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="6" cy="6" r="2.25" strokeWidth={1.75} />
        <circle cx="18" cy="6" r="2.25" strokeWidth={1.75} />
        <circle cx="12" cy="18" r="2.25" strokeWidth={1.75} />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M8.1 7.2L10.7 16M15.9 7.2L13.3 16M8.25 6h7.5"
        />
      </svg>
    ),
    skills: [
      "Code Intelligence",
      "MCP & Agentic Context",
      "Enterprise AI Adoption",
      "LLM Evaluation",
      "AI Data Pipelines",
      "SQL",
    ],
  },
  {
    numeral: "II.",
    category: "Cloud & Observability",
    subtitle:
      "Multi-cloud architecture, distributed tracing, and production reliability at scale.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M3 13h3.5l2.2-5.5 3.6 9 2.4-6 1.8 2.5H21"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 19h16M4 5h16"
          opacity={0.45}
        />
      </svg>
    ),
    skills: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Datadog",
      "APM & Distributed Tracing",
      "Cloud Modernization",
    ],
  },
  {
    numeral: "III.",
    category: "Enterprise GTM & Value",
    subtitle:
      "Technical credibility paired with executive alignment and MEDDPICC rigor.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="8.5" strokeWidth={1.75} />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2z"
        />
      </svg>
    ),
    skills: [
      "Full-Cycle Enterprise Sales",
      "MEDDIC / MEDDPICC",
      "Executive Alignment",
      "Value-Based Discovery",
      "ROI & Business Cases",
      "Technical Storytelling",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className="section-parallax-scope relative overflow-clip py-24 md:py-28 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div
        aria-hidden="true"
        className="section-parallax-layer pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-[26rem] max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(194,149,94,0.11),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(39,105,79,0.16),transparent_70%)] blur-2xl"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeIn variant="section">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                03 / EXPERTISE
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              What I bring{" "}
              <span className="text-racing-700 dark:text-tan-300">
                to the table.
              </span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <FadeIn key={group.category} stagger={idx as 0 | 1 | 2} className="flex">
              <div
                data-spotlight
                className="group surface-card surface-card-interactive relative overflow-clip bg-tan-50/65 dark:bg-racing-950/70 border border-tan-200 dark:border-tan-400/20 rounded-xl p-7 sm:p-8 flex flex-col w-full hover:border-tan-400/80"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-racing-700/70 via-tan-400/80 to-tan-300/60"
                />

                <div className="flex items-center justify-between gap-3 mb-5 pt-1">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-racing-900 border border-tan-200 dark:border-tan-400/25 flex items-center justify-center text-racing-700 dark:text-tan-300 shadow-2xs transition-[transform,border-color] duration-200 group-hover:scale-105 group-hover:border-tan-400/70 motion-reduce:transform-none">
                    {group.icon}
                  </div>
                  <span className="font-display italic text-2xl text-tan-500 dark:text-tan-300">
                    {group.numeral}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-racing-900 dark:text-tan-100 uppercase tracking-[0.16em] mb-2">
                  {group.category}
                </h3>
                <p className="text-[15px] text-tan-800/85 dark:text-tan-200/80 leading-relaxed mb-6">
                  {group.subtitle}
                </p>

                <span className="h-px w-full bg-tan-200/80 dark:bg-tan-400/20 mb-5" aria-hidden="true" />

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 text-sm px-3 py-1.5 border border-tan-200/90 dark:border-tan-400/25 text-racing-900 dark:text-tan-100 rounded-sm font-medium bg-white/80 dark:bg-racing-900/60 hover:-translate-y-0.5 hover:bg-racing-900 hover:text-tan-50 hover:border-racing-900 dark:hover:bg-tan-400 dark:hover:text-racing-950 dark:hover:border-tan-400 transition-[transform,background-color,color,border-color] duration-200 motion-reduce:transform-none"
                    >
                      <span
                        className="w-1 h-1 rounded-full bg-tan-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
