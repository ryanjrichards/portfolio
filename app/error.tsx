"use client";

import Link from "next/link";
import { useEffect } from "react";
import { reportCaughtError } from "./components/DatadogRum";

/**
 * Shown in place of a page that threw while rendering. The root layout (theme, consent banner,
 * Datadog) stays in place; the visitor can retry the page or go home.
 */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    reportCaughtError(error, "page");
  }, [error]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="surface-dark relative min-h-dvh overflow-hidden bg-gradient-to-br from-racing-950 via-racing-900 to-racing-800 text-tan-50 flex items-center justify-center px-6 py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(194,149,94,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(39,105,79,0.25),transparent_60%)]"
      />

      <div className="relative max-w-xl w-full text-center border border-tan-400/25 bg-racing-950/60 backdrop-blur-sm rounded-lg px-8 py-14 shadow-2xl shadow-black/30">
        <p className="text-xs font-semibold tracking-[0.22em] text-tan-300 uppercase mb-5">
          Error
        </p>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
          Something went <span className="italic text-tan-300">wrong.</span>
        </h1>

        <p className="text-sm sm:text-base text-tan-100/80 leading-relaxed mb-9 max-w-md mx-auto">
          This page hit an unexpected error. Trying again usually fixes it. If it keeps happening,
          the rest of the site should still work.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => retry()}
            data-rum-action="error_retry"
            className="w-full sm:w-auto px-6 py-3 bg-tan-400 text-racing-950 font-semibold rounded hover:bg-tan-300 hover:-translate-y-0.5 transition-[transform,background-color,border-color,box-shadow] shadow-lg shadow-black/20 text-sm cursor-pointer"
          >
            Try again
          </button>
          <Link
            href="/"
            data-rum-action="error_home"
            className="w-full sm:w-auto px-6 py-3 border border-tan-300/45 text-tan-100 font-medium rounded hover:border-tan-300 hover:bg-racing-800/60 hover:-translate-y-0.5 transition-[transform,background-color,border-color,box-shadow] text-sm"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
