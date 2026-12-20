import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "../components/FadeIn";
import Navbar from "../components/Navbar";
import { externalWriting, formatPostDate, getAllPosts } from "../lib/writing";

/** JSON-LD node id for an article published on another site. */
const externalArticleId = (url: string) => `${url}#article`;

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Essays and field notes by Ryan J. Richards on enterprise code intelligence, Model Context Protocol (MCP), enterprise technical discovery, and production web engineering.",
  alternates: {
    canonical: "/writing",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    title: "Writing | Ryan J. Richards",
    description:
      "Essays and field notes on enterprise code intelligence, MCP, technical discovery, and production web instrumentation.",
    siteName: "Ryan J. Richards",
    url: "/writing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing | Ryan J. Richards",
    description:
      "Essays and field notes on enterprise code intelligence, MCP, technical discovery, and production web instrumentation.",
  },
};

export default function WritingIndexPage() {
  const posts = getAllPosts();

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://ryanjrichards.io/writing#webpage",
        url: "https://ryanjrichards.io/writing",
        name: "Writing | Ryan J. Richards",
        description:
          "Original essays on enterprise code intelligence, MCP, technical discovery, and production web engineering.",
        isPartOf: { "@id": "https://ryanjrichards.io/#website" },
        about: { "@id": "https://ryanjrichards.io/#person" },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `https://ryanjrichards.io/writing/${post.slug}`,
            name: post.title,
          })),
        },
      },
      // Articles bylined on other sites, tied to the same Person entity as the rest of the site.
      ...externalWriting.map((item) => ({
        "@type": "Article",
        "@id": externalArticleId(item.url),
        headline: item.title,
        url: item.url,
        datePublished: item.publishedAt,
        author: [
          { "@id": "https://ryanjrichards.io/#person" },
          ...item.coAuthors.map((coAuthor) => ({ "@type": "Person", name: coAuthor.name, sameAs: coAuthor.url })),
        ],
        publisher: { "@type": "Organization", name: item.publisher },
      })),
      // Papers that cite those articles; `citation` is schema.org's "this work cites that one".
      // It points at the Article above by @id rather than repeating it, which would read as a
      // second, thinner Article with the same headline.
      ...externalWriting.flatMap((item) =>
        (item.citedBy ?? []).map((paper) => ({
          "@type": "ScholarlyArticle",
          "@id": `${paper.url}#article`,
          headline: paper.title,
          url: paper.url,
          datePublished: paper.publishedAt,
          citation: { "@id": externalArticleId(item.url) },
        }))
      ),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://ryanjrichards.io",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Writing",
            item: "https://ryanjrichards.io/writing",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="section-parallax-scope relative overflow-clip pt-24 pb-20 bg-white dark:bg-racing-950 min-h-dvh"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-tan-300/15 dark:bg-tan-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="section-parallax-layer pointer-events-none absolute inset-0 bg-architectural-grid opacity-45 dark:opacity-20 [mask-image:radial-gradient(85%_75%_at_50%_30%,#000_25%,transparent_100%)]"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                  WRITING &amp; FIELD NOTES
                </p>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.1] mb-4">
                Notes on Code Intelligence{" "}
                <span className="text-racing-700 dark:text-tan-300">
                  &amp; Enterprise GTM.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-tan-900/80 dark:text-tan-100/80 max-w-2xl leading-relaxed">
                Practical perspectives on enterprise AI coding agents, Model Context Protocol (MCP),
                technical discovery, and shipping production systems.
              </p>
            </div>
            <a
              href="/feed.xml"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-tan-300 dark:border-tan-400/35 text-xs font-semibold uppercase tracking-[0.12em] rounded text-racing-800 dark:text-tan-200 hover:border-tan-400 hover:text-racing-950 dark:hover:text-white transition-colors shrink-0 self-start sm:self-end"
            >
              <span>RSS Feed</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="space-y-6">
            {posts.map((post, idx) => (
              <FadeIn key={post.slug} stagger={(idx % 3) as 0 | 1 | 2}>
                <article
                  data-spotlight
                  className="surface-card surface-card-interactive relative overflow-clip rounded-2xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/60 dark:bg-racing-900/70 p-6 sm:p-8 hover:border-tan-400/80"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-racing-700/70 via-tan-400/80 to-tan-300/60"
                  />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-tan-700 dark:text-tan-300 mb-3">
                  <time dateTime={post.publishedAt} className="font-medium tabular-nums">
                    {formatPostDate(post.publishedAt)}
                  </time>
                  <span aria-hidden="true" className="text-tan-300 dark:text-tan-500/70">
                    ·
                  </span>
                  <span>{post.readingTime}</span>
                  <span aria-hidden="true" className="text-tan-300 dark:text-tan-500/70">
                    ·
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.08em] rounded-sm bg-white/80 dark:bg-racing-950/70 border border-tan-200/80 dark:border-tan-400/25 text-racing-800 dark:text-tan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-racing-900 dark:text-white leading-snug mb-2">
                  <Link
                    href={`/writing/${post.slug}`}
                    className="hover:text-racing-700 dark:hover:text-tan-300 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="text-[15px] sm:text-base text-tan-900/80 dark:text-tan-100/80 leading-relaxed mb-5">
                  {post.description}
                </p>

                <div className="pt-4 border-t border-tan-200/80 dark:border-tan-400/15 flex flex-wrap items-center justify-between gap-4 text-[15px] font-medium">
                  <Link
                    href={`/writing/${post.slug}`}
                    className="group inline-flex items-center gap-1.5 text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white transition-colors"
                  >
                    <span>Read Article</span>
                    <span
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                  <a
                    href={`/writing/${post.slug}/md`}
                    className="text-sm font-mono text-tan-700/85 dark:text-tan-300/80 hover:text-racing-900 dark:hover:text-white transition-colors"
                  >
                    Markdown ↗
                  </a>
                </div>
                </article>
              </FadeIn>
            ))}
          </div>

          <section aria-labelledby="published-elsewhere" className="mt-16">
            <h2
              id="published-elsewhere"
              className="font-display text-2xl font-semibold text-racing-900 dark:text-white mb-2"
            >
              Published Elsewhere
            </h2>
            <p className="text-[15px] text-tan-900/80 dark:text-tan-100/80 mb-4">
              Earlier articles I co-wrote at Appen.
            </p>
            <ul className="divide-y divide-tan-200/80 dark:divide-tan-400/15 border-y border-tan-200/80 dark:border-tan-400/15">
              {externalWriting.map((item) => (
                <li key={item.url} className="py-4">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-racing-900 dark:text-white hover:text-racing-700 dark:hover:text-tan-300 transition-colors"
                  >
                    {item.title} <span aria-hidden="true">↗</span>
                  </a>
                  <p className="mt-1 text-sm text-tan-700 dark:text-tan-300">
                    {item.publisher} ·{" "}
                    <time dateTime={item.publishedAt} className="tabular-nums">
                      {formatPostDate(item.publishedAt)}
                    </time>
                    {item.coAuthors.length > 0 && (
                      <>
                        {" "}· with{" "}
                        {item.coAuthors.map((coAuthor, i) => (
                          <span key={coAuthor.url}>
                            {i > 0 && ", "}
                            <a
                              href={coAuthor.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-rum-action="writing_coauthor_linkedin"
                              className="underline decoration-tan-400/70 underline-offset-2 hover:text-racing-900 dark:hover:text-white transition-colors"
                            >
                              {coAuthor.name}
                              <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
                            </a>
                          </span>
                        ))}
                      </>
                    )}
                  </p>
                  {item.citedBy?.map((paper) => (
                    <p key={paper.url} className="mt-1 text-sm text-tan-900/80 dark:text-tan-100/80">
                      Cited in{" "}
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-tan-400/70 underline-offset-2 hover:text-racing-900 dark:hover:text-white transition-colors"
                      >
                        <cite>{paper.title}</cite>
                      </a>{" "}
                      ({paper.authors}, {paper.venue} {paper.publishedAt.slice(0, 4)})
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
