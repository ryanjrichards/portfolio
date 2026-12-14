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
            <h2 className="text-3xl md:text-4xl font-bold text-racing-900 dark:text-white mb-6">
              Turning codebase complexity into developer context
            </h2>
            <p className="text-tan-900/85 dark:text-tan-100/85 leading-relaxed mb-4">
              I work with CTOs and VPs of Engineering at large enterprises in financial services,
              insurance, healthcare, telecom, retail, and logistics as an Enterprise Account
              Executive at CoreStory. CoreStory is a code intelligence platform that uses AI to
              analyze enterprise codebases and build a persistent understanding of how the code
              works, so the engineers and AI agents changing that code work from the same picture of
              the system.
            </p>
            <p className="text-tan-900/85 dark:text-tan-100/85 leading-relaxed mb-4">
              I came to sales from the technical side — starting in 2018 as an Applied Engineer at
              Lakeside Software writing SQL and PowerShell, then progressing through Technical
              Account Manager and Sales Engineer roles at Lakeside, Sales Engineer at Thentia,
              Applied AI Solutions Architect at Appen, and Senior Enterprise Sales Engineer at
              Datadog, where I was recognized as the 2025 SE Overachiever of the Year.
            </p>
            <p className="text-tan-900/85 dark:text-tan-100/85 leading-relaxed">
              Based in Greater Cleveland, Ohio. University of Pittsburgh — B.S. Information Science,
              Networks &amp; Security. Minor in Mandarin Chinese.
            </p>
          </FadeIn>

          {/* Highlights + GitHub */}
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
                  Current Focus · CoreStory
                </p>
                <p className="text-sm text-tan-900/85 dark:text-tan-100/85 leading-relaxed mb-4">
                  Helping enterprise engineering teams map complex legacy and modern codebases into a
                  persistent knowledge graph—giving both developers and AI coding agents accurate business
                  context via MCP.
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
                    href="https://www.linkedin.com/in/ryanjrichards/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-tan-700 dark:text-tan-200 hover:text-racing-900 dark:hover:text-white transition-colors"
                  >
                    LinkedIn Articles →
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
