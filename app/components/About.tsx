import type { ReactNode } from "react";
import BrandLogo from "./BrandLogo";
import FadeIn from "./FadeIn";

const verticals = [
  "Financial Services",
  "Insurance",
  "Healthcare",
  "Telecom",
  "Retail",
  "Logistics",
];

const scaleTicks = ["0%", "25%", "50%", "75%", "100%"];

const careerMilestones = [
  {
    period: "2018",
    role: "Applied Eng",
    company: "Lakeside",
    logoName: "Lakeside Software",
    current: false,
  },
  {
    period: "2020–2024",
    role: "SE & AI SA",
    company: "Thentia · Appen",
    logoName: "Appen",
    current: false,
  },
  {
    period: "2024–2026",
    role: "Senior SE",
    company: "Datadog",
    logoName: "Datadog",
    current: false,
  },
  {
    period: "Now",
    role: "Enterprise AE",
    company: "CoreStory",
    logoName: "CoreStory",
    current: true,
  },
];

type UseCasePattern = {
  numeral: string;
  segment: string;
  title: string;
  trap: string;
  shift: string;
  outcome: string;
  icon: ReactNode;
};

const enterpriseUseCases: UseCasePattern[] = [
  {
    numeral: "01",
    segment: "COBOL · Java/J2EE · Legacy Monoliths",
    title: "Rewriting Systems Nobody Fully Understands",
    trap:
      "Ten years of compliance patches, edge-case overrides, and retired authors live only in the code. Teams spend months interviewing SMEs—and still break billing or underwriting rules on cutover.",
    shift:
      "Extract authoritative specs, regulatory checks, and cross-file dependencies directly from the repo before anyone opens a migration branch.",
    outcome: "Spec-driven migrations without blind cutovers",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M12 3l8 4v5c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V7l8-4z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    numeral: "02",
    segment: "Claude Code · Cursor · Copilot at Scale",
    title: "AI Agents Shipping Fast—and Failing Review",
    trap:
      "Coding agents write clean-looking PRs in minutes, then silently violate invariants three services away. Senior engineers burn their week reviewing AI rework instead of shipping.",
    shift:
      "Ground every agent session over MCP against one persistent knowledge graph so changes respect architecture, not just the open file.",
    outcome: "Fewer silent regressions & lower PR review drag",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
  },
  {
    numeral: "03",
    segment: "Post-M&A · Team Handovers · Re-Orgs",
    title: "Inheriting Repos After the Architects Leave",
    trap:
      "An acquisition closes or a founding principal leaves, and a 250k+ LOC codebase becomes a black box. New hires spend quarters afraid to touch core paths.",
    shift:
      "Turn undocumented systems into an interactive, queryable architecture model so inherited teams trace workflows to exact lines of code on day one.",
    outcome: "Day-one traceability across unfamiliar repos",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
  },
];

