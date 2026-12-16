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
  metas.forEach((meta) => {
    meta.content = content;
  });
}

function applyTheme(scheme: "light" | "dark" | null): void {
  if (scheme === "light" || scheme === "dark") {
    document.documentElement.dataset.theme = scheme;
    applyColorSchemeMeta(scheme);
  } else {
    delete document.documentElement.dataset.theme;
    applyColorSchemeMeta("light dark");
  }
}

/** Accessible Light/Dark theme switcher synced via data-theme, <meta name="color-scheme">, and localStorage. */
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

    const syncThemeFromStorage = () => {
      applyTheme(readStoredScheme());
    };

    syncThemeFromStorage();

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === LEGACY_STORAGE_KEY || event.key === null) {
        syncThemeFromStorage();
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleColorScheme = () => {
    const systemPref = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const domAttr = document.documentElement.dataset.theme;
    const currentRendered =
      domAttr === "dark" || domAttr === "light"
        ? domAttr
        : (readStoredScheme() ?? systemPref);
    const target = currentRendered === "dark" ? "light" : "dark";
    const nextStored = target === systemPref ? null : target;

    applyTheme(nextStored);

    try {
      if (nextStored === null) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, nextStored);
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      }
    } catch {
      // Theme still applies via data-theme even when storage is blocked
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
