"use client";

import { useState } from "react";
import BrandLogo from "./BrandLogo";
import FadeIn from "./FadeIn";
import { certifications, type Domain } from "../lib/certifications";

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

const coreExpertise = [
  {
    area: "Code Intelligence & MCP",
    summary:
      "Grounding AI coding agents and legacy modernization in repository-wide business rules and dependencies.",
  },
  {
    area: "Cloud & Observability",
    summary:
      "Hands-on background across AWS, GCP, Azure, Datadog APM, distributed tracing, and log pipelines.",
  },
  {
    area: "Enterprise Technical Sales",
    summary:
      "Full-cycle qualification (MEDDPICC), scoped proof-of-value evaluations, and executive business cases.",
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

export default function Certifications() {
  const [activeDomain, setActiveDomain] = useState<Domain>("All");

  const filtered =
    activeDomain === "All"
      ? certifications
      : certifications.filter((c) => c.domain === activeDomain);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="pt-28 pb-20 min-h-dvh bg-white dark:bg-racing-900"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                  VERIFIED CERTIFICATIONS
                </p>
              </div>
              <h1
                id="certifications-title"
                className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-racing-900 dark:text-white"
              >
                Expertise{" "}
                <span className="text-racing-700 dark:text-tan-300">
                  &amp; Credentials
                </span>
              </h1>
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
                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 min-h-10 rounded-lg text-sm font-semibold tracking-wide border active:scale-[0.98] transition-[transform,background-color,border-color,box-shadow] cursor-pointer motion-reduce:transform-none ${
                      isSelected
                        ? "bg-racing-900 text-tan-50 border-racing-900 border-b-2 border-b-tan-400 dark:bg-tan-400 dark:text-racing-950 dark:border-tan-400 dark:border-b-racing-950 shadow-xs"
                        : "bg-tan-50/80 text-racing-900/80 border-tan-200 hover:border-tan-400 dark:bg-racing-950/60 dark:text-tan-200/80 dark:border-tan-400/20 dark:hover:border-tan-300/60"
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
                      className={`tabular-nums text-xs ${
                        isSelected
                          ? "text-tan-300 dark:text-racing-950"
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

        <FadeIn delay={60}>
          <dl className="grid md:grid-cols-3 gap-6 py-6 mb-10 border-y border-tan-200/85 dark:border-tan-400/20">
            {coreExpertise.map((item) => (
              <div key={item.area}>
                <dt className="font-display text-lg font-semibold text-racing-900 dark:text-white mb-1.5">
                  {item.area}
                </dt>
                <dd className="text-sm text-tan-800/85 dark:text-tan-200/80 leading-relaxed">
                  {item.summary}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((cert, idx) => (
              <article
                key={`${activeDomain}-${cert.name}`}
                data-spotlight
                style={{ animationDelay: `${Math.min(idx * 35, 245)}ms` }}
                className="cert-card-enter surface-card surface-card-interactive overflow-clip bg-tan-50/70 dark:bg-racing-950/70 border border-tan-200/90 dark:border-tan-400/20 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-tan-400/80"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <BrandLogo name={cert.issuer} size="md" />
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-sm ${
                        issuerColors[cert.issuer] ??
                        "bg-tan-100 text-tan-800 dark:bg-racing-800 dark:text-tan-200"
                      }`}
                    >
                      {cert.issuer}
                    </span>
                  </div>

                  <span className="text-xs font-medium text-tan-700/80 dark:text-tan-300/75 whitespace-nowrap tabular-nums">
                    {cert.issued}
                  </span>
                </div>

                <h2 className="text-[15px] sm:text-base font-semibold text-racing-900 dark:text-white leading-snug">
                  {cert.name}
                </h2>

                <div className="pt-3 border-t border-tan-200/70 dark:border-tan-400/15 flex items-center justify-between text-xs text-tan-700/85 dark:text-tan-300/80">
                  <span className="uppercase tracking-[0.14em] font-medium">{cert.domain}</span>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-rum-action="cert_verify_click"
                      className="group inline-flex items-center gap-1 py-2 -my-2 px-1 -mr-1 font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white transition-colors"
                    >
                      <span>
                        Verify Credential<span className="sr-only">: {cert.name}</span>
                      </span>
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
