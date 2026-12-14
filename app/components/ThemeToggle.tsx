"use client";

import { useEffect } from "react";

const STORAGE_KEY = "color-scheme";
const LEGACY_STORAGE_KEY = "theme";

function readStoredScheme(): "light" | "dark" | null {
  try {
    const value =
      localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyColorSchemeMeta(content: string): void {
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="color-scheme"]');
  if (metas.length === 0) {
    const meta = document.createElement("meta");
    meta.name = "color-scheme";
    meta.content = content;
    document.head.appendChild(meta);
    return;
  }
  metas.forEach((meta, index) => {
    if (index === 0) {
      meta.content = content;
    } else {
      meta.remove();
    }
  });
}

/** Accessible Light/Dark theme switcher synced via <meta name="color-scheme"> and localStorage. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  useEffect(() => {
    try {
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (
        (legacy === "light" || legacy === "dark") &&
        localStorage.getItem(STORAGE_KEY) === null
      ) {
        localStorage.setItem(STORAGE_KEY, legacy);
      }
    } catch {
      // Ignore storage access restrictions
    }

    const syncMetaFromStorage = () => {
      applyColorSchemeMeta(readStoredScheme() ?? "light dark");
    };

    syncMetaFromStorage();

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === LEGACY_STORAGE_KEY || event.key === null) {
        syncMetaFromStorage();
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleColorScheme = () => {
    const systemPref = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const stored = readStoredScheme();
    const currentRendered = stored ?? systemPref;
    const target = currentRendered === "dark" ? "light" : "dark";
    const nextMetaContent = target === systemPref ? "light dark" : target;

    applyColorSchemeMeta(nextMetaContent);

    try {
      if (target === systemPref) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, target);
      }
    } catch {
      // Theme still applies via <meta name="color-scheme"> even when storage is blocked
    }
  };

  return (
    <button
      type="button"
      onClick={toggleColorScheme}
      className={className}
    >
      <span className="hidden dark:inline-flex items-center justify-center">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
          />
        </svg>
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="inline-flex dark:hidden items-center justify-center">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
}
