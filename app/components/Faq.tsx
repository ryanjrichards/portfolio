import Link from "next/link";
import FadeIn from "./FadeIn";

type FaqItem = {
  question: string;
  answerText: string;
  hasArchitectureLink?: boolean;
};

const faqs: FaqItem[] = [
  {
    question: "What types of organizations and leaders do you work with?",
    answerText:
      "I partner with CTOs, VPs of Engineering, and platform architecture leaders at large enterprises across financial services, insurance, healthcare, telecom, retail, and logistics.",
  },
  {
    question: "How does persistent code intelligence differ from RAG or vector search?",
    answerText:
      "Vector search retrieves text chunks that look lexically similar to a prompt, which misses cross-module business rules and implicit invariants. CoreStory analyzes an enterprise codebase into a persistent knowledge graph of features, symbols, call paths, and rules exposed via Model Context Protocol (MCP), lifting agent coverage from 4–36% to 40–74%.",
  },
  {
    question: "How do enterprise teams typically start a CoreStory evaluation?",
    answerText:
      "We scope a focused Proof of Value (POV) around one high-friction repository—such as legacy monolith modernization, AI coding agent accuracy, or new-engineer onboarding—with clear technical and ROI success criteria defined upfront.",
  },
  {
    question: "Where are you based, and which regions do you cover?",
    answerText:
      "I am based in Greater Cleveland (Mentor), Ohio and work with enterprise engineering organizations across North America.",
  },
  {
    question: "How is ryanjrichards.io built and instrumented?",
    answerText:
      "The portfolio runs on Next.js 16 App Router, React 19, and Tailwind CSS v4 inside a self-hosted Node 22 Docker container behind Cloudflare, indexed by a CoreStory v3 knowledge graph and instrumented with Datadog Browser RUM, Logs, Source Maps, and Code Security.",
    hasArchitectureLink: true,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answerText,
    },
  })),
};

export default function Faq() {
  return (
    <section
      id="faq"
      tabIndex={-1}
      className="cv-auto py-24 md:py-28 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-4xl mx-auto px-6">
        <FadeIn>
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                07 / FAQ
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              Common{" "}
              <span className="text-racing-700 dark:text-tan-300">Questions</span>
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={80}>
          <div className="space-y-3" aria-label="Frequently asked questions">
            {faqs.map((item) => (
              <details
                key={item.question}
                name="faq"
                className="faq-item surface-card group rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/65 dark:bg-racing-950/65 hover:border-tan-400/70 open:border-tan-400/80 dark:open:border-tan-400/50 open:shadow-md"
              >
                <summary className="list-none cursor-pointer px-6 py-5 flex items-center justify-between gap-4 text-left font-display text-lg sm:text-xl font-semibold text-racing-900 dark:text-white select-none">
                  <span>{item.question}</span>
                  <svg
                    className="faq-chevron w-5 h-5 text-tan-600 dark:text-tan-300 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <div className="faq-answer px-6 pb-5 pt-2 text-[15px] sm:text-base text-tan-900/85 dark:text-tan-100/85 leading-relaxed border-t border-tan-200/60 dark:border-tan-400/15">
                  <p>{item.answerText}</p>
                  {item.hasArchitectureLink && (
                    <p className="mt-3">
                      <Link
                        href="/architecture"
                        className="inline-flex items-center gap-1 font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white underline decoration-tan-400/60 underline-offset-2 transition-colors"
                      >
                        <span>Explore the full system architecture</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
