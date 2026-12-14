import FadeIn from "./FadeIn";

const highlights = [
  { value: "8+", label: "Years in Enterprise Tech" },
  { value: "9", label: "Cloud, AI & Tech Certs" },
  { value: "$8M+", label: "Closed/Won Enterprise Business" },
  { value: "2025", label: "Datadog SE Overachiever" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <FadeIn>
            <p className="text-sm font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-3">
              About Me
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-racing-900 dark:text-white mb-6">
              Built on the technical side. Proven in enterprise sales.
            </h2>
            <p className="text-tan-900/85 dark:text-tan-100/85 leading-relaxed mb-4">
              I partner with engineering and executive leaders across financial services, insurance,
              healthcare, telecom, retail, and logistics as an Enterprise Account Executive at
              CoreStory.
            </p>
            <p className="text-tan-900/85 dark:text-tan-100/85 leading-relaxed mb-4">
              I came to enterprise sales from hands-on engineering — starting in 2018 writing SQL
              and PowerShell as an Applied Engineer at Lakeside Software, progressing through
              Technical Account Manager and Sales Engineer roles at Lakeside and Thentia, leading
              AI data pipeline architecture as Appen&apos;s #1 Solutions Architect, and serving as a
              Senior Enterprise Sales Engineer at Datadog, where I was named 2025 SE Overachiever
              of the Year.
            </p>
            <p className="text-tan-900/85 dark:text-tan-100/85 leading-relaxed">
              Based in Greater Cleveland, Ohio. University of Pittsburgh — B.S. Information Science,
              Networks &amp; Security. Minor in Mandarin Chinese.
            </p>
          </FadeIn>

          {/* Highlights + CoreStory */}
          <div>
            <FadeIn delay={150}>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {highlights.map((h) => (
                  <div
                    key={h.label}
                    className="flex flex-col gap-1 p-6 border border-tan-200 dark:border-tan-400/25 rounded-lg bg-tan-50 dark:bg-racing-800/80"
                  >
                    <span className="text-3xl font-bold text-racing-700 dark:text-tan-300">{h.value}</span>
                    <span className="text-sm text-tan-800 dark:text-tan-100/90 font-medium">{h.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={250}>
              <div className="p-6 rounded-lg border border-tan-200 dark:border-tan-400/25 bg-tan-50/80 dark:bg-racing-800/80">
                <p className="text-xs font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-2">
                  Why CoreStory · The Context Benchmark
                </p>
                <p className="text-sm text-tan-900/85 dark:text-tan-100/85 leading-relaxed mb-4">
                  AI coding agents write code fast, but fail without the business rules buried in
                  enterprise codebases. In CoreStory&apos;s benchmark on hard change requests, agents
                  with persistent codebase context via MCP fixed or flagged 40–74% of tasks
                  compared to 4–36% without it.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                  <a
                    href="https://corestory.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-tan-100 transition-colors"
                  >
                    Explore CoreStory →
                  </a>
                  <a
                    href="#insights"
                    className="text-tan-700 dark:text-tan-200 hover:text-racing-900 dark:hover:text-white transition-colors"
                  >
                    Read Featured Insights ↓
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
