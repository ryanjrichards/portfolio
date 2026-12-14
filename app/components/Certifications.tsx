"use client";

import { useState, type ReactNode } from "react";
import FadeIn from "./FadeIn";

type Domain = "All" | "Cloud" | "AI & MCP" | "Observability";

type Certification = {
  name: string;
  issuer: string;
  issued: string;
  domain: Exclude<Domain, "All">;
  credentialUrl?: string;
};

const certifications: Certification[] = [
  {
    name: "Associate Cloud Engineer Certification",
    issuer: "Google Cloud",
    issued: "Mar 2026",
    domain: "Cloud",
    credentialUrl: "https://www.credly.com/badges/3df94913-02f6-4bd3-ad07-dea8c630c6b1",
  },
  {
    name: "MCP: Automation in Production",
    issuer: "Hugging Face",
    issued: "Jun 2025",
    domain: "AI & MCP",
    credentialUrl:
      "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/ryanjrichards/2025-06-26.png",
  },
  {
    name: "Fundamentals of MCP",
    issuer: "Hugging Face",
    issued: "Jun 2025",
    domain: "AI & MCP",
    credentialUrl:
      "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/ryanjrichards/2025-06-10.png",
  },
  {
    name: "AWS Certified AI Practitioner Early Adopter",
    issuer: "Amazon Web Services",
    issued: "Jan 2025",
    domain: "AI & MCP",
    credentialUrl: "https://www.credly.com/badges/609d743f-f2e9-4c64-8a3a-66bb940c46ef",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    issued: "Dec 2024",
    domain: "Cloud",
    credentialUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/RyanJRichards/C1A3FB6AB6DB3F2C?sharingId",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "Nov 2024",
    domain: "Cloud",
    credentialUrl: "https://www.credly.com/badges/7ba87c0d-c2c5-4ba2-b494-c6e7fd7aa286",
  },
  {
    name: "Datadog Certified: APM & Distributed Tracing Fundamentals",
    issuer: "Datadog",
    issued: "Nov 2024",
    domain: "Observability",
    credentialUrl: "https://www.credly.com/badges/c8dd84d7-dd02-429a-a98d-0e1f1ccabb03",
  },
  {
    name: "Datadog Certified: Log Management Fundamentals",
    issuer: "Datadog",
    issued: "Oct 2024",
    domain: "Observability",
    credentialUrl: "https://www.credly.com/badges/b9e7ea8c-3c0c-48e2-a716-24345336b98a",
  },
  {
    name: "Datadog Certified: Datadog Fundamentals",
    issuer: "Datadog",
    issued: "Sep 2024",
    domain: "Observability",
  },
];

const domains: { label: Domain; count: number }[] = [
  { label: "All", count: certifications.length },
  {
    label: "Cloud",
    count: certifications.filter((c) => c.domain === "Cloud").length,
  },
  {
    label: "AI & MCP",
    count: certifications.filter((c) => c.domain === "AI & MCP").length,
  },
  {
    label: "Observability",
    count: certifications.filter((c) => c.domain === "Observability").length,
  },
];

const issuerColors: Record<string, string> = {
  "Google Cloud":
    "bg-racing-100 text-racing-800 border border-racing-200/80 dark:bg-racing-800 dark:text-racing-200 dark:border-racing-700",
  "Amazon Web Services":
    "bg-tan-200/70 text-tan-900 border border-tan-300/70 dark:bg-tan-500/20 dark:text-tan-200 dark:border-tan-400/30",
  Microsoft:
    "bg-tan-100 text-tan-800 border border-tan-300/70 dark:bg-racing-800 dark:text-tan-200 dark:border-tan-400/30",
  Datadog:
    "bg-racing-50 text-racing-700 border border-racing-200 dark:bg-racing-800/90 dark:text-tan-300 dark:border-racing-600",
  "Hugging Face":
    "bg-tan-100 text-tan-900 border border-tan-300 dark:bg-tan-600/20 dark:text-tan-200 dark:border-tan-500/40",
};

