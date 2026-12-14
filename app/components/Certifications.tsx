import FadeIn from "./FadeIn";

const certifications = [
  {
    name: "Associate Cloud Engineer Certification",
    issuer: "Google Cloud",
    issued: "Mar 2026",
  },
  {
    name: "MCP: Automation in Production",
    issuer: "Hugging Face",
    issued: "Jun 2025",
  },
  {
    name: "Fundamentals of MCP",
    issuer: "Hugging Face",
    issued: "Jun 2025",
  },
  {
    name: "AWS Certified AI Practitioner Early Adopter",
    issuer: "Amazon Web Services",
    issued: "Jan 2025",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    issued: "Dec 2024",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "Nov 2024",
  },
  {
    name: "Datadog Certified: APM & Distributed Tracing Fundamentals",
    issuer: "Datadog",
    issued: "Nov 2024",
  },
  {
    name: "Datadog Certified: Log Management Fundamentals",
    issuer: "Datadog",
    issued: "Oct 2024",
  },
  {
    name: "Datadog Certified: Datadog Fundamentals",
    issuer: "Datadog",
    issued: "Sep 2024",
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
  return (
    <section
      id="certifications"
      className="py-24 md:py-28 bg-tan-50 dark:bg-racing-950 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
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

            <p className="text-xs font-medium tracking-[0.14em] uppercase text-tan-700/85 dark:text-tan-300/80">
              9 Technical Certifications · Cloud, AI &amp; Observability
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid md:grid-cols-2 md:gap-x-12 border-t border-tan-200 dark:border-tan-400/20">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 py-4 px-2 -mx-2 border-b border-tan-200 dark:border-tan-400/20 hover:bg-white/60 dark:hover:bg-racing-900/50 transition-colors"
              >
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 min-w-0">
                  <span
                    className={`shrink-0 text-[10px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5 rounded-sm ${
                      issuerColors[cert.issuer] ??
                      "bg-tan-100 text-tan-800 dark:bg-racing-800 dark:text-tan-200"
                    }`}
                  >
                    {cert.issuer}
                  </span>
                  <p className="text-sm font-medium text-racing-900 dark:text-white leading-snug">
                    {cert.name}
                  </p>
                </div>

                <span className="text-xs text-tan-700/80 dark:text-tan-300/75 whitespace-nowrap tabular-nums shrink-0">
                  Issued {cert.issued}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
