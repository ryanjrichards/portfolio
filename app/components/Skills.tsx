import type { ReactNode } from "react";
import FadeIn from "./FadeIn";

type CapabilityItem = {
  label: string;
  detail: string;
};

type SkillGroup = {
  numeral: string;
  category: string;
  subtitle: string;
  icon: ReactNode;
  capabilities: CapabilityItem[];
  proof: string[];
};

const skillGroups: SkillGroup[] = [
  {
    numeral: "I.",
    category: "Code Intelligence & Agentic AI",
    subtitle:
      "Turning legacy monoliths and undocumented business rules into grounded specs for engineers and AI coding agents.",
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
    capabilities: [
      {
        label: "MCP & Spec-Driven Context",
        detail:
          "Connecting Model Context Protocol servers to coding-agent workflows so AI ships against real business logic.",
      },
      {
        label: "Legacy Codebase Discovery",
        detail:
          "Surfacing hidden cross-file rules and dependencies across complex repositories before modernization begins.",
      },
      {
        label: "LLM Evaluation & Data Pipelines",
        detail:
          "Designing human-in-the-loop evaluation and AI data workflows honed across enterprise AI engagements at Appen.",
      },
    ],
    proof: ["CoreStory MCP", "Hugging Face MCP ×2", "AWS AI Practitioner", "SQL"],
  },
  {
    numeral: "II.",
    category: "Multi-Cloud & Observability",
    subtitle:
      "Speaking the same architectural language as staff engineers, SREs, and platform leaders across AWS, Azure, and GCP.",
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
    capabilities: [
      {
        label: "Full-Stack Telemetry",
        detail:
          "Architecting APM, distributed tracing, log pipelines, Browser RUM, and Code Security rollouts in production.",
      },
      {
        label: "Multi-Cloud Fluency",
        detail:
          "Certified across GCP, AWS, and Azure—able to whiteboard live architectures without punting technical depth.",
      },
      {
        label: "Proof-of-Value Engineering",
        detail:
          "Scoping tight evaluations with measurable exit criteria that convert cleanly from sandbox to production.",
      },
    ],
    proof: ["GCP ACE", "AWS & Azure", "Datadog APM & Logs", "Browser RUM"],
  },
  {
    numeral: "III.",
    category: "Technical Enterprise GTM",
    subtitle:
      "An AE who started as an Applied Engineer and Senior SE—earning architecture trust first, then building CFO-ready cases.",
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
    capabilities: [
      {
        label: "Six- & Seven-Figure Deal Rigor",
        detail:
          "Running MEDDPICC qualification, mutual action plans, and multi-threaded builds across mid-enterprise to Fortune 2000 accounts.",
      },
      {
        label: "Codebase-to-Boardroom ROI",
        detail:
          "Translating AI rework, onboarding drag, and reliability risk into defensible executive business cases.",
      },
      {
        label: "Whitespace Pipeline Creation",
        detail:
          "Generating net-new enterprise demand through technical workshops, live demos, and scoped POVs ($8M+ closed/won).",
      },
    ],
    proof: ["MEDDPICC", "3 Pillar Demo Certified", "2025 Datadog SE Overachiever"],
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
        className="section-parallax-layer pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-[26rem] max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(194,149,94,0.11),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(39,105,79,0.16),transparent_70%)]"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeIn variant="section">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                03 / OPERATING EDGE
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              Where engineering depth meets{" "}
              <span className="text-racing-700 dark:text-tan-300">
                enterprise execution.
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

                <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold tracking-tight text-racing-900 dark:text-white leading-snug mb-2">
                  {group.category}
                </h3>
                <p className="text-[15px] text-tan-800/85 dark:text-tan-200/80 leading-relaxed mb-6">
                  {group.subtitle}
                </p>

                <span className="h-px w-full bg-tan-200/80 dark:bg-tan-400/20 mb-5" aria-hidden="true" />

                <ul className="space-y-4 mb-6">
                  {group.capabilities.map((cap) => (
                    <li
                      key={cap.label}
                      className="pl-3.5 border-l-2 border-tan-300/70 dark:border-tan-400/35"
                    >
                      <p className="text-sm font-semibold text-racing-900 dark:text-tan-50">
                        {cap.label}
                      </p>
                      <p className="text-sm text-tan-800/85 dark:text-tan-200/80 leading-relaxed mt-0.5">
                        {cap.detail}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-tan-200/80 dark:border-tan-400/20">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-tan-600 dark:text-tan-300/80 mb-2.5">
                    Verified Stack &amp; Proof
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.proof.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs font-medium bg-white/80 dark:bg-racing-900/70 border border-tan-200/90 dark:border-tan-400/20 text-racing-800 dark:text-tan-200 rounded-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
