"use client";

import { useSyncExternalStore } from "react";
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_STORAGE_KEY,
  openConsentPrompt,
  readStoredConsent,
} from "../lib/consent";

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_KEY) onChange();
  };
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Shows the visitor's analytics choice on /privacy and reopens the consent banner to change it. */
export default function ConsentSettingsButton() {
  const choice = useSyncExternalStore(subscribe, readStoredConsent, () => null);

  const status =
    choice === "granted"
      ? "You have allowed analytics."
      : choice === "denied"
      ? "You have declined analytics."
      : "You have not made a choice; the default for your region applies.";

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 my-6">
      <button
        type="button"
        onClick={openConsentPrompt}
        className="self-start px-5 py-2.5 bg-racing-800 text-tan-50 dark:bg-tan-400 dark:text-racing-950 font-semibold rounded hover:bg-racing-700 dark:hover:bg-tan-300 transition-colors text-sm cursor-pointer"
      >
        Change analytics choice
      </button>
      <p aria-live="polite" className="text-sm text-tan-900/80 dark:text-tan-100/80">
        {status}
      </p>
    </div>
  );
}
