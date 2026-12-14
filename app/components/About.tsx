import FadeIn from "./FadeIn";

const highlights = [
  { value: "8+", label: "Years in Enterprise Tech" },
  { value: "12", label: "Certifications Earned" },
  { value: "$8M+", label: "Closed/Won Enterprise Business" },
  { value: "2025", label: "Datadog SE Overachiever" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-espresso-900 border-t border-espresso-100 dark:border-espresso-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <FadeIn>
            <p className="text-sm font-semibold tracking-widest text-espresso-400 dark:text-espresso-400 uppercase mb-3">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-espresso-900 dark:text-white mb-6">
              Turning codebase complexity into developer context
            </h2>
            <p className="text-espresso-700 dark:text-espresso-200 leading-relaxed mb-4">
              I work with CTOs and VPs of Engineering at large enterprises in financial services,
              insurance, healthcare, telecom, retail, and logistics as an Enterprise Account
              Executive at CoreStory. CoreStory is a code intelligence platform that uses AI to
              analyze enterprise codebases and build a persistent understanding of how the code
              works, so the engineers and AI agents changing that code work from the same picture of
              the system.
            </p>
            <p className="text-espresso-700 dark:text-espresso-200 leading-relaxed mb-4">
              I came to sales from the technical side — starting in 2018 as an Applied Engineer at
              Lakeside Software writing SQL and PowerShell, then progressing through Technical
              Account Manager and Sales Engineer roles at Lakeside, Sales Engineer at Thentia,
              Applied AI Solutions Architect at Appen, and Senior Enterprise Sales Engineer at
              Datadog, where I was recognized as the 2025 SE Overachiever of the Year.
            </p>
            <p className="text-espresso-700 dark:text-espresso-200 leading-relaxed">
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
                    className="flex flex-col gap-1 p-6 border border-espresso-200/80 dark:border-espresso-700 rounded-lg bg-espresso-50 dark:bg-espresso-800/80"
                  >
                    <span className="text-3xl font-bold text-forest-700 dark:text-forest-300">{h.value}</span>
                    <span className="text-sm text-espresso-700 dark:text-espresso-200 font-medium">{h.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={250}>
              <p className="text-xs font-semibold tracking-widest text-espresso-400 dark:text-espresso-400 uppercase mb-3">
                GitHub Activity
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://ghchart.rshah.org/1b4a36/ryanjrichards"
                alt="Ryan J. Richards GitHub contribution graph"
                className="w-full rounded bg-white p-2 border border-espresso-100 dark:border-espresso-700 dark:bg-espresso-50/95"
              />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
