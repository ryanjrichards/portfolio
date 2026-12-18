"use client";

import { useEffect } from "react";
import { reportCaughtError } from "./components/DatadogRum";

/**
 * Last-resort page for an error in the root layout itself. It replaces the whole document, so it
 * gets none of the site's stylesheet or fonts: everything here is inline and self-contained.
 */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    reportCaughtError(error, "root");
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          boxSizing: "border-box",
          background: "linear-gradient(135deg, #061812, #0a241b 55%, #0e3225)",
          color: "#faf6ef",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
        }}
      >
        <title>Something went wrong | Ryan J. Richards</title>
        <main
          style={{
            maxWidth: "36rem",
            width: "100%",
            textAlign: "center",
            border: "1px solid rgba(194, 149, 94, 0.25)",
            background: "rgba(6, 24, 18, 0.6)",
            borderRadius: "8px",
            padding: "56px 32px",
          }}
        >
          <p
            style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#d4b488",
              margin: "0 0 20px",
            }}
          >
            Error
          </p>
          <h1
            style={{
              fontFamily: "ui-serif, Georgia, serif",
              fontSize: "34px",
              fontWeight: 600,
              color: "#ffffff",
              margin: "0 0 16px",
            }}
          >
            Something went wrong.
          </h1>
          <p style={{ fontSize: "16px", lineHeight: 1.6, color: "rgba(242, 232, 217, 0.85)", margin: "0 0 36px" }}>
            The site hit an unexpected error. Trying again usually fixes it.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                padding: "12px 24px",
                background: "#c2955e",
                color: "#061812",
                fontWeight: 600,
                fontSize: "14px",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* A full page load, not client navigation: the app shell itself failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                padding: "12px 24px",
                border: "1px solid rgba(212, 180, 136, 0.45)",
                color: "#f2e8d9",
                fontSize: "14px",
                fontWeight: 500,
                borderRadius: "4px",
                textDecoration: "none",
              }}
            >
              Back to Portfolio
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