function TrackGuides() {
  return (
    <>
      <span aria-hidden="true" className="absolute inset-y-0 left-1/4 w-px bg-white/10" />
      <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
      <span aria-hidden="true" className="absolute inset-y-0 left-3/4 w-px bg-white/10" />
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-[36%] border-l border-dashed border-[#A7A6A6]/35"
      />
    </>
  );
}

export default function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="section-parallax-scope relative overflow-clip py-24 md:py-28 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      {/* Subtle atmospheric ambient pool & architectural blueprint texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[30rem] w-[30rem] rounded-full bg-tan-300/15 dark:bg-tan-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="section-parallax-layer pointer-events-none absolute inset-0 bg-architectural-grid opacity-50 dark:opacity-20 [mask-image:radial-gradient(85%_75%_at_50%_35%,#000_25%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Narrative & Career Progression */}
          <FadeIn className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                01 / ABOUT
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.15] mb-7">
              Built on the technical side. Proven in{" "}
              <span className="text-racing-700 dark:text-tan-300">
                enterprise sales.
              </span>
            </h2>

            <div className="space-y-5 text-base sm:text-[17px] text-tan-900/85 dark:text-tan-100/85 leading-[1.75]">
              <p>
                I partner with engineering and executive leaders across financial services,
                insurance, healthcare, telecom, retail, and logistics as an{" "}
                <strong className="font-semibold text-racing-900 dark:text-white">
                  Enterprise Account Executive at CoreStory
                </strong>
                .
              </p>
              <p>
                I came to enterprise sales from hands-on engineering — starting in 2018 writing SQL
                and PowerShell as an Applied Engineer at{" "}
                <strong className="font-semibold text-racing-900 dark:text-white">
                  Lakeside Software
                </strong>
                , progressing through Technical Account Manager and Sales Engineer roles at Lakeside
                and Thentia, leading AI data pipeline architecture as a{" "}
                <strong className="font-semibold text-racing-900 dark:text-white">
                  top-performing Solutions Architect at Appen
                </strong>{" "}
                ($4M annual pipeline, +35% win-rate lift), and serving as a{" "}
                <strong className="font-semibold text-racing-900 dark:text-white">
                  Senior Enterprise Sales Engineer at Datadog
                </strong>{" "}
                (2025 SE Overachiever of the Year).
              </p>
            </div>

            {/* Open Editorial Career Arc Rail */}
            <div className="mt-9 pt-7 border-t border-tan-200/85 dark:border-tan-400/20">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-700 dark:text-tan-300 mb-5">
                Career Arc · Applied Engineering to Enterprise Sales
              </p>
              <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-6">
                {/* Base horizontal track (dedicated top rail above all text) */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute top-[9px] left-[7px] right-[calc(25%-22px)] h-[2px] rounded-full bg-tan-300/55 dark:bg-tan-400/20"
                />
                {/* Scroll-drawn golden progress fill */}
                <span
                  aria-hidden="true"
                  className="career-arc-rail hidden sm:block absolute top-[9px] left-[7px] right-[calc(25%-22px)] h-[2px] rounded-full bg-gradient-to-r from-racing-600/75 via-tan-400 to-tan-300 dark:from-tan-400/45 dark:via-tan-400 dark:to-tan-300"
                />

                {careerMilestones.map((step) => (
                  <a
                    key={step.company}
                    href="#experience"
                    className="group relative flex flex-col hover:-translate-y-0.5 transition-transform duration-200 motion-reduce:transform-none focus-visible:rounded-lg"
                  >
                    {/* Dedicated dot track row (never shares vertical space with text) */}
                    <div className="relative h-5 flex items-center mb-3">
                      <span
                        aria-hidden="true"
                        className={`relative z-10 w-3.5 h-3.5 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-125 motion-reduce:transform-none ${
                          step.current
                            ? "bg-tan-400 ring-4 ring-tan-400/25 shadow-[0_0_14px_rgba(194,149,94,0.6)]"
                            : "bg-white dark:bg-racing-900 border-2 border-tan-400 group-hover:border-racing-700 dark:group-hover:border-tan-300"
                        }`}
                      />
                    </div>

                    <div className="mb-1.5">
                      <span
                        className={`inline-flex items-center text-xs font-semibold uppercase tracking-[0.12em] tabular-nums ${
                          step.current
                            ? "px-2 py-0.5 rounded-full bg-tan-400/15 border border-tan-400/40 text-tan-700 dark:text-tan-300"
                            : "py-0.5 text-tan-700/80 dark:text-tan-200/75"
                        }`}
                      >
                        {step.period}
                      </span>
                    </div>

                    <p className="text-[15px] font-semibold text-racing-900 dark:text-white leading-snug whitespace-nowrap group-hover:text-racing-700 dark:group-hover:text-tan-200 transition-colors">
                      {step.role}
                    </p>

                    <div className="mt-1.5 flex items-center gap-2 min-w-0">
                      <BrandLogo name={step.logoName} size="sm" />
                      <span className="text-xs font-medium text-tan-700 dark:text-tan-300/90 truncate">
                        {step.company}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* 3-Card Fact Strip */}
            <dl className="grid sm:grid-cols-3 gap-3.5 mt-7">
              <div
                data-spotlight
                className="group surface-card surface-card-interactive overflow-clip rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-white dark:bg-racing-950/60 p-4 hover:border-tan-400/80"
              >
                <dt className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-tan-600 dark:text-tan-300">
                  <span className="w-8 h-8 rounded-lg bg-tan-50 dark:bg-racing-900 border border-tan-200/80 dark:border-tan-400/25 flex items-center justify-center text-racing-700 dark:text-tan-300 shrink-0 transition-[transform,border-color] duration-200 group-hover:scale-105 group-hover:border-tan-400/70 motion-reduce:transform-none">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </span>
                  <span>Location</span>
                </dt>
                <dd className="mt-2.5 text-sm font-medium text-racing-900 dark:text-tan-100 leading-snug">
                  Greater Cleveland, Ohio
                </dd>
              </div>

              <div
                data-spotlight
                className="group surface-card surface-card-interactive overflow-clip rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-white dark:bg-racing-950/60 p-4 hover:border-tan-400/80"
              >
                <dt className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-tan-600 dark:text-tan-300">
                  <span className="w-8 h-8 rounded-lg bg-tan-50 dark:bg-racing-900 border border-tan-200/80 dark:border-tan-400/25 flex items-center justify-center text-racing-700 dark:text-tan-300 shrink-0 transition-[transform,border-color] duration-200 group-hover:scale-105 group-hover:border-tan-400/70 motion-reduce:transform-none">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M12 14l9-5-9-5-9 5 9 5z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                      />
                    </svg>
                  </span>
                  <span>Education</span>
                </dt>
                <dd className="mt-2.5 text-sm font-medium text-racing-900 dark:text-tan-100 leading-snug">
                  University of Pittsburgh · B.S. Information Science, Networks &amp; Security
                </dd>
              </div>

              <div
                data-spotlight
                className="group surface-card surface-card-interactive overflow-clip rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-white dark:bg-racing-950/60 p-4 hover:border-tan-400/80"
              >
                <dt className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-tan-600 dark:text-tan-300">
                  <span className="w-8 h-8 rounded-lg bg-tan-50 dark:bg-racing-900 border border-tan-200/80 dark:border-tan-400/25 flex items-center justify-center text-racing-700 dark:text-tan-300 shrink-0 transition-[transform,border-color] duration-200 group-hover:scale-105 group-hover:border-tan-400/70 motion-reduce:transform-none">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                      />
                    </svg>
                  </span>
                  <span>Language</span>
                </dt>
                <dd className="mt-2.5 text-sm font-medium text-racing-900 dark:text-tan-100 leading-snug">
                  Mandarin Chinese Minor
                </dd>
              </div>
            </dl>
          </FadeIn>

          {/* CoreStory · The Context Benchmark Panel */}
          <div className="lg:col-span-5">
            <FadeIn stagger={1}>
              <aside
                data-spotlight
                aria-label="CoreStory Context Benchmark"
                className="surface-dark surface-card-corestory relative overflow-clip rounded-2xl border border-[#FFD83A]/25 text-white p-6 sm:p-7 bg-luxury-grain"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,216,58,0.14)_0%,transparent_70%)]"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BrandLogo name="CoreStory" size="md" surface="dark" />
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FFD83A] truncate">
                        CoreStory · Context Benchmark
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFD83A]/12 border border-[#FFD83A]/35 text-xs font-semibold text-[#FFD83A] tabular-nums whitespace-nowrap shrink-0">
                      2×–3×+ Lift
                    </span>
                  </div>

                  <p className="text-sm text-[#E0E0E0]/85 leading-relaxed mb-4">
                    Hidden cross-file business rules caught or fixed across legacy repos (up to
                    250k+ LOC)
                  </p>

                  {/* Recessed Data Frame */}
                  <figure className="rounded-xl bg-[#1A1D1B]/95 border border-white/10 p-4 sm:p-5 mb-5">
                    {/* Scannable KPI Comparison Header */}
                    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 pb-4 mb-4 border-b border-white/10">
                      <div>
                        <p className="text-xs font-medium text-[#A7A6A6]">Agents Alone</p>
                        <p className="font-display text-2xl font-normal tracking-tight text-[#E0E0E0]/75 tabular-nums mt-0.5">
                          4–36%
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full bg-[#FFD83A]/15 border border-[#FFD83A]/35 flex items-center justify-center text-sm font-semibold text-[#FFD83A]"
                      >
                        →
                      </span>
                      <div className="text-right">
                        <p className="text-xs font-semibold text-white">+ CoreStory MCP</p>
                        <p className="font-display text-3xl font-semibold tracking-tight text-[#FFD83A] leading-none tabular-nums mt-0.5">
                          40–74%
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Track 1 (Before): Agents Alone */}
                      <div>
                        <div className="flex items-baseline justify-between gap-2 mb-1.5">
                          <span className="text-sm font-medium text-[#E0E0E0]">
                            Agents Alone
                          </span>
                          <span className="text-xs text-[#A7A6A6]">No persistent context</span>
                        </div>
                        <div
                          className="h-4 rounded-full bg-[#0E0E0E] border border-white/10 relative overflow-hidden"
                          role="img"
                          aria-label="Agents alone: 4 to 36 percent of hidden business rules caught or fixed"
                        >
                          <TrackGuides />
                          <span
                            aria-hidden="true"
                            className="benchmark-bar-baseline absolute inset-y-0.5 left-[4%] w-[32%] rounded-full bg-[#A7A6A6]/30 border border-[#A7A6A6]/50 flex items-center justify-between px-1"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E0E0E0]/85" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E0E0E0]/85" />
                          </span>
                        </div>
                      </div>

                      {/* Track 2 (After): + CoreStory MCP */}
                      <div>
                        <div className="flex items-baseline justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full bg-[#FFD83A] shrink-0"
                            />
                            <span className="text-sm font-semibold text-white">
                              + CoreStory MCP
                            </span>
                          </div>
                          <span className="text-xs text-[#FFD83A]/85">
                            Persistent knowledge graph
                          </span>
                        </div>
                        <div
                          className="h-4 rounded-full bg-[#0E0E0E] border border-[#FFD83A]/30 relative overflow-hidden"
                          role="img"
                          aria-label="With CoreStory MCP: 40 to 74 percent of hidden business rules caught or fixed"
                        >
                          <TrackGuides />
                          <span
                            aria-hidden="true"
                            className="benchmark-bar-mcp absolute inset-y-0.5 left-[40%] w-[34%] rounded-full bg-gradient-to-r from-[#FFAC00] to-[#FFD83A] shadow-[0_0_16px_rgba(255,216,58,0.45)] flex items-center justify-between px-1"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0E0E0E]/85" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0E0E0E]/85" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="mt-3 flex justify-between text-xs font-medium tracking-wider text-[#A7A6A6] tabular-nums"
                    >
                      {scaleTicks.map((tick) => (
                        <span key={tick}>{tick}</span>
                      ))}
                    </div>
                  </figure>

                  {/* Target Industries Strip */}
                  <div className="mb-5">
                    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FFD83A]/90 mb-2.5">
                      Enterprise Verticals
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {verticals.map((vertical) => (
                        <span
                          key={vertical}
                          className="px-2.5 py-1 text-xs rounded bg-[#1A1D1B] border border-white/12 text-[#E0E0E0]"
                        >
                          {vertical}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[15px] font-medium">
                    <a
                      href="https://corestory.ai?utm_source=ryanjrichards.io&utm_medium=referral"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-rum-action="corestory_explore"
                      className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FFD83A] border border-[#FFD83A] text-[#0E0E0E] font-semibold hover:bg-[#FFAC00] hover:border-[#FFAC00] transition-colors"
                    >
                      <span>Explore CoreStory</span>
                      <span
                        className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </a>
                    <a
                      href="#insights"
                      className="text-[#E0E0E0]/85 hover:text-[#FFD83A] transition-colors"
                    >
                      Featured Insights ↓
                    </a>
                  </div>
                </div>
              </aside>
            </FadeIn>
          </div>
        </div>

        {/* Anonymized Enterprise Use Cases */}
        <div className="mt-16 pt-12 border-t border-tan-200 dark:border-tan-400/20">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300 mb-2">
                  WHERE ENGINEERING TEAMS CALL ME IN
                </p>
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-racing-900 dark:text-white">
                  Three moments when{" "}
                  <span className="text-racing-700 dark:text-tan-300">
                    tribal knowledge breaks down.
                  </span>
                </h3>
              </div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {enterpriseUseCases.map((useCase, idx) => (
              <FadeIn
                key={useCase.title}
                stagger={idx as 0 | 1 | 2}
                className="flex"
              >
                <article
                  data-spotlight
                  className="group surface-card surface-card-interactive relative overflow-clip rounded-2xl border border-tan-200/90 dark:border-tan-400/20 bg-white dark:bg-racing-950/75 p-6 sm:p-7 hover:border-tan-400/80 flex flex-col w-full"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-racing-700/70 via-tan-400/80 to-tan-300/60"
                  />

                  <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                    <div className="w-10 h-10 rounded-lg bg-tan-50 dark:bg-racing-900 border border-tan-200/90 dark:border-tan-400/25 flex items-center justify-center text-racing-700 dark:text-tan-300 shrink-0 transition-[transform,border-color] duration-200 group-hover:scale-105 group-hover:border-tan-400/70 motion-reduce:transform-none">
                      {useCase.icon}
                    </div>
                    <span className="font-display text-xl font-semibold text-tan-500/80 dark:text-tan-300/75 tabular-nums">
                      {useCase.numeral}
                    </span>
                  </div>

                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-tan-700 dark:text-tan-300 mb-2">
                    {useCase.segment}
                  </p>
                  <h4 className="font-display text-xl font-semibold text-racing-900 dark:text-white mb-4 leading-snug">
                    {useCase.title}
                  </h4>
                  <div className="space-y-3.5 flex-1">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-tan-600 dark:text-tan-300/80 mb-1">
                        The Trap
                      </p>
                      <p className="text-sm text-tan-900/80 dark:text-tan-100/80 leading-relaxed">
                        {useCase.trap}
                      </p>
                    </div>
                    <div className="pl-3 border-l-2 border-racing-600/60 dark:border-tan-400/50">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-racing-700 dark:text-tan-300 mb-1">
                        With Persistent Context
                      </p>
                      <p className="text-sm text-racing-900 dark:text-tan-50/95 leading-relaxed">
                        {useCase.shift}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-tan-200/70 dark:border-tan-400/15 flex items-center gap-2 text-xs font-semibold text-racing-700 dark:text-tan-300">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-tan-400 shrink-0"
                    />
                    <span>{useCase.outcome}</span>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
