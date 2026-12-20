"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HEADSHOT, PRESS_BIO } from "../lib/press";

export default function PressKit() {
  const [copied, setCopied] = useState(false);

  async function copyBio() {
    try {
      await navigator.clipboard.writeText(PRESS_BIO);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard access was refused; the bio stays selectable on the page.
    }
  }

  return (
    <section
      id="press-kit"
      aria-labelledby="press-kit-title"
      tabIndex={-1}
      className="scroll-mt-16 py-20 bg-white dark:bg-racing-900 border-t border-tan-200/85 dark:border-tan-400/20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
            Press &amp; podcasts
          </p>
        </div>
        <h2
          id="press-kit-title"
          className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white"
        >
          Press kit
        </h2>
        <p className="mt-4 max-w-2xl text-base sm:text-[17px] text-tan-900/85 dark:text-tan-100/85 leading-relaxed">
          Introducing me on a show or quoting me in an article? Use this bio and headshot, so the
          details are current.
        </p>

        <div className="mt-10 grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-start">
          <figure>
            <Image
              src={HEADSHOT.src}
              width={HEADSHOT.width}
              height={HEADSHOT.height}
              alt={HEADSHOT.alt}
              sizes="220px"
              className="w-44 md:w-full h-auto rounded-xl border border-tan-200/90 dark:border-tan-400/20"
            />
            <figcaption className="mt-3">
              <a
                href={HEADSHOT.src}
                download={HEADSHOT.fileName}
                data-rum-action="press_headshot_download"
                className="text-sm font-semibold text-racing-800 dark:text-tan-300 underline underline-offset-4 hover:text-racing-600 dark:hover:text-tan-200"
              >
                Download headshot (JPG, {HEADSHOT.width}×{HEADSHOT.height})
              </a>
            </figcaption>
          </figure>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-700 dark:text-tan-300 mb-3">
              Short bio
            </h3>
            <blockquote className="rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/60 dark:bg-racing-950/60 p-5 sm:p-6 text-base sm:text-[17px] leading-relaxed text-racing-900 dark:text-tan-50">
              <p>{PRESS_BIO}</p>
            </blockquote>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={copyBio}
                data-rum-action="press_bio_copy"
                className="px-5 py-2.5 rounded bg-racing-800 text-tan-50 font-semibold text-sm hover:bg-racing-700 dark:bg-tan-400 dark:text-racing-950 dark:hover:bg-tan-300 transition-colors cursor-pointer"
              >
                Copy bio
              </button>
              <p role="status" className="text-sm text-racing-700 dark:text-tan-300">
                {copied ? "Bio copied to the clipboard." : ""}
              </p>
            </div>
            <p className="mt-6 text-sm text-tan-800/85 dark:text-tan-200/80">
              For anything longer, see the{" "}
              <Link href="/resume" className="underline underline-offset-2 hover:text-racing-700 dark:hover:text-tan-100">
                resume
              </Link>
              , or email{" "}
              <a
                href="mailto:ryan@ryanjrichards.io"
                className="underline underline-offset-2 hover:text-racing-700 dark:hover:text-tan-100"
              >
                ryan@ryanjrichards.io
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
