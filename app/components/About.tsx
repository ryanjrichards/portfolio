import FadeIn from "./FadeIn";

const verticals = [
  "Financial Services",
  "Insurance",
  "Healthcare",
  "Telecom",
  "Retail",
  "Logistics",
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-28 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Narrative */}
          <FadeIn className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                01 / ABOUT
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.15] mb-8">
              Built on the technical side. Proven in{" "}
              <em className="italic font-medium text-racing-700 dark:text-tan-300">
                enterprise sales.
              </em>
            </h2>

            <div className="space-y-5 text-[15.5px] text-tan-900/85 dark:text-tan-100/85 leading-[1.75]">
              <p>
                I partner with engineering and executive leaders across financial services,
                insurance, healthcare, telecom, retail, and logistics as an Enterprise Account
                Executive at CoreStory.
              </p>
              <p>
                I came to enterprise sales from hands-on engineering — starting in 2018 writing SQL
                and PowerShell as an Applied Engineer at Lakeside Software, progressing through
                Technical Account Manager and Sales Engineer roles at Lakeside and Thentia, leading
                AI data pipeline architecture as Appen&apos;s #1 Solutions Architect, and serving as
                a Senior Enterprise Sales Engineer at Datadog, where I was named 2025 SE
                Overachiever of the Year.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-tan-200 dark:border-tan-400/20 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-xs tracking-wide text-tan-700 dark:text-tan-200/80">
              <span>Greater Cleveland, Ohio</span>
              <span>
                University of Pittsburgh · B.S. Information Science, Networks &amp; Security · Minor
                in Mandarin Chinese
              </span>
            </div>
          </FadeIn>

          {/* CoreStory · The Context Benchmark Panel */}
          <div className="lg:col-span-5">
            <FadeIn delay={150}>
              <aside
                aria-label="CoreStory Context Benchmark"
                className="relative overflow-hidden rounded-xl border border-racing-800 dark:border-tan-400/30 bg-racing-950 text-tan-50 p-7 sm:p-8 shadow-xl shadow-racing-950/15 bg-luxury-grain"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-tan-400/10 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-tan-300">
                      CoreStory · The Context Benchmark
                    </p>
                    <span className="h-px flex-1 bg-tan-400/30" aria-hidden="true" />
                  </div>

                  {/* Oversized Serif Benchmark Numerals */}
                  <div className="grid grid-cols-2 divide-x divide-tan-400/25 border-y border-tan-400/25 py-5 mb-5">
                    <div className="pr-4">
                      <p className="font-display text-4xl sm:text-[2.75rem] font-semibold tracking-tight text-tan-300 leading-none tabular-nums">
                        40–74%
                      </p>
                      <p className="mt-2 text-xs leading-snug text-tan-100/90">
                        Fixed or flagged with persistent MCP context
                      </p>
                    </div>
                    <div className="pl-5">
                      <p className="font-display text-4xl sm:text-[2.75rem] font-normal tracking-tight text-tan-100/45 leading-none tabular-nums">
                        4–36%
                      </p>
                      <p className="mt-2 text-xs leading-snug text-tan-100/60">
                        Without persistent codebase context
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-tan-100/80 leading-relaxed mb-6">
                    AI coding agents write code fast, but fail without the business rules buried in
                    enterprise codebases. Persistent code intelligence via MCP turns complex
                    repositories into shared architectural truth.
                  </p>

                  {/* Target Industries Strip */}
                  <div className="pt-4 border-t border-tan-400/20 mb-6">
                    <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-tan-300/80 mb-2">
                      Enterprise Verticals
                    </p>
                    <p className="text-xs text-tan-100/85 leading-relaxed">
                      {verticals.join(" · ")}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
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
      </div>
    </section>
  );
}