function IssuerEmblem({ issuer }: { issuer: string }): ReactNode {
  switch (issuer) {
    case "Google Cloud":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M7 18a4 4 0 01-.8-7.92A5.5 5.5 0 0116.9 8.5 4.5 4.5 0 0117.5 18H7z"
          />
        </svg>
      );
    case "Hugging Face":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="9" r="1.5" fill="currentColor" />
          <circle cx="15" cy="9" r="1.5" fill="currentColor" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M8.5 14.5a4.2 4.2 0 007 0M12 3a9 9 0 100 18 9 9 0 000-18z"
          />
        </svg>
      );
    case "Amazon Web Services":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M4 7l8-4 8 4-8 4-8-4zM4 12l8 4 8-4M4 17l8 4 8-4"
          />
        </svg>
      );
    case "Microsoft":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1" strokeWidth={1.75} />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" strokeWidth={1.75} />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" strokeWidth={1.75} />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" strokeWidth={1.75} />
        </svg>
      );
    default:
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M3 12h3.5l2.2-5 3.6 10 2.4-6 1.8 1H21"
          />
        </svg>
      );
  }
}

export default function Certifications() {
  const [activeDomain, setActiveDomain] = useState<Domain>("All");

  const filtered =
    activeDomain === "All"
      ? certifications
      : certifications.filter((c) => c.domain === activeDomain);

  return (
    <section
      id="certifications"
      tabIndex={-1}
      className="py-24 md:py-28 bg-tan-50 dark:bg-racing-950 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                  04 / CREDENTIALS
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
                Licenses{" "}
                <em className="italic font-medium text-racing-700 dark:text-tan-300">
                  &amp; Credentials
                </em>
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter certifications by domain"
              className="flex flex-wrap gap-2"
            >
              {domains.map((domain) => {
                const isSelected = activeDomain === domain.label;
                return (
                  <button
                    key={domain.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveDomain(domain.label)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 min-h-10 rounded-lg text-xs font-semibold tracking-wide border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-racing-900 text-tan-50 border-racing-900 border-b-2 border-b-tan-400 dark:bg-tan-400 dark:text-racing-950 dark:border-tan-400 dark:border-b-racing-950 shadow-xs"
                        : "bg-white/80 text-racing-900/80 border-tan-200 hover:border-tan-400 dark:bg-racing-900/60 dark:text-tan-200/80 dark:border-tan-400/20 dark:hover:border-tan-300/60"
                    }`}
                  >
                    {isSelected && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-tan-400 dark:bg-racing-950"
                        aria-hidden="true"
                      />
                    )}
                    <span>{domain.label}</span>
                    <span
                      className={`tabular-nums text-[11px] ${
                        isSelected
                          ? "text-tan-300 dark:text-racing-900/80"
                          : "text-tan-600 dark:text-tan-300/70"
                      }`}
                    >
                      ({domain.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((cert) => (
              <article
                key={cert.name}
                className="bg-white dark:bg-racing-900/75 border border-tan-200/90 dark:border-tan-400/20 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-tan-400/80 hover:shadow-sm transition-[border-color,box-shadow]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-tan-50 dark:bg-racing-950 border border-tan-200 dark:border-tan-400/25 flex items-center justify-center text-racing-700 dark:text-tan-300 shrink-0">
                      <IssuerEmblem issuer={cert.issuer} />
                    </div>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5 rounded-sm ${
                        issuerColors[cert.issuer] ??
                        "bg-tan-100 text-tan-800 dark:bg-racing-800 dark:text-tan-200"
                      }`}
                    >
                      {cert.issuer}
                    </span>
                  </div>

                  <span className="text-[11px] font-medium text-tan-700/80 dark:text-tan-300/75 whitespace-nowrap tabular-nums">
                    {cert.issued}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-racing-900 dark:text-white leading-snug">
                  {cert.name}
                </h3>

                <div className="pt-3 border-t border-tan-200/70 dark:border-tan-400/15 flex items-center justify-between text-[11px] text-tan-700/80 dark:text-tan-300/75">
                  <span className="uppercase tracking-[0.14em] font-medium">{cert.domain}</span>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.name} credential`}
                      data-rum-action="cert_verify_click"
                      className="group inline-flex items-center gap-1 py-2 -my-2 px-1 -mr-1 font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white transition-colors"
                    >
                      <span>Verify Credential</span>
                      <span
                        className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </a>
                  ) : (
                    <span>Verified Credential</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
