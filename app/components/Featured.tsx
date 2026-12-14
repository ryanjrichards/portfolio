import FadeIn from "./FadeIn";

const resources = [
  {
    index: "01",
    type: "Video · YouTube",
    title: "CoreStory Platform Overview & Demo",
    summary:
      "A walkthrough of how CoreStory maps enterprise codebases into a persistent knowledge graph for engineering teams and AI agents.",
    url: "https://www.youtube.com/watch?v=xaYDAcL4Q0E",
    cta: "Watch Demo",
  },
  {
    index: "02",
    type: "Guide · CoreStory",
    title: "CoreStory for Dummies: Plain Language Guide",
    summary:
      "A plain-language look at persistent code intelligence—and how it differs from vector search and RAG on complex enterprise systems.",
    url: "https://corestory.ai/post/corestory-for-dummies-plain-language-guide?utm_source=ryanjrichards.io&utm_medium=referral",
    cta: "Read Guide",
  },
  {
    index: "03",
    type: "Article · CoreStory",
    title: "The Context about Context",
    summary:
      "Why enterprise AI initiatives overspend on re-discovery every session, and how persistent system context changes the economics.",
    url: "https://corestory.ai/post/the-context-about-context-enterprise-ai-rediscovery?utm_source=ryanjrichards.io&utm_medium=referral",
    cta: "Read Article",
  },
];

export default function Featured() {
  return (
    <section
      id="insights"
      className="py-24 md:py-28 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                05 / INSIGHTS
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              Code Intelligence{" "}
              <em className="italic font-medium text-racing-700 dark:text-tan-300">
                &amp; Context
              </em>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((item, i) => (
            <FadeIn key={item.title} delay={i * 80}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                data-rum-action="featured_insight_click"
                className="group bg-tan-50/50 dark:bg-racing-950/60 border border-tan-200 dark:border-tan-400/20 rounded-xl p-7 flex flex-col h-full hover:-translate-y-0.5 hover:border-tan-400 dark:hover:border-tan-400/70 hover:shadow-md hover:shadow-racing-950/10 dark:hover:shadow-black/40 transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-tan-600 dark:text-tan-300">
                    {item.type}
                  </span>
                  <span className="font-display italic text-sm text-tan-500/80 dark:text-tan-300/70 tabular-nums">
                    {item.index}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-racing-900 dark:text-white leading-snug mb-3 group-hover:text-racing-700 dark:group-hover:text-tan-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-tan-900/80 dark:text-tan-100/80 leading-relaxed flex-1 mb-6">
                  {item.summary}
                </p>

                <div className="pt-4 border-t border-tan-200/80 dark:border-tan-400/15 flex items-center justify-between text-sm font-medium text-racing-700 dark:text-tan-300 group-hover:text-racing-900 dark:group-hover:text-tan-100 transition-colors">
                  <span>{item.cta}</span>
                  <span
                    className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
