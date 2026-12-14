import FadeIn from "./FadeIn";

const skillGroups = [
  {
    numeral: "I.",
    category: "Code Intelligence & AI",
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
      className="py-24 md:py-28 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                03 / EXPERTISE
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              What I bring{" "}
              <em className="italic font-medium text-racing-700 dark:text-tan-300">
                to the table.
              </em>
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-tan-200 dark:divide-tan-400/20 border-y border-tan-200 dark:border-tan-400/20">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col"
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-display italic text-2xl text-tan-500 dark:text-tan-300">
                    {group.numeral}
                  </span>
                  <h3 className="text-xs font-semibold text-racing-900 dark:text-tan-100 uppercase tracking-[0.18em]">
                    {group.category}
                  </h3>
                </div>
                <span className="h-px w-10 bg-tan-300 dark:bg-tan-400/40 mb-6" aria-hidden="true" />

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[13px] px-3 py-1.5 border border-tan-200/90 dark:border-tan-400/25 text-racing-900 dark:text-tan-100 rounded-sm font-medium bg-tan-50/40 dark:bg-racing-950/35 hover:border-tan-400 dark:hover:border-tan-300/60 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
