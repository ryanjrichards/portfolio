import Link from "next/link";
import FadeIn from "./FadeIn";
import { BASE_LOCATION } from "../lib/location";

type FaqItem = {
  question: string;
  answerText: string;
  /** A page on this site that answers the question in more depth. */
  link?: { href: string; label: string };
};

// The buyer questions (Copilot and Cursor, where the code goes, POV length) come
// from Ryan's own posts on this site and on LinkedIn; keep them to what those say.
export const faqs: FaqItem[] = [
  {
    question: "What types of organizations and leaders do you work with?",
    answerText:
      "I work with CTOs, VPs of Engineering, and platform architecture leaders at mid-enterprise and Fortune 2000 companies modernizing legacy systems or rolling out AI coding tools.",
  },
  {
    question: "How is CoreStory different from GitHub Copilot or Cursor?",
    answerText:
      "It works alongside them rather than replacing them. Copilot, Cursor, and Claude Code write the code; CoreStory maps your codebase into a graph of features, functions, and business rules, each linked to the code behind it, and serves that over MCP so the agent your team already uses sees the rules a ticket leaves out. On hard change requests in CoreStory's V3 benchmark, agents with it fixed or flagged 40–74% of them, against 4–36% without.",
    link: {
      href: "/writing/enterprise-ai-coding-agents-context-wall",
      label: "Why AI coding agents hit a context wall",
    },
  },
  {
    question: "Does our code leave our environment?",
    answerText:
      "CoreStory V3 runs locally, as a desktop app or CLI on your own repos, with the model you choose. Where code goes during analysis depends on that model: choose one that runs inside your environment and it stays there. In an evaluation, your security team reviews the setup in week one, before anything is connected.",
  },
  {
    question: "How long is a typical proof of value?",
    answerText:
      "About three weeks. We agree on what done looks like before connecting anything: one hard repository, 5–10 real tickets, a baseline metric such as hidden rules caught or review turnaround, security review starting in week one, and an executive readout on Day 21. Developers can also try the free Developer plan on their own repo first.",
    link: { href: "/mcp-evaluation-checklist", label: "Get the free MCP evaluation checklist" },
  },
  {
    question: "How does persistent code intelligence differ from RAG or vector search?",
    answerText:
      "Vector search retrieves snippets that look lexically similar to a prompt, which misses business rules and dependencies enforced elsewhere in the repository. CoreStory builds a persistent graph of features, symbols, call paths, and rules exposed over Model Context Protocol (MCP), so developers and coding agents check system-wide constraints before editing a file.",
  },
  {
    question: "Where are you based, and which regions do you cover?",
    answerText:
      `I am based in ${BASE_LOCATION.label} and work with enterprise engineering organizations across North America.`,
  },
  {
    question: "How is ryanjrichards.io built and instrumented?",
    answerText:
      "The site runs on Next.js 16 App Router, React 19, and Tailwind CSS v4 inside a self-hosted Node 24 Docker container behind Cloudflare, indexed by a CoreStory v3 knowledge graph and instrumented with Datadog Browser RUM, Logs, dd-trace APM, AppSec/SCA, Software Catalog, Deployment Events, and Code Security.",
    link: { href: "/architecture", label: "Explore the full system architecture" },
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
      className="py-24 md:py-28 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15"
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
                05 / FAQ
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
                  {item.link && (
                    <p className="mt-3">
                      <Link
                        href={item.link.href}
                        className="inline-flex items-center gap-1 font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white underline decoration-tan-400/60 underline-offset-2 transition-colors"
                      >
                        <span>{item.link.label}</span>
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
