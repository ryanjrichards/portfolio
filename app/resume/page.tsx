import BrandLogo from "../components/BrandLogo";
import Navbar from "../components/Navbar";
import ExportPdfButton from "./ExportPdfButton";
import { enterpriseVerticals, resumeHighlights } from "../lib/resume-highlights";
import { experience, RESUME_SUMMARY, type Employer } from "../lib/resume";
import { BASE_LOCATION } from "../lib/location";

const resumeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://ryanjrichards.io/resume#webpage",
      url: "https://ryanjrichards.io/resume",
      name: "Resume | Ryan J. Richards",
      description:
        `Resume of Ryan J. Richards, Enterprise Account Executive at CoreStory based in ${BASE_LOCATION.label}.`,
      isPartOf: { "@id": "https://ryanjrichards.io/#website" },
      about: { "@id": "https://ryanjrichards.io/#person" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://ryanjrichards.io",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Resume",
          item: "https://ryanjrichards.io/resume",
        },
      ],
    },
  ],
};

export default function ResumePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(resumeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="pt-24 pb-16 print:pt-0 print:pb-0 bg-white dark:bg-racing-950 min-h-dvh">
        <div className="max-w-3xl mx-auto px-6 py-10 print:py-0">

          <div className="no-print flex justify-end mb-4">
            <ExportPdfButton />
          </div>

          {/* Name & Contact */}
          <div className="mb-6 pb-4 print:mb-2 print:pb-1 border-b border-tan-200 dark:border-tan-400/25 text-center">
            <h1 className="font-display text-3xl font-bold text-racing-900 dark:text-white mb-2 print:mb-1 tracking-tight">Ryan J. Richards</h1>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-y-1 sm:gap-x-3 text-[15px] print:text-sm text-tan-800 dark:text-tan-200">
              <span>{BASE_LOCATION.label}</span>
              <span aria-hidden="true" className="hidden sm:inline text-tan-300 dark:text-tan-500">·</span>
              <a href="mailto:ryan@ryanjrichards.io" className="hover:text-racing-700 dark:hover:text-tan-300 transition-colors">ryan@ryanjrichards.io</a>
              <span aria-hidden="true" className="hidden sm:inline text-tan-300 dark:text-tan-500">·</span>
              <a
                href="https://www.linkedin.com/in/ryanjrichards/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-racing-700 dark:hover:text-tan-300 transition-colors"
              >
                linkedin.com/in/ryanjrichards
              </a>
            </div>
          </div>

          {/* Headline numbers, before the role history */}
          <section aria-label="Highlights" className="mb-6 print:mb-2 print-section">
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-lg border border-tan-200 dark:border-tan-400/25 bg-tan-200 dark:bg-tan-400/25 print:rounded-none">
              {resumeHighlights.map((item) => (
                <div key={item.label} className="flex flex-col bg-tan-50 dark:bg-racing-900 px-3 py-3 print:px-2 print:py-1">
                  <dt className="order-2 text-[13px] print:text-[10px] leading-snug text-tan-900/85 dark:text-tan-100/85">
                    {item.label}
                    <span className="block text-tan-700 dark:text-tan-300">{item.company}</span>
                  </dt>
                  <dd className="order-1 font-display text-2xl print:text-base font-bold text-racing-900 dark:text-white tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 print:mt-1 text-[13px] print:text-[10px] text-center text-tan-800 dark:text-tan-200">
              <span className="font-semibold">Enterprise verticals:</span> {enterpriseVerticals.join(" · ")}
            </p>
          </section>

          {/* Professional Summary */}
          <div className="mb-6 print:mb-2 print-section">
            <SectionHeader>Professional Summary</SectionHeader>
            <p className="text-[15px] print:text-sm text-tan-900/85 dark:text-tan-100/90 leading-relaxed print:leading-snug">
              {RESUME_SUMMARY}
            </p>
          </div>

          {/* Work Experience */}
          <div className="mb-6 print:mb-2">
            <SectionHeader>Work Experience</SectionHeader>
            <div className="space-y-5 print:space-y-2">
              {experience.map((employer) => (
                <Job key={employer.company} employer={employer} />
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-6 print:mb-2 print-section">
            <SectionHeader>Education</SectionHeader>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <div>
                <p className="text-[15px] print:text-sm font-bold text-racing-900 dark:text-white">University of Pittsburgh</p>
                <p className="text-[15px] print:text-sm italic text-tan-900/85 dark:text-tan-100/90">
                  Bachelor of Science in Information Science — Pittsburgh, Pennsylvania
                </p>
                <p className="text-[15px] print:text-sm text-tan-700 dark:text-tan-300">
                  Concentration: Networks and Security &nbsp;|&nbsp; Minor: Mandarin (Chinese)
                </p>
                <p className="text-[15px] print:text-sm italic text-tan-700 dark:text-tan-300">
                  Dean&apos;s List: Fall 2015, Spring 2017, Fall 2017, Spring 2018
                </p>
              </div>
              <p className="text-sm print:text-xs text-tan-700 dark:text-tan-300 whitespace-nowrap sm:text-right shrink-0">2014 – 2018</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-6 print:mb-2 print-section">
            <SectionHeader>Certifications</SectionHeader>
            <div className="space-y-1 print:space-y-0">
              {[
                {
                  name: "Associate Cloud Engineer Certification",
                  issuer: "Google Cloud",
                  date: "Mar 2026",
                  url: "https://www.credly.com/badges/f45fbb16-ef36-4446-a987-b0a574d0ab90",
                },
                {
                  name: "MCP: Automation in Production",
                  issuer: "Hugging Face",
                  date: "Jun 2025",
                  url: "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/ryanjrichards/2025-06-26.png",
                },
                {
                  name: "Fundamentals of MCP",
                  issuer: "Hugging Face",
                  date: "Jun 2025",
                  url: "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/ryanjrichards/2025-06-10.png",
                },
                {
                  name: "AWS Certified AI Practitioner (Early Adopter)",
                  issuer: "AWS",
                  date: "Jan 2025",
                  url: "https://www.credly.com/badges/609d743f-f2e9-4c64-8a3a-66bb940c46ef",
                },
                {
                  name: "Microsoft Certified: Azure Fundamentals",
                  issuer: "Microsoft",
                  date: "Dec 2024",
                },
                {
                  name: "AWS Certified Cloud Practitioner",
                  issuer: "AWS",
                  date: "Nov 2024",
                  url: "https://www.credly.com/badges/7ba87c0d-c2c5-4ba2-b494-c6e7fd7aa286",
                },
                {
                  name: "3 Pillar Demo Certified Sales Engineer",
                  issuer: "Datadog",
                  date: "Nov 2024",
                },
                {
                  name: "Datadog Certified: APM & Distributed Tracing Fundamentals",
                  issuer: "Datadog",
                  date: "Nov 2024",
                  url: "https://www.credly.com/badges/a4b06775-4898-4e62-8e4d-618c1646080b",
                },
                {
                  name: "Datadog Certified: Log Management Fundamentals",
                  issuer: "Datadog",
                  date: "Oct 2024",
                  url: "https://www.credly.com/badges/44b2f740-28dd-42eb-b1b1-54bc74d71ddd",
                },
                { name: "Datadog Certified: Datadog Fundamentals", issuer: "Datadog", date: "Sep 2024" },
              ].map((cert: { name: string; issuer: string; date: string; url?: string }) => (
                <div key={cert.name} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <BrandLogo name={cert.issuer} size="sm" eager />
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] print:text-sm text-tan-900/85 dark:text-tan-100/90 hover:text-racing-700 dark:hover:text-tan-300 underline decoration-tan-400/60 underline-offset-2 hover:decoration-racing-700 dark:hover:decoration-tan-300 print:no-underline transition-colors"
                      >
                        <span>{cert.name}</span>
                        <span
                          className="ml-1 text-xs text-tan-600 dark:text-tan-400 print:hidden"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      </a>
                    ) : (
                      <span className="text-[15px] print:text-sm text-tan-900/85 dark:text-tan-100/90">{cert.name}</span>
                    )}
                  </div>
                  <span className="text-sm text-tan-700 dark:text-tan-300 whitespace-nowrap shrink-0">
                    {cert.issuer} — {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div className="print-section">
            <SectionHeader>Core Competencies</SectionHeader>
            <ul className="flex flex-wrap justify-center gap-1.5 text-sm text-tan-800 dark:text-tan-200 print:gap-x-2 print:gap-y-0.5">
              {[
                "Full-Cycle Sales",
                "Pipeline Management",
                "Quota Attainment",
                "Net-New Revenue",
                "Consultative Selling",
                "Technical Discovery",
                "Proof of Concept (POC) Design",
                "MEDDIC / MEDDPICC",
                "Outbound Prospecting",
                "Territory Management",
                "Salesforce CRM",
                "ARR Growth",
                "Executive Stakeholder Management",
                "Value Selling",
                "Solution Architecture",
              ].map((competency) => (
                <li
                  key={competency}
                  className="whitespace-nowrap px-2.5 py-0.5 rounded-sm bg-tan-50/80 dark:bg-racing-900/60 border border-tan-200/80 dark:border-tan-400/20 print:border-0 print:bg-transparent print:px-0 print:py-0"
                >
                  {competency}
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div className="mb-6 print:mb-2 print-section">
            <SectionHeader>Community</SectionHeader>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <p className="text-[15px] print:text-sm text-tan-900/85 dark:text-tan-100/90">
                <span className="font-bold text-racing-900 dark:text-white">Treasurer, Cardinal Meadow Court HOA.</span>{" "}
                Oversees the budget and supports maintenance and improvement projects; served as Ex Officio from Jun 2025.
              </p>
              <p className="text-sm print:text-xs text-tan-700 dark:text-tan-300 whitespace-nowrap sm:text-right shrink-0">Jan 2026 – Present</p>
            </div>
          </div>

          <p className="hidden print:block mt-3 pt-2 border-t border-tan-200 text-center text-[8.5pt] text-tan-700">
            Live portfolio, architecture &amp; verified credentials: https://ryanjrichards.io
          </p>

        </div>
      </main>
    </>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 print:mb-1 pb-1 print:pb-0.5 border-b border-tan-200 dark:border-tan-400/25">
      <h2 className="text-sm print:text-xs font-bold tracking-widest text-racing-700 dark:text-tan-300 uppercase">{children}</h2>
    </div>
  );
}

function Job({ employer }: { employer: Employer }) {
  const promoted = employer.roles.length > 1;
  return (
    <div className="print-section">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 mb-0.5">
        <div className="flex items-center gap-2">
          <BrandLogo name={employer.company} size="sm" eager />
          <h3 className="text-[15px] print:text-sm font-bold text-racing-900 dark:text-white">{employer.company}</h3>
        </div>
        {promoted && (
          <p className="text-sm print:text-xs text-tan-700 dark:text-tan-300 whitespace-nowrap shrink-0">{employer.dates}</p>
        )}
      </div>
      <div className="space-y-2 print:space-y-1">
        {employer.roles.map((role) => (
          <div key={role.title}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-1 print:mb-0.5">
              <p className="text-[15px] print:text-sm italic text-tan-900/85 dark:text-tan-100/90">{role.title}</p>
              <p className="text-sm print:text-xs text-tan-700 dark:text-tan-300 whitespace-nowrap shrink-0">
                {role.dates} · {role.location}
              </p>
            </div>
            {role.bullets.length > 0 && (
              <ul className="space-y-1 print:space-y-0 text-[15px] print:text-sm text-tan-900/85 dark:text-tan-100/90">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2 leading-relaxed print:leading-snug">
                    <span aria-hidden="true" className="text-tan-500 dark:text-tan-400 shrink-0">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
