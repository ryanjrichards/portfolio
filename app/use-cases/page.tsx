import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "../components/FadeIn";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SectionLink from "../components/SectionLink";
import { engagementScenarios, evidenceSource } from "../lib/use-cases";

const TITLE = "Enterprise Use Cases";
const DESCRIPTION =
  "Where engineering teams bring in Ryan J. Richards and CoreStory: legacy modernization, AI coding agents at scale, M&A codebase handovers, and turning unwritten business rules into tests.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/use-cases" },
  openGraph: {
    title: `${TITLE} | Ryan J. Richards`,
    description: DESCRIPTION,
    siteName: "Ryan J. Richards",
    url: "/use-cases",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Ryan J. Richards`,
    description: DESCRIPTION,
  },
};

const useCasesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://ryanjrichards.io/use-cases#webpage",
      url: "https://ryanjrichards.io/use-cases",
      name: `${TITLE} | Ryan J. Richards`,
      description: DESCRIPTION,
      isPartOf: { "@id": "https://ryanjrichards.io/#website" },
      about: { "@id": "https://ryanjrichards.io/#person" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ryanjrichards.io" },
        { "@type": "ListItem", position: 2, name: TITLE, item: "https://ryanjrichards.io/use-cases" },
      ],
    },
  ],
};

export default function UseCasesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(useCasesJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative overflow-clip pt-28 pb-20 bg-white dark:bg-racing-900 min-h-dvh"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[30rem] w-[30rem] rounded-full bg-tan-300/15 dark:bg-tan-400/10 blur-3xl"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                  WHERE ENGINEERING TEAMS CALL ME IN
                </p>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.1]">
                When codebases outgrow{" "}
                <span className="text-racing-700 dark:text-tan-300">tribal knowledge.</span>
              </h1>
            </div>
            <Link
              href="/contact"
              data-rum-action="use_cases_contact"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white transition-colors shrink-0"
            >
              <span>Facing one of these? Let&apos;s talk</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
              >
                →
              </span>
            </Link>
          </div>

          <div className="divide-y divide-tan-200/85 dark:divide-tan-400/20 border-y border-tan-200/85 dark:border-tan-400/20">
            {engagementScenarios.map((scenario, idx) => (
              <FadeIn key={scenario.title} stagger={idx as 0 | 1 | 2}>
                <article
                  id={scenario.id}
                  aria-labelledby={`${scenario.id}-title`}
                  className="scroll-mt-24 grid lg:grid-cols-12 gap-5 lg:gap-8 items-start py-7 sm:py-8 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-xl transition-colors duration-200 hover:bg-tan-50/75 dark:hover:bg-racing-950/55"
                >
                  <div className="lg:col-span-4">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-tan-600 dark:text-tan-300 mb-2">
                      {scenario.context}
                    </p>
                    <div className="group flex items-baseline gap-1">
                      <h2
                        id={`${scenario.id}-title`}
                        className="font-display text-xl sm:text-[1.4rem] font-semibold text-racing-900 dark:text-white leading-[1.22] tracking-tight"
                      >
                        {scenario.title}
                      </h2>
                      <SectionLink id={scenario.id} label={scenario.title} />
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <dl className="space-y-3 text-[15px] leading-[1.7]">
                      <div>
                        <dt className="text-xs font-semibold tracking-[0.14em] uppercase text-tan-700 dark:text-tan-300">
                          Problem
                        </dt>
                        <dd className="text-tan-900/85 dark:text-tan-100/80">{scenario.problem}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold tracking-[0.14em] uppercase text-tan-700 dark:text-tan-300">
                          Approach
                        </dt>
                        <dd className="text-tan-900/85 dark:text-tan-100/80">{scenario.approach}</dd>
                      </div>
                    </dl>
                    <p className="mt-3 text-sm text-tan-900/85 dark:text-tan-100/80">
                      Read more:{" "}
                      <Link
                        href={`/writing/${scenario.relatedPost.slug}`}
                        data-rum-action="scenario_related_post"
                        className="font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white underline decoration-tan-400/50 underline-offset-2 transition-colors"
                      >
                        {scenario.relatedPost.anchor}
                      </Link>
                      {" "}or{" "}
                      <a
                        href={scenario.articleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-rum-action="scenario_corestory_article"
                        className="font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white underline decoration-tan-400/50 underline-offset-2 transition-colors"
                      >
                        {scenario.articleLabel} ({scenario.articleSource ?? "CoreStory"})
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    </p>
                  </div>

                  <div className="lg:col-span-3 lg:pt-0.5">
                    <div className="rounded-lg bg-tan-50/90 dark:bg-racing-950/80 border border-tan-200/80 dark:border-tan-400/20 border-l-[3px] border-l-racing-700 dark:border-l-tan-400 px-4 py-3.5">
                      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-tan-700 dark:text-tan-300 mb-1">
                        Outcome
                      </p>
                      <p className="font-display text-base font-semibold text-racing-900 dark:text-tan-200 leading-snug mb-1">
                        {scenario.outcome.headline}
                      </p>
                      <p className="text-[13px] text-tan-800/85 dark:text-tan-100/75 leading-relaxed">
                        {scenario.outcome.detail}
                      </p>
                      <ul className="mt-3 space-y-3 border-t border-tan-200/80 dark:border-tan-400/20 pt-3">
                        {scenario.outcome.evidence.map((item) => (
                          <li key={item.caption}>
                            <p className="font-display text-xl font-semibold text-racing-900 dark:text-white tabular-nums">
                              {item.before && (
                                <>
                                  <span className="text-tan-700 dark:text-tan-300">{item.before}</span>
                                  <span aria-hidden="true"> → </span>
                                  <span className="sr-only"> before, now </span>
                                </>
                              )}
                              {item.figure}
                            </p>
                            <p className="text-[13px] text-tan-800/85 dark:text-tan-100/75 leading-relaxed">{item.caption}</p>
                            <p className="mt-0.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-tan-700 dark:text-tan-300">
                              <a
                                href={item.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-rum-action="scenario_evidence_source"
                                className="underline decoration-tan-400/50 underline-offset-2 hover:text-racing-900 dark:hover:text-white"
                              >
                                {item.kind}, {evidenceSource(item.kind)}<span className="sr-only"> (opens in a new tab)</span>
                              </a>
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
