"use client";

import { useState } from "react";
import Image from "next/image";

const DEMO_VIDEO_ID = "xaYDAcL4Q0E";

/** Interactive inline YouTube demo player card with geometric fallback backdrop. */
export default function FeaturedVideoCard() {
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
  );
}
