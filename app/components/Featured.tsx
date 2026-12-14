"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";
import { formatPostDate, getAllPosts } from "../lib/writing";

const DEMO_VIDEO_ID = "xaYDAcL4Q0E";

const readingResources = [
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
  const [playing, setPlaying] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  const handlePlay = () => {
    setPlaying(true);
    window.dispatchEvent(
      new CustomEvent("dd:rum-action", {
        detail: {
          name: "featured_demo_play",
          context: { videoId: DEMO_VIDEO_ID },
        },
      })
    );
  };

  return (
    <section
      id="insights"
      tabIndex={-1}
      className="section-parallax-scope surface-dark relative overflow-clip py-24 md:py-28 bg-gradient-to-br from-racing-950 via-racing-900 to-racing-950 text-tan-50 border-t border-tan-400/25"
    >
      {/* Subtle ambient glow + architectural grid + luxury grain */}
      <div
        aria-hidden="true"
        className="section-parallax-layer pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(194,149,94,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(39,105,79,0.22),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="section-parallax-layer pointer-events-none absolute inset-0 bg-architectural-grid-dark"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-luxury-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-300">
                05 / INSIGHTS
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Code Intelligence{" "}
              <span className="text-tan-300">&amp; Context</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Featured Interactive Video Demo Card */}
          <FadeIn stagger={0} className="lg:col-span-7 flex">
            <article
              data-spotlight
              className="surface-card-dark surface-card-interactive bg-racing-900/75 border border-tan-400/30 rounded-2xl overflow-clip flex flex-col w-full h-full hover:border-tan-300/75"
            >
              <div className="aspect-video relative bg-racing-950 overflow-hidden group">
                {playing ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?autoplay=1&rel=0`}
                    title="CoreStory Platform Overview & Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                ) : (
                  <>
                    {/* Sleek geometric code-graph SVG backdrop */}
                    <svg
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full text-tan-400/20"
                      viewBox="0 0 640 360"
                      fill="none"
                    >
                      <defs>
                        <pattern id="demo-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                          <path d="M 32 0 L 0 0 0 32" stroke="currentColor" strokeWidth="0.75" opacity="0.4" />
                        </pattern>
                      </defs>
                      <rect width="640" height="360" fill="url(#demo-grid)" />
                      <circle cx="170" cy="140" r="34" stroke="currentColor" strokeWidth="1.25" />
                      <circle cx="320" cy="95" r="24" stroke="currentColor" strokeWidth="1.25" />
                      <circle cx="470" cy="175" r="40" stroke="currentColor" strokeWidth="1.25" />
                      <circle cx="250" cy="245" r="28" stroke="currentColor" strokeWidth="1.25" />
                      <path
                        d="M202 128L297 102M342 108L434 157M191 167L232 224M276 238L433 189"
                        stroke="currentColor"
                        strokeWidth="1.25"
                      />
                    </svg>

                    {!thumbError && (
                      <Image
                        src={`https://i.ytimg.com/vi/${DEMO_VIDEO_ID}/hqdefault.jpg`}
                        alt="CoreStory Platform Overview & Demo thumbnail"
                        fill
                        unoptimized
                        className="object-cover opacity-80 group-hover:scale-[1.03] transition-transform duration-500 motion-reduce:transform-none"
                        onError={() => setThumbError(true)}
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-racing-950/90 via-racing-950/30 to-racing-950/40"
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                      <button
                        type="button"
                        onClick={handlePlay}
                        aria-label="Play CoreStory Platform Overview & Demo video"
                        className="w-16 h-16 rounded-full bg-tan-400 text-racing-950 flex items-center justify-center ring-8 ring-tan-400/20 group-hover:ring-tan-400/35 shadow-xl shadow-black/40 hover:bg-tan-300 hover:scale-105 transition-[transform,background-color,box-shadow] cursor-pointer motion-reduce:transform-none"
                      >
                        <svg className="w-6 h-6 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M8 5.14v14l11-7-11-7z" />
                        </svg>
                      </button>
                      <span className="px-3 py-1 rounded-full bg-racing-950/85 border border-tan-400/35 text-xs font-semibold tracking-[0.16em] uppercase text-tan-200">
                        Play Demo
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-semibold tracking-[0.16em] uppercase text-tan-300">
                    Video · YouTube
                  </span>
                  <span className="font-display italic text-sm text-tan-300/75 tabular-nums">
                    01
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-white leading-snug mb-3">
                  CoreStory Platform Overview &amp; Demo
                </h3>

                <p className="text-[15px] text-tan-100/80 leading-relaxed flex-1 mb-6">
                  A walkthrough of how CoreStory maps enterprise codebases into a persistent
                  knowledge graph for engineering teams and AI agents.
                </p>

                <div className="pt-4 border-t border-tan-400/20 flex flex-wrap items-center justify-between gap-4 text-[15px] font-medium">
                  {!playing ? (
                    <button
                      type="button"
                      onClick={handlePlay}
                      className="text-tan-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Watch Demo Inline
                    </button>
                  ) : (
                    <span className="text-xs uppercase tracking-[0.14em] text-tan-300/80">
                      Playing Inline
                    </span>
                  )}
                  <a
                    href={`https://www.youtube.com/watch?v=${DEMO_VIDEO_ID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-rum-action="featured_insight_click"
                    className="group inline-flex items-center gap-1.5 text-tan-100/80 hover:text-tan-300 transition-colors"
                  >
                    <span>Open on YouTube</span>
                    <span
                      className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </FadeIn>

          {/* Right: Stacked Editorial Reading Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {readingResources.map((item, i) => (
              <FadeIn key={item.title} stagger={(i + 1) as 1 | 2} className="flex-1 flex">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-rum-action="featured_insight_click"
                  data-spotlight
                  className="group surface-card-dark surface-card-interactive overflow-clip flex-1 bg-racing-900/65 backdrop-blur-xs border border-tan-400/25 rounded-2xl p-6 sm:p-7 flex flex-col hover:border-tan-300/75"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-md bg-racing-950/80 border border-tan-400/25 flex items-center justify-center text-tan-300">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.75}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </span>
                      <span className="text-xs font-semibold tracking-[0.16em] uppercase text-tan-300">
                        {item.type}
                      </span>
                    </div>
                    <span className="font-display italic text-sm text-tan-300/75 tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white leading-snug mb-3 group-hover:text-tan-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[15px] text-tan-100/80 leading-relaxed flex-1 mb-6">
                    {item.summary}
                  </p>

                  <div className="pt-4 border-t border-tan-400/20 flex items-center justify-between text-[15px] font-medium text-tan-300 group-hover:text-white transition-colors">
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

        {/* Original Writing Preview */}
        <FadeIn delay={200}>
          <div className="mt-14 pt-10 border-t border-tan-400/20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-tan-300 mb-2">
                  ORIGINAL WRITING &amp; FIELD NOTES
                </p>
                <h3 className="font-display text-2xl font-semibold text-white">
                  Perspectives on MCP, Enterprise GTM &amp;{" "}
                  <span className="text-tan-300">Production Engineering</span>
                </h3>
              </div>
              <Link
                href="/writing"
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-tan-300 hover:text-white transition-colors shrink-0"
              >
                <span>Browse all writing &amp; RSS</span>
                <span
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {getAllPosts().map((post, idx) => (
                <FadeIn
                  key={post.slug}
                  stagger={idx as 0 | 1 | 2}
                  className="flex"
                >
                  <Link
                    href={`/writing/${post.slug}`}
                    data-spotlight
                    className="group surface-card-dark surface-card-interactive overflow-clip rounded-xl border border-tan-400/25 bg-racing-900/60 p-5 flex flex-col w-full hover:border-tan-300/75"
                  >
                    <p className="text-xs font-medium text-tan-300/85 mb-2 tabular-nums">
                      {formatPostDate(post.publishedAt)} · {post.readingTime}
                    </p>
                    <h4 className="font-display text-lg font-semibold text-white leading-snug mb-2 group-hover:text-tan-300 transition-colors">
                      {post.title}
                    </h4>
                    <p className="text-sm text-tan-100/75 leading-relaxed flex-1 mb-4">
                      {post.subtitle}
                    </p>
                    <span className="text-sm font-medium text-tan-300 group-hover:text-white transition-colors">
                      Read article →
                    </span>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
