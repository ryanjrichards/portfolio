"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_PROMPT_EVENT, storeConsent, type ConsentChoice } from "../lib/consent";

/**
 * Non-blocking analytics consent banner. DatadogRum opens it for visitors in the EU, EEA, UK or
 * Switzerland who have not chosen yet; the button on /privacy opens it for anyone.
 */
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(CONSENT_PROMPT_EVENT, show);
    return () => window.removeEventListener(CONSENT_PROMPT_EVENT, show);
  }, []);

  if (!open) return null;

  const choose = (choice: ConsentChoice) => {
    storeConsent(choice);
    setOpen(false);
  };

  return (
    <section
      aria-labelledby="consent-title"
      data-testid="consent-banner"
      className="surface-dark fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-2xl rounded-2xl border border-tan-400/30 bg-racing-950/95 p-5 sm:p-6 text-tan-100 shadow-2xl shadow-black/40 backdrop-blur-sm"
    >
      <h2 id="consent-title" className="font-display text-lg font-semibold text-white mb-2">
        Analytics on this site
      </h2>
      <p className="text-sm leading-relaxed text-tan-100/85 mb-4">
        With your permission, this site uses Datadog to measure page performance, errors and how
        visitors use it, including recordings of some visits with form fields masked. If you then
        send a message through the contact form, your name and email are linked to your visits.
        Nothing loads until you choose. Read the{" "}
        <Link href="/privacy" className="underline underline-offset-2 text-tan-300 hover:text-white">
          privacy notice
        </Link>
        .
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="px-5 py-2.5 bg-tan-400 text-racing-950 font-semibold rounded hover:bg-tan-300 transition-colors text-sm cursor-pointer"
        >
          Allow analytics
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="px-5 py-2.5 border border-tan-300/45 text-tan-100 font-medium rounded hover:border-tan-300 hover:bg-racing-800/60 transition-colors text-sm cursor-pointer"
        >
          Decline
        </button>
      </div>
    </section>
  );
}
