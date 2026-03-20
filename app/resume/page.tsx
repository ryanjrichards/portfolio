"use client";

import { useEffect } from "react";

export default function ResumePage() {
  useEffect(() => {
    const source = sessionStorage.getItem("portfolio_source") ?? undefined;
    const utm_source = sessionStorage.getItem("portfolio_utm_source") ?? undefined;
    const utm_medium = sessionStorage.getItem("portfolio_utm_medium") ?? undefined;
    const utm_campaign = sessionStorage.getItem("portfolio_utm_campaign") ?? undefined;
    fetch("/api/track-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source, utm_source, utm_medium, utm_campaign }),
    }).catch(() => {});
  }, []);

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
      <div className="no-print fixed top-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Portfolio
          </a>
          <button
            onClick={async () => {
              const source = sessionStorage.getItem("portfolio_source") ?? undefined;
              const utm_source = sessionStorage.getItem("portfolio_utm_source") ?? undefined;
              const utm_medium = sessionStorage.getItem("portfolio_utm_medium") ?? undefined;
              const utm_campaign = sessionStorage.getItem("portfolio_utm_campaign") ?? undefined;
              await fetch("/api/track-download", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ source, utm_source, utm_medium, utm_campaign }),
              }).catch(() => {});
              window.print();
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded hover:bg-blue-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export PDF
          </button>
        </div>
      </div>

      <main className="pt-16 pb-16 bg-white dark:bg-slate-950 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-10 print:py-0">

          {/* Name & Contact */}
          <div className="mb-6 pb-4 print:mb-2 print:pb-1 border-b border-slate-200 dark:border-slate-700 text-center">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 print:mb-1 tracking-tight">Ryan J. Richards</h1>
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
              <span>Cleveland, Ohio</span>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <a href="mailto:ryanjrichards0@gmail.com" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">ryanjrichards0@gmail.com</a>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <a href="https://www.linkedin.com/in/ryanjrichards/" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">linkedin.com/in/ryanjrichards</a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="mb-6 print:mb-2 print-section">
            <SectionHeader>Professional Summary</SectionHeader>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed print:leading-snug">
              Account Executive with 6+ years closing complex enterprise deals across observability, AI, and SaaS, with $8M+ in closed-won revenue and consistent quota attainment. Technical sales engineering background compresses deal cycles, builds C-suite credibility, and delivers 35% win rate improvement. Exceeded quota every quarter at Datadog; ranked #1 Solutions Architect at Appen. Track record of sourcing and closing new business backed by deep consultative selling and MEDDIC fluency.
            </p>
          </div>

          {/* Work Experience */}
          <div className="mb-6 print:mb-2">
            <SectionHeader>Work Experience</SectionHeader>
            <div className="space-y-5 print:space-y-2">

              <Job
                company="Datadog"
                location="Cleveland, Ohio"
                title="Enterprise Sales Engineer"
                dates="July 2024 – Present"
                bullets={[
                  "Drive deal strategy and technical qualification across 30+ enterprise and Fortune 1000 accounts, advancing six- and seven-figure opportunities from discovery through close; exceeded quota every quarter",
                  "Sourced net-new pipeline through targeted outbound into whitespace accounts, leveraging technical fluency to earn early credibility with engineering and operations buyers and convert cold outreach into qualified opportunities",
                  "Spearhead value-based discovery with engineering, SRE, and executive stakeholders, aligning Datadog capabilities to priorities such as incident reduction, digital revenue protection, and cloud modernization to build urgency and executive buy-in",
                  "Architect complex proof-of-value engagements by defining success criteria, managing multi-threaded stakeholder groups, and validating outcomes that accelerate contract decisions, generating $3M+ in pipeline",
                  "Orchestrate account strategy and relationship mapping across economic buyers, champions, and technical evaluators to ensure focus on high-value opportunities",
                  "Enforce deal qualification and forecast discipline through rigorous MEDDIC-based inspection, improving forecast accuracy and opportunity prioritization",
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
                <p className="text-sm font-bold text-slate-900 dark:text-white">University of Pittsburgh</p>
                <p className="text-sm italic text-slate-700 dark:text-slate-300">
                  Bachelor of Science in Information Science — Pittsburgh, Pennsylvania
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Concentration: Networks and Security &nbsp;|&nbsp; Minor: Mandarin (Chinese)
                </p>
                <p className="text-sm italic text-slate-500 dark:text-slate-400">
                  Dean&apos;s List: Fall 2015, Fall 2017, Spring 2017, Spring 2018
                </p>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap sm:text-right shrink-0">2014 – 2018</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-6 print:mb-2 print-section">
            <SectionHeader>Certifications</SectionHeader>
            <div className="space-y-1 print:space-y-0">
              {[
                { name: "AWS Certified AI Practitioner (Early Adopter)", issuer: "AWS", date: "Jan 2025" },
                { name: "AWS Certified Cloud Practitioner", issuer: "AWS", date: "Nov 2024" },
                { name: "Microsoft Certified: Azure Fundamentals", issuer: "Microsoft", date: "Dec 2024" },
                { name: "3 Pillar Demo Certified Sales Engineer", issuer: "Datadog", date: "Nov 2024" },
                { name: "Datadog Certified: APM & Distributed Tracing Fundamentals", issuer: "Datadog", date: "Nov 2024" },
                { name: "Datadog Certified: Log Management Fundamentals", issuer: "Datadog", date: "Oct 2024" },
                { name: "Datadog Certified: Datadog Fundamentals", issuer: "Datadog", date: "Sep 2024" },
              ].map((cert) => (
                <div key={cert.name} className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-slate-700 dark:text-slate-300">{cert.name}</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                    {cert.issuer} — {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div className="print-section">
            <SectionHeader>Core Competencies</SectionHeader>
            <div className="text-sm text-slate-600 dark:text-slate-400 text-center leading-relaxed">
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
    <div className="mb-3 print:mb-1 pb-1 print:pb-0.5 border-b border-slate-200 dark:border-slate-700">
      <h2 className="text-xs font-bold tracking-widest text-blue-700 dark:text-blue-400 uppercase">{children}</h2>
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
        <p className="text-sm font-bold text-slate-900 dark:text-white">{company}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">{dates}</p>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-2 print:mb-1">
        <p className="text-sm italic text-slate-700 dark:text-slate-300">{title}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">{location}</p>
      </div>
      <ul className="space-y-1 print:space-y-0 text-sm text-slate-600 dark:text-slate-300">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2 leading-relaxed print:leading-snug">
            <span className="text-slate-400 dark:text-slate-500 shrink-0">•</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
