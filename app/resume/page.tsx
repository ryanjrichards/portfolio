import BrandLogo from "../components/BrandLogo";
import Navbar from "../components/Navbar";
import ExportPdfButton from "./ExportPdfButton";
import { enterpriseVerticals, resumeHighlights } from "../lib/resume-highlights";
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
              Enterprise Account Executive at CoreStory with 8+ years driving revenue across code intelligence, observability, AI, and enterprise SaaS, backed by $8M+ in closed-won business. Technical roots spanning Applied Engineer to Senior Enterprise Sales Engineer compress deal cycles, earn CTO and VP of Engineering credibility, and deliver 35% win-rate improvement. Recognized as Datadog&apos;s 2025 SE Overachiever of the Year and 2x SE of the Quarter; top-performing Solutions Architect at Appen ($4M annual pipeline). Full-cycle enterprise seller experienced in consultative discovery, proof-of-value execution, and MEDDIC qualification.
            </p>
          </div>

          {/* Work Experience */}
          <div className="mb-6 print:mb-2">
            <SectionHeader>Work Experience</SectionHeader>
            <div className="space-y-5 print:space-y-2">

              <Job
                company="CoreStory"
                location={BASE_LOCATION.label}
                title="Enterprise Account Executive"
                dates="Nov 2026 – Present"
                bullets={[
                  "Partner with CTOs and VPs of Engineering at regulated and Fortune 2000 enterprises adopting CoreStory for legacy modernization and AI coding workflows",
                  "Own full-cycle enterprise deals from technical discovery and repo-grounded POVs through executive business case development, commercial negotiation, and close",
                  "Translate codebase modernization and AI coding reliability challenges into clear ROI narratives for engineering and executive leadership",
                ]}
              />

              <Job
                company="Datadog"
                location="Greater Cleveland, Ohio"
                title="Senior Enterprise Sales Engineer (Oct 2026 – Nov 2026) · Enterprise Sales Engineer (Jul 2024 – Oct 2026)"
                dates="Jul 2024 – Nov 2026"
                bullets={[
                  "Drove deal strategy and technical qualification across 30+ enterprise and Fortune 1000 accounts, advancing six- and seven-figure opportunities from discovery through close; recognized as 2025 SE Overachiever of the Year and 2x SE of the Quarter (2026 Q1 at 124%, 2026 Q3 at 310%)",
                  "Sourced net-new pipeline through targeted outbound into whitespace accounts, leveraging technical fluency to earn early credibility with engineering and operations buyers and convert cold outreach into qualified opportunities",
                  "Spearheaded value-based discovery with engineering, SRE, and executive stakeholders, aligning Datadog capabilities to priorities such as incident reduction, digital revenue protection, and cloud modernization to build urgency and executive buy-in",
                  "Architected complex proof-of-value engagements by defining success criteria, managing multi-threaded stakeholder groups, and validating outcomes that accelerated contract decisions, generating $3M+ in pipeline",
                  "Orchestrated account strategy and relationship mapping across economic buyers, champions, and technical evaluators to ensure focus on high-value opportunities",
                  "Enforced deal qualification and forecast discipline through rigorous MEDDIC-based inspection, improving forecast accuracy and opportunity prioritization",
                ]}
              />

              <Job
                company="Appen"
                location="Greater Cleveland, Ohio"
                title="Applied AI Solutions Architect (Pre-Sales)"
                dates="Feb 2022 – Jul 2024"
                bullets={[
                  "Drove closed-won revenue across six-figure+ AI training and evaluation programs, owning the full sales cycle from prospecting through negotiation and close with leading model builders and Fortune 500 enterprises; led the Solutions Architect team in closed-won revenue and customer meeting volume",
                  "Directed technical discovery and qualification to shape deal strategy, scope, and commercial approach, generating $4M in annual pipeline",
                  "Crafted tailored demos and solution narratives that differentiated Appen against competitors, increasing win rates by 35% on complex enterprise opportunities",
                  "Contributed to PANDA Plus, Cohere's preference-based fine-tuning program for its Command model, integrated live with Command's API: 200 vetted expert contributors and 2,400+ expert hours in 12 weeks (published as an Appen case study)",
                  "Developed ROI models and business cases leveraged in executive negotiations, influencing pricing, SOW structure, and contract terms to protect margin and accelerate deal velocity",
                  "Expanded annual account revenue by $700K+ through strategic upsell and renewal motions tied to delivery outcomes and customer success criteria",
                ]}
              />

              <Job
                company="Thentia"
                location="Greater Cleveland, Ohio"
                title="Sales Engineer"
                dates="May 2021 – Feb 2022"
                bullets={[
                  "Operated as sole Sales Engineer owning the technical sales cycle for multiple $1M+ ARR enterprise opportunities, from discovery and demo through contract signature",
                  "Led executive-facing product demonstrations and deep-dive sessions for regulatory and public sector buyers, addressing security, workflow, and integration requirements to close complex deals",
                  "Strategized with sales leadership on deal architecture, solution design, and risk mitigation for large opportunities, contributing to pipeline progression and close rates",
                  "Automated Customer Relationship Management (CRM) workflows and sales processes, improving pipeline rigor and forecasting accuracy while reducing manual effort",
                ]}
              />

              <Job
                company="Lakeside Software"
                location="Greater Cleveland, Ohio"
                title="Sales Engineer: Systems Integrators (IBM/Kyndryl & Lenovo)"
                dates="Aug 2020 – May 2021"
                bullets={[
                  "Captured a multi-million-dollar enterprise deal through SI partner channels, contributing to 426% quota attainment by leading technical validation and co-selling motions with IBM/Kyndryl and Lenovo",
                  "Executed joint account planning and co-selling strategy into large enterprise environments, building champion relationships and expanding partner engagement",
                  "Engineered self-heal automation solutions that delivered quantifiable help desk cost savings, strengthening renewal conversations and creating expansion opportunities",
                ]}
              />

              <Job
                company="Lakeside Software"
                location="Ann Arbor, Michigan"
                title="Technical Account Manager"
                dates="Apr 2019 – Aug 2020"
                bullets={[
                  "Managed a $2M+ book of business across 20 enterprise accounts, owning renewals, identifying expansion opportunities, and mitigating churn risk to maintain a 95% retention rate",
                  "Delivered executive Quarterly Business Reviews demonstrating ROI and business impact, driving account growth and securing multi-year renewals",
                  "Expanded product adoption into new teams and use cases within existing accounts, increasing account value and long-term retention through consultative upsell and cross-sell motions",
                ]}
              />

              <Job
                company="Lakeside Software"
                location="Ann Arbor, Michigan"
                title="Applied Engineer"
                dates="Jun 2018 – Apr 2019"
                bullets={[
                  "Engineered customer-facing reports, dashboards, and integrations supporting pre-sales and post-sales teams, accelerating deal cycles and improving customer time-to-value",
                  "Developed product integrations including Power BI, Intel EMA, and custom data-forwarding services that expanded solution footprint and supported cross-sell opportunities",
                ]}
              />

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
                    <BrandLogo name={cert.issuer} size="sm" />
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

function Job({
  company,
  location,
  title,
  dates,
  bullets,
}: {
  company: string;
  location: string;
  title: string;
  dates: string;
  bullets: string[];
}) {
  return (
    <div className="print-section">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 mb-0.5">
        <div className="flex items-center gap-2">
          <BrandLogo name={company} size="sm" />
          <h3 className="text-[15px] print:text-sm font-bold text-racing-900 dark:text-white">{company}</h3>
        </div>
        <p className="text-sm print:text-xs text-tan-700 dark:text-tan-300 whitespace-nowrap shrink-0">{dates}</p>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-2 print:mb-1">
        <p className="text-[15px] print:text-sm italic text-tan-900/85 dark:text-tan-100/90">{title}</p>
        <p className="text-sm print:text-xs text-tan-700 dark:text-tan-300 whitespace-nowrap shrink-0">{location}</p>
      </div>
      <ul className="space-y-1 print:space-y-0 text-[15px] print:text-sm text-tan-900/85 dark:text-tan-100/90">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2 leading-relaxed print:leading-snug">
            <span aria-hidden="true" className="text-tan-500 dark:text-tan-400 shrink-0">•</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
