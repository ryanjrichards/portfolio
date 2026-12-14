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

const enterpriseUseCases = [
  {
    segment: "Financial Services · Insurance",
    title: "Legacy Modernization & Monolith Risk",
    summary:
      "Surface hidden business rules, regulatory checks, and cross-module dependencies before touching mission-critical systems.",
  },
  {
    segment: "Telecom · Healthcare · Enterprise",
    title: "Scaling AI Coding Agents Safely",
    summary:
      "Replace repeated session-by-session rediscovery with persistent MCP codebase context so AI agents ship reliable changes.",
  },
  {
    segment: "Retail · Logistics · High-Growth",
    title: "M&A Integration & Engineer Onboarding",
    summary:
      "Compress time-to-first-commit across unfamiliar repositories by giving new and acquired teams shared architectural truth.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="py-24 md:py-28 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Narrative */}
          <FadeIn className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                01 / ABOUT
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.15] mb-8">
              Built on the technical side. Proven in{" "}
              <span className="text-racing-700 dark:text-tan-300">
                enterprise sales.
              </span>
            </h2>

            <div className="space-y-5 text-base sm:text-[17px] text-tan-900/85 dark:text-tan-100/85 leading-[1.75]">
              <p>
                I partner with engineering and executive leaders across financial services,
                insurance, healthcare, telecom, retail, and logistics as an Enterprise Account
                Executive at CoreStory.
              </p>
              <p>
                I came to enterprise sales from hands-on engineering — starting in 2018 writing SQL
                and PowerShell as an Applied Engineer at Lakeside Software, progressing through
                Technical Account Manager and Sales Engineer roles at Lakeside and Thentia, leading
                AI data pipeline architecture as a top-performing Solutions Architect at Appen ($4M
                annual pipeline, +35% win-rate lift), and serving as
                a Senior Enterprise Sales Engineer at Datadog, where I was named 2025 SE
                Overachiever of the Year.
              </p>
            </div>

            {/* 3-Column Architectural Fact Strip */}
            <dl className="grid sm:grid-cols-3 gap-5 mt-9 pt-6 border-t border-tan-200 dark:border-tan-400/20">
              <div>
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-tan-600 dark:text-tan-300">
                  <svg
                    className="w-4 h-4 text-tan-500 dark:text-tan-300 shrink-0"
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
                  <span>Location</span>
                </dt>
                <dd className="mt-1 pl-6 text-sm font-medium text-racing-900 dark:text-tan-100 leading-snug">
                  Greater Cleveland, Ohio
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-tan-600 dark:text-tan-300">
                  <svg
                    className="w-4 h-4 text-tan-500 dark:text-tan-300 shrink-0"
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
                  <span>Education</span>
                </dt>
                <dd className="mt-1 pl-6 text-sm font-medium text-racing-900 dark:text-tan-100 leading-snug">
                  University of Pittsburgh · B.S. Information Science, Networks &amp; Security
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-tan-600 dark:text-tan-300">
                  <svg
                    className="w-4 h-4 text-tan-500 dark:text-tan-300 shrink-0"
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
                  <span>Language</span>
                </dt>
                <dd className="mt-1 pl-6 text-sm font-medium text-racing-900 dark:text-tan-100 leading-snug">
                  Mandarin Chinese Minor
                </dd>
              </div>
            </dl>
          </FadeIn>

          {/* CoreStory · The Context Benchmark Panel */}
          <div className="lg:col-span-5">
            <FadeIn delay={150}>
              <aside
                aria-label="CoreStory Context Benchmark"
                className="surface-dark relative overflow-hidden rounded-xl border border-racing-800 dark:border-tan-400/30 bg-racing-950 text-tan-50 p-7 sm:p-8 shadow-xl shadow-racing-950/15 bg-luxury-grain"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-tan-400/10 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-tan-300">
                      CoreStory · The Context Benchmark
                    </p>
                    <span className="px-2.5 py-0.5 rounded-full bg-tan-400/15 border border-tan-400/35 text-xs font-semibold text-tan-300 tabular-nums whitespace-nowrap">
                      2×–3×+ Lift
                    </span>
                  </div>

                  <p className="text-sm text-tan-100/75 leading-relaxed mb-4">
                    Hidden cross-file business rules caught or fixed across legacy repos (up to
                    250k+ LOC)
                  </p>

                  {/* Before -> After Range Comparison Chart */}
                  <figure className="border-y border-tan-400/25 py-5 mb-5">
                    <div className="space-y-4">
                      {/* Track 1 (Before): Agents Alone */}
                      <div>
                        <div className="flex items-baseline justify-between gap-3 mb-2">
                          <div className="flex items-baseline gap-2 min-w-0">
                            <span className="text-sm font-medium text-tan-100/85">
                              Agents Alone
                            </span>
                            <span className="text-xs text-tan-200/65 truncate">
                              No persistent context
                            </span>
                          </div>
                          <span className="font-display text-xl sm:text-2xl font-normal tracking-tight text-tan-100/65 leading-none tabular-nums whitespace-nowrap shrink-0">
                            4–36%
                          </span>
                        </div>
                        <div
                          className="h-4 rounded-full bg-racing-900/90 border border-tan-400/15 relative overflow-hidden"
                          role="img"
                          aria-label="Agents alone: 4 to 36 percent of hidden business rules caught or fixed"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-1/4 w-px bg-tan-400/15"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-1/2 w-px bg-tan-400/15"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-3/4 w-px bg-tan-400/15"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-[36%] border-l border-dashed border-tan-200/35"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0.5 left-[4%] w-[32%] rounded-full bg-tan-100/25 border border-tan-200/45 flex items-center justify-between px-1"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-tan-100/80" />
                            <span className="w-1.5 h-1.5 rounded-full bg-tan-100/80" />
                          </span>
                        </div>
                      </div>

                      {/* Track 2 (After): + CoreStory MCP */}
                      <div>
                        <div className="flex items-baseline justify-between gap-3 mb-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full bg-tan-300 shrink-0"
                            />
                            <span className="text-sm font-semibold text-white">
                              + CoreStory MCP
                            </span>
                            <span className="text-xs text-tan-300/85 truncate">
                              Persistent knowledge graph
                            </span>
                          </div>
                          <span className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-tan-300 leading-none tabular-nums whitespace-nowrap shrink-0">
                            40–74%
                          </span>
                        </div>
                        <div
                          className="h-4 rounded-full bg-racing-900/90 border border-tan-400/25 relative overflow-hidden"
                          role="img"
                          aria-label="With CoreStory MCP: 40 to 74 percent of hidden business rules caught or fixed"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-1/4 w-px bg-tan-400/15"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-1/2 w-px bg-tan-400/15"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-3/4 w-px bg-tan-400/15"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-[36%] border-l border-dashed border-tan-200/35"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0.5 left-[40%] w-[34%] rounded-full bg-gradient-to-r from-tan-400 to-tan-300 shadow-[0_0_16px_rgba(212,180,136,0.45)] flex items-center justify-between px-1"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-racing-950/75" />
                            <span className="w-1.5 h-1.5 rounded-full bg-racing-950/75" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="mt-3 flex justify-between text-xs font-medium tracking-wider text-tan-200/75 tabular-nums"
                    >
                      {scaleTicks.map((tick) => (
                        <span key={tick}>{tick}</span>
                      ))}
                    </div>

                    <figcaption className="mt-4 rounded-lg bg-racing-900/75 border border-tan-400/20 px-3.5 py-2.5 text-sm text-tan-100/90 leading-relaxed">
                      <strong className="font-semibold text-tan-300">No overlap:</strong> even the
                      40% floor with MCP clears the 36% ceiling of agents working alone.
                    </figcaption>
                  </figure>

                  <p className="text-[15px] text-tan-100/80 leading-relaxed mb-6">
                    AI coding agents write code fast, but fail without the business rules buried in
                    enterprise codebases. Persistent code intelligence via MCP turns complex
                    repositories into shared architectural truth.
                  </p>

                  {/* Target Industries Strip */}
                  <div className="pt-4 border-t border-tan-400/20 mb-6">
                    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-300/85 mb-2.5">
                      Enterprise Verticals
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {verticals.map((vertical) => (
                        <span
                          key={vertical}
                          className="px-2.5 py-1 text-xs rounded bg-racing-900/80 border border-tan-400/20 text-tan-100/90"
                        >
                          {vertical}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-medium">
                    <a
                      href="https://corestory.ai?utm_source=ryanjrichards.io&utm_medium=referral"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-rum-action="corestory_explore"
                      className="group inline-flex items-center gap-1.5 text-tan-300 hover:text-white transition-colors"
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
                      className="text-tan-100/75 hover:text-tan-200 transition-colors"
                    >
                      Read Featured Insights ↓
                    </a>
                  </div>
                </div>
              </aside>
            </FadeIn>
          </div>
        </div>

        {/* Anonymized Enterprise Use Cases */}
        <FadeIn delay={200}>
          <div className="mt-16 pt-12 border-t border-tan-200 dark:border-tan-400/20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300 mb-2">
                  WHERE I HELP ENGINEERING LEADERS
                </p>
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-racing-900 dark:text-white">
                  Three enterprise patterns where{" "}
                  <span className="text-racing-700 dark:text-tan-300">
                    persistent context pays off.
                  </span>
                </h3>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {enterpriseUseCases.map((useCase) => (
                <div
                  key={useCase.title}
                  className="rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/55 dark:bg-racing-950/60 p-6"
                >
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-tan-700 dark:text-tan-300 mb-2">
                    {useCase.segment}
                  </p>
                  <h4 className="font-display text-xl font-semibold text-racing-900 dark:text-white mb-2 leading-snug">
                    {useCase.title}
                  </h4>
                  <p className="text-[15px] text-tan-900/80 dark:text-tan-100/80 leading-relaxed">
                    {useCase.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
