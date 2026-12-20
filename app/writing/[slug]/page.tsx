import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import { BOOKING_URL } from "../../lib/booking";
import { engagementScenarios } from "../../lib/use-cases";
import {
  formatPostDate,
  getAllPosts,
  getPostBySlug,
  getPostWordCount,
  sectionIds,
} from "../../lib/writing";
import SectionLink from "../../components/SectionLink";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/writing/${post.slug}`,
      types: {
        "text/markdown": `/writing/${post.slug}/md`,
      },
    },
    openGraph: {
      title: `${post.title} | Ryan J. Richards`,
      description: post.description,
      siteName: "Ryan J. Richards",
      url: `/writing/${post.slug}`,
      locale: "en_US",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ["Ryan J. Richards"],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Ryan J. Richards`,
      description: post.description,
    },
  };
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const ids = sectionIds(post);
  const bookingUrl = BOOKING_URL;
  const otherPosts = getAllPosts().filter((p) => p.slug !== post.slug);
  const relatedScenarios = engagementScenarios.filter((scenario) => scenario.relatedPost.slug === post.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `https://ryanjrichards.io/writing/${post.slug}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        wordCount: getPostWordCount(post),
        url: `https://ryanjrichards.io/writing/${post.slug}`,
        mainEntityOfPage: `https://ryanjrichards.io/writing/${post.slug}`,
        keywords: post.tags.join(", "),
        author: { "@id": "https://ryanjrichards.io/#person" },
        publisher: { "@id": "https://ryanjrichards.io/#person" },
        isPartOf: { "@id": "https://ryanjrichards.io/#website" },
      },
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
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `https://ryanjrichards.io/writing/${post.slug}`,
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
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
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
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[26rem] w-[42rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(194,149,94,0.11),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(39,105,79,0.18),transparent_70%)] blur-3xl"
        />
        <article className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="flex items-center justify-between gap-4 mb-6">
            <nav aria-label="Breadcrumb">
              <Link
                href="/writing"
                className="inline-flex items-center gap-2 text-sm font-medium text-tan-800 dark:text-tan-200 hover:text-racing-900 dark:hover:text-white transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                <span>All Writing</span>
              </Link>
            </nav>

            <a
              href={`/writing/${post.slug}/md`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-tan-300 dark:border-tan-400/35 text-xs font-mono rounded text-racing-800 dark:text-tan-200 hover:border-tan-400 hover:text-racing-950 dark:hover:text-white transition-colors"
            >
              <span>Markdown</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <header className="mb-10 pb-8 border-b border-tan-200 dark:border-tan-400/20">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-tan-700 dark:text-tan-300 mb-4">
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
              <span>Ryan J. Richards</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.15] mb-4">
              {post.title}
            </h1>

            <p className="text-lg sm:text-xl text-tan-800/85 dark:text-tan-100/85 leading-relaxed mb-5">
              {post.subtitle}
            </p>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] rounded-sm bg-tan-50 dark:bg-racing-950 border border-tan-200/80 dark:border-tan-400/25 text-racing-800 dark:text-tan-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="space-y-9">
            {post.sections.map((section, sectionIndex) => (
              <section
                key={section.heading}
                id={ids[sectionIndex]}
                aria-labelledby={`${ids[sectionIndex]}-title`}
                className="space-y-4 scroll-mt-24"
              >
                <div className="group flex items-baseline gap-1">
                  <h2
                    id={`${ids[sectionIndex]}-title`}
                    className="font-display text-2xl font-semibold text-racing-900 dark:text-white tracking-tight"
                  >
                    {section.heading}
                  </h2>
                  <SectionLink id={ids[sectionIndex]} label={section.heading} />
                </div>
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base sm:text-[17.5px] text-tan-900/90 dark:text-tan-100/85 leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-3 my-5 pl-1">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-tan-400 mt-3 shrink-0"
                        />
                        <span className="text-base sm:text-[17.5px] text-tan-900/90 dark:text-tan-100/85 leading-[1.75]">
                          {bullet.label && (
                            <strong className="font-semibold text-racing-900 dark:text-white">
                              {bullet.label}:{" "}
                            </strong>
                          )}
                          {bullet.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.codeBlock && (
                  <figure className="my-5">
                    {section.codeBlock.label && (
                      <figcaption className="text-xs font-mono uppercase tracking-[0.12em] text-tan-700 dark:text-tan-300 mb-2">
                        {section.codeBlock.label}
                      </figcaption>
                    )}
                    <pre className="surface-card-dark overflow-x-auto rounded-xl border border-tan-200 dark:border-tan-400/25 bg-racing-950 text-tan-100 px-5 py-4 text-sm leading-relaxed font-mono">
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  </figure>
                )}
                {section.callout && (
                  <aside className="surface-card rounded-xl border border-tan-200/80 dark:border-tan-400/20 border-l-4 border-l-tan-400 bg-tan-50/80 dark:bg-racing-950/80 px-5 py-4 my-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tan-700 dark:text-tan-300 mb-1.5">
                      {section.callout.title}
                    </p>
                    <p className="text-base text-racing-900 dark:text-tan-100/90 leading-relaxed">
                      {section.callout.body}
                    </p>
                  </aside>
                )}
                {section.closingParagraphs?.map((paragraph, idx) => (
                  <p
                    key={`close-${idx}`}
                    className="text-base sm:text-[17.5px] text-tan-900/90 dark:text-tan-100/85 leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Author / Contact CTA */}
          <div
            data-spotlight
            className="surface-dark surface-card-dark relative overflow-clip bg-luxury-grain mt-14 rounded-2xl border border-racing-800 dark:border-tan-400/30 bg-racing-950 text-tan-50 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-tan-300 mb-1.5">
                RYAN J. RICHARDS · CORESTORY
              </p>
              <p className="text-[15px] text-tan-100/85 leading-relaxed max-w-md">
                Working through a legacy codebase or rolling out AI coding tools? Happy to compare
                notes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              {bookingUrl && (
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-rum-action="writing_booking_click"
                  className="px-5 py-2.5 rounded border border-tan-300/45 text-sm font-medium text-tan-50 hover:bg-tan-50 hover:text-racing-950 transition-colors"
                >
                  Schedule a 15-Min Call ↗
                </a>
              )}
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded bg-tan-400 text-racing-950 text-sm font-semibold hover:bg-tan-300 transition-colors"
              >
                Get In Touch
              </Link>
            </div>
          </div>
          <p className="mt-4 text-sm text-tan-800/85 dark:text-tan-200/80">
            Not ready to talk? Use the free{" "}
            <Link
              href="/mcp-evaluation-checklist"
              data-rum-action="writing_checklist_click"
              className="underline underline-offset-2 text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white"
            >
              MCP evaluation checklist for AI coding pilots
            </Link>
            .
          </p>

          {relatedScenarios.length > 0 && (
            <aside aria-label="Where this comes up" className="mt-12 pt-8 border-t border-tan-200 dark:border-tan-400/20">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-600 dark:text-tan-300 mb-4">
                Where this comes up
              </p>
              <ul className="space-y-2">
                {relatedScenarios.map((scenario) => (
                  <li key={scenario.id} className="text-[15px] text-tan-900/85 dark:text-tan-100/80">
                    {scenario.context}:{" "}
                    <Link
                      href={`/use-cases#${scenario.id}`}
                      data-rum-action="writing_related_use_case"
                      className="font-medium underline underline-offset-2 text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white"
                    >
                      {scenario.title.charAt(0).toLowerCase() + scenario.title.slice(1)}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* More Writing */}
          {otherPosts.length > 0 && (
            <aside aria-label="More Writing" className="mt-12 pt-8 border-t border-tan-200 dark:border-tan-400/20">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-600 dark:text-tan-300 mb-4">
                More Field Notes
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/writing/${other.slug}`}
                    data-spotlight
                    className="group surface-card surface-card-interactive overflow-clip rounded-xl border border-tan-200 dark:border-tan-400/20 bg-tan-50/50 dark:bg-racing-950/60 p-5 hover:border-tan-400"
                  >
                    <p className="text-xs font-medium text-tan-700 dark:text-tan-300 mb-1.5 tabular-nums">
                      {formatPostDate(other.publishedAt)} · {other.readingTime}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-racing-900 dark:text-white group-hover:text-racing-700 dark:group-hover:text-tan-300 transition-colors leading-snug">
                      {other.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </aside>
          )}
        </article>
      </main>
    </>
  );
}
