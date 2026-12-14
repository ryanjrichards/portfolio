"use client";

import Link from "next/link";

export default function ResumePage() {
  return (
    <>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; font-size: 9.5pt !important; line-height: 1.25 !important; }
          main { padding-top: 0 !important; }
          .print-section { break-inside: avoid; }
          @page { margin: 0.3in; size: letter; }
        }
      `}</style>

      {/* Top bar */}
      <div className="no-print fixed top-0 left-0 right-0 z-50 bg-white dark:bg-espresso-950 border-b border-espresso-200 dark:border-espresso-800">
        <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-espresso-600 dark:text-espresso-300 hover:text-espresso-900 dark:hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Portfolio
          </Link>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-forest-700 text-white text-sm font-medium rounded hover:bg-forest-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export PDF
          </button>
        </div>
      </div>

      <main className="pt-16 pb-16 bg-white dark:bg-espresso-950 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-10 print:py-0">

          {/* Name & Contact */}
          <div className="mb-6 pb-4 print:mb-2 print:pb-1 border-b border-espresso-200 dark:border-espresso-800 text-center">
            <h1 className="text-3xl font-bold text-espresso-900 dark:text-white mb-2 print:mb-1 tracking-tight">Ryan J. Richards</h1>
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm text-espresso-600 dark:text-espresso-300">
              <span>Cleveland, Ohio</span>
              <span className="text-espresso-300 dark:text-espresso-600">·</span>
              <a href="mailto:ryanjrichards0@gmail.com" className="hover:text-forest-700 dark:hover:text-forest-300 transition-colors">ryanjrichards0@gmail.com</a>
              <span className="text-espresso-300 dark:text-espresso-600">·</span>
              <a href="https://www.linkedin.com/in/ryanjrichards/" className="hover:text-forest-700 dark:hover:text-forest-300 transition-colors">linkedin.com/in/ryanjrichards</a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="mb-6 print:mb-2 print-section">
            <SectionHeader>Professional Summary</SectionHeader>
            <p className="text-sm text-espresso-700 dark:text-espresso-200 leading-relaxed print:leading-snug">
              Enterprise Account Executive at CoreStory with 8+ years driving revenue across code intelligence, observability, AI, and enterprise SaaS, backed by $8M+ in closed-won business. Technical roots spanning Applied Engineer to Senior Enterprise Sales Engineer compress deal cycles, earn CTO/VP Engineering credibility, and deliver 35% win-rate improvement. Recognized as Datadog&apos;s 2025 SE Overachiever of the Year and 2x SE of the Quarter; ranked #1 Solutions Architect at Appen. Proven track record sourcing and closing complex enterprise deals with consultative selling and MEDDIC fluency.
            </p>
          </div>

          {/* Work Experience */}
          <div className="mb-6 print:mb-2">
            <SectionHeader>Work Experience</SectionHeader>
            <div className="space-y-5 print:space-y-2">

              <Job
                company="CoreStory"
                location="Cleveland, Ohio"
                title="Enterprise Account Executive"
                dates="November 2026 – Present"
                bullets={[
                  "Partner with CTOs and VPs of Engineering at large enterprises across financial services, insurance, healthcare, telecom, retail, and logistics to drive adoption of CoreStory's AI code intelligence platform",
                  "Own full-cycle enterprise sales from outbound prospecting and discovery through executive business case development, commercial negotiation, and close",
                  "Translate complex codebase modernization and AI coding agent context challenges into clear ROI narratives for engineering and executive leadership",
                ]}
              />

              <Job
                company="Datadog"
                location="Cleveland, Ohio"
                title="Senior Enterprise Sales Engineer (Oct 2026 – Nov 2026) · Enterprise Sales Engineer (Jul 2024 – Oct 2026)"
                dates="July 2024 – November 2026"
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
                location="Cleveland, Ohio"
                title="Applied AI Solutions Architect (Pre-Sales)"
                dates="February 2022 – July 2024"
                bullets={[
                  "Drove closed-won revenue across six-figure+ AI training and evaluation programs, owning the full sales cycle from prospecting through negotiation and close with leading model builders and Fortune 500 enterprises; ranked #1 Solutions Architect company-wide",
                  "Directed technical discovery and qualification to shape deal strategy, scope, and commercial approach, generating $4M in annual pipeline",
                  "Crafted tailored demos and solution narratives that differentiated Appen against competitors, increasing win rates by 35% on complex enterprise opportunities",
                  "Developed ROI models and business cases leveraged in executive negotiations, influencing pricing, SOW structure, and contract terms to protect margin and accelerate deal velocity",
                  "Expanded annual account revenue by $700K+ through strategic upsell and renewal motions tied to delivery outcomes and customer success criteria",
                ]}
              />

              <Job
                company="Thentia"
                location="Cleveland, Ohio"
                title="Sales Engineer"
                dates="May 2021 – February 2022"
                bullets={[
                  "Operated as sole Sales Engineer owning the technical sales cycle for multiple $1M+ ARR enterprise opportunities, from discovery and demo through contract signature",
                  "Led executive-facing product demonstrations and deep-dive sessions for regulatory and public sector buyers, addressing security, workflow, and integration requirements to close complex deals",
                  "Strategized with sales leadership on deal architecture, solution design, and risk mitigation for large opportunities, contributing to pipeline progression and close rates",
                  "Automated Customer Relationship Management (CRM) workflows and sales processes, improving pipeline rigor and forecasting accuracy while reducing manual effort",
                ]}
              />

              <Job
                company="Lakeside Software"
                location="Cleveland, Ohio"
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
                <p className="text-sm font-bold text-espresso-900 dark:text-white">University of Pittsburgh</p>
                <p className="text-sm italic text-espresso-700 dark:text-espresso-200">
                  Bachelor of Science in Information Science — Pittsburgh, Pennsylvania
                </p>
                <p className="text-sm text-espresso-500 dark:text-espresso-300">
                  Concentration: Networks and Security &nbsp;|&nbsp; Minor: Mandarin (Chinese)
                </p>
                <p className="text-sm italic text-espresso-500 dark:text-espresso-300">
                  Dean&apos;s List: Fall 2015, Fall 2017, Spring 2017, Spring 2018
                </p>
              </div>
              <p className="text-sm text-espresso-500 dark:text-espresso-300 whitespace-nowrap sm:text-right shrink-0">2014 – 2018</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-6 print:mb-2 print-section">
            <SectionHeader>Certifications</SectionHeader>
            <div className="space-y-1 print:space-y-0">
              {[
                { name: "Associate Cloud Engineer Certification", issuer: "Google Cloud", date: "Mar 2026" },
                { name: "AWS Certified AI Practitioner (Early Adopter)", issuer: "AWS", date: "Jan 2025" },
                { name: "AWS Certified Cloud Practitioner", issuer: "AWS", date: "Nov 2024" },
                { name: "Microsoft Certified: Azure Fundamentals", issuer: "Microsoft", date: "Dec 2024" },
                { name: "3 Pillar Demo Certified Sales Engineer", issuer: "Datadog", date: "Nov 2024" },
                { name: "Datadog Certified: APM & Distributed Tracing Fundamentals", issuer: "Datadog", date: "Nov 2024" },
                { name: "Datadog Certified: Log Management Fundamentals", issuer: "Datadog", date: "Oct 2024" },
                { name: "Datadog Certified: Datadog Fundamentals", issuer: "Datadog", date: "Sep 2024" },
              ].map((cert) => (
                <div key={cert.name} className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-espresso-700 dark:text-espresso-200">{cert.name}</span>
                  <span className="text-sm text-espresso-500 dark:text-espresso-300 whitespace-nowrap shrink-0">
                    {cert.issuer} — {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div className="print-section">
            <SectionHeader>Core Competencies</SectionHeader>
            <div className="text-sm text-espresso-700 dark:text-espresso-300 text-center leading-relaxed">
              <p>Full-Cycle Sales &nbsp;|&nbsp; Pipeline Management &nbsp;|&nbsp; Quota Attainment &nbsp;|&nbsp; Net-New Revenue</p>
              <p>Consultative Selling &nbsp;|&nbsp; Technical Discovery &nbsp;|&nbsp; Proof of Concept (POC) Design &nbsp;|&nbsp; MEDDIC / MEDDPICC</p>
              <p>Outbound Prospecting &nbsp;|&nbsp; Territory Management &nbsp;|&nbsp; Salesforce CRM &nbsp;|&nbsp; ARR Growth</p>
              <p>Executive Stakeholder Management &nbsp;|&nbsp; Value Selling &nbsp;|&nbsp; Solution Architecture</p>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 print:mb-1 pb-1 print:pb-0.5 border-b border-espresso-200 dark:border-espresso-800">
      <h2 className="text-xs font-bold tracking-widest text-forest-700 dark:text-forest-300 uppercase">{children}</h2>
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
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-0.5">
        <p className="text-sm font-bold text-espresso-900 dark:text-white">{company}</p>
        <p className="text-xs text-espresso-500 dark:text-espresso-300 whitespace-nowrap">{dates}</p>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-2 print:mb-1">
        <p className="text-sm italic text-espresso-700 dark:text-espresso-200">{title}</p>
        <p className="text-xs text-espresso-500 dark:text-espresso-300 whitespace-nowrap">{location}</p>
      </div>
      <ul className="space-y-1 print:space-y-0 text-sm text-espresso-700 dark:text-espresso-200">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2 leading-relaxed print:leading-snug">
            <span className="text-espresso-400 dark:text-espresso-400 shrink-0">•</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
