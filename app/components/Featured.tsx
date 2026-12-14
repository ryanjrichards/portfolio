import FadeIn from "./FadeIn";

const resources = [
  {
    type: "Video · YouTube",
    title: "CoreStory Platform Overview & Demo",
    summary:
      "A walkthrough of how CoreStory maps enterprise codebases into a persistent knowledge graph for engineering teams and AI agents.",
    url: "https://www.youtube.com/watch?v=xaYDAcL4Q0E",
    cta: "Watch Demo →",
  },
  {
    type: "Guide · CoreStory",
    title: "CoreStory for Dummies: Plain Language Guide",
    summary:
      "A plain-language look at persistent code intelligence—and how it differs from vector search and RAG on complex enterprise systems.",
    url: "https://corestory.ai/post/corestory-for-dummies-plain-language-guide",
    cta: "Read Guide →",
  },
  {
    type: "Article · CoreStory",
    title: "The Context about Context",
    summary:
      "Why enterprise AI initiatives overspend on re-discovery every session, and how persistent system context changes the economics.",
    url: "https://corestory.ai/post/the-context-about-context-enterprise-ai-rediscovery",
    cta: "Read Article →",
  },
];

export default function Featured() {
  return (
    <section
      id="insights"
      className="py-24 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-3">
              Featured Insights
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-racing-900 dark:text-white">
              Code Intelligence &amp; Context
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
                className="group bg-tan-50/80 dark:bg-racing-800/70 border border-tan-200 dark:border-tan-400/25 rounded-xl p-6 flex flex-col h-full hover:shadow-md hover:shadow-racing-950/10 dark:hover:shadow-black/40 transition-shadow"
              >
                <span className="text-xs font-semibold tracking-wider uppercase text-tan-600 dark:text-tan-300 mb-3">
                  {item.type}
                </span>
                <h3 className="text-base font-bold text-racing-900 dark:text-white mb-2 group-hover:text-racing-700 dark:group-hover:text-tan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-tan-900/80 dark:text-tan-100/80 leading-relaxed flex-1 mb-5">
                  {item.summary}
                </p>
                <span className="text-sm font-medium text-racing-700 dark:text-tan-300 group-hover:text-racing-900 dark:group-hover:text-tan-100 transition-colors">
                  {item.cta}
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
