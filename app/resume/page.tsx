"use client";

export default function ResumePage() {
  return (
    <>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; }
          main { padding-top: 0 !important; }
          .print-section { break-inside: avoid; }
          @page { margin: 0.5in; size: letter; }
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
            onClick={() => window.print()}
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
        <div className="max-w-3xl mx-auto px-6 py-10">

          {/* Name & Contact */}
          <div className="mb-6 pb-6 border-b border-slate-200 dark:border-slate-700">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Ryan J Richards</h1>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
              <a href="mailto:ryan.richards@datadoghq.com" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                ryan.richards@datadoghq.com
              </a>
              <span>LinkedIn</span>{/* TODO: replace with your LinkedIn URL */}
              <span>Cleveland, Ohio</span>
            </div>
          </div>

          {/* Education */}
          <div className="mb-7 print-section">
            <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">Education</h2>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">University of Pittsburgh</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    B.S. Information Science &mdash; Networks &amp; Security
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Minor: Mandarin (Chinese) &middot; Dean&apos;s List: Fall 2015, 2017; Spring 2017, 2018
                  </p>
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap sm:text-right shrink-0">
                  <p>Pittsburgh, PA</p>
                  <p>2014 – 2018</p>
                </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4">Work Experience</h2>
            <div className="space-y-6">

              <Job
                company="Datadog"
                location="Cleveland, Ohio"
                roles={[
                  {
                    title: "Enterprise Sales Engineer",
                    dates: "July 2024 – Present",
                    bullets: [
                      "Partner with AEs on 30+ enterprise and Fortune 1000 accounts, influencing deal strategy and advancing new ARR and expansion opportunities from discovery through close",
                      "Lead value-based discovery and qualification, aligning technical capabilities to executive priorities such as incident reduction, digital revenue protection, and cloud modernization",
                      "Drive complex POV engagements by defining success criteria, managing stakeholders, and validating outcomes that support executive buy-in and commercial decisions",
                      "Collaborate on account strategy, relationship mapping, and multi-threading across engineering, SRE, operations, and business leaders",
                      "Contribute to deal inspection, qualification rigor, and opportunity prioritization to ensure focus on winnable, high-impact opportunities",
                    ],
                  },
                ]}
              />

              <Job
                company="Appen"
                location="Cleveland, Ohio"
                roles={[
                  {
                    title: "Applied AI Solutions Architect (Pre-sales)",
                    dates: "February 2022 – July 2024",
                    bullets: [
                      "Partnered with AEs to win and expand AI training and evaluation programs with leading model builders and large enterprises",
                      "Led discovery and qualification to shape deal strategy, scope, and commercial approach for six-figure+ opportunities",
                      "Built tailored demos and solution narratives that differentiated Appen and supported complex enterprise buying decisions",
                      "Influenced pricing, SOW structure, and commercial terms by developing ROI models and business cases used in negotiations",
                      "Supported renewals and expansions by ensuring delivery success and alignment to customer success criteria",
                    ],
                  },
                ]}
              />

              <Job
                company="Thentia"
                location="Cleveland, Ohio"
                roles={[
                  {
                    title: "Sales Engineer",
                    dates: "May 2021 – February 2022",
                    bullets: [
                      "Sole Sales Engineer supporting multiple $1M+ ARR enterprise opportunities, owning the technical sales cycle from discovery through contract signature",
                      "Led executive-facing demos and deep dives for regulatory and public sector buyers, addressing security, workflow, and integration requirements",
                      "Partnered with sales leadership on deal strategy, solution design, and risk mitigation for large, complex opportunities",
                      "Improved pipeline hygiene and forecasting accuracy by automating CRM workflows and sales processes",
                    ],
                  },
                ]}
              />

              <Job
                company="Lakeside Software"
                location="Cleveland, OH / Ann Arbor, MI / Windsor, UK"
                roles={[
                  {
                    title: "Sales Engineer: Systems Integrators (IBM/Kyndryl & Lenovo)",
                    dates: "August 2020 – May 2021",
                    bullets: [
                      "Supported SI partners in securing a multi-million-dollar enterprise deal, contributing to 426% quota attainment",
                      "Worked on joint account planning and co-selling motions into large enterprise environments",
                      "Designed self-heal automations that delivered help desk cost savings and strengthened renewal and expansion conversations",
                    ],
                  },
                  {
                    title: "Technical Account Manager",
                    dates: "April 2019 – August 2020",
                    bullets: [
                      "Owned $2M+ in renewals across 20 enterprise accounts, responsible for retention, expansion identification, and risk management",
                      "Delivered executive QBRs demonstrating ROI and business impact, supporting renewals and account growth",
                      "Expanded product adoption into new teams and use cases, increasing account value and stickiness",
                    ],
                  },
                  {
                    title: "Applied Engineer",
                    dates: "June 2018 – April 2019",
                    bullets: [
                      "Built reports, dashboards, and integrations to support pre- and post-sales teams",
                      "Developed product integrations including Power BI, Intel EMA, and custom data-forwarding services",
                    ],
                  },
                  {
                    title: "Data Analyst Intern",
                    dates: "June – August 2017",
                    bullets: [
                      "Optimized RDH environment on-site at Deutsche Bank to improve resource utilization",
                    ],
                  },
                ]}
              />

            </div>
          </div>

        </div>
      </main>
    </>
  );
}

type Role = { title: string; dates: string; bullets: string[] };

function Job({
  company,
  location,
  roles,
}: {
  company: string;
  location: string;
  roles: Role[];
}) {
  return (
    <div className="print-section">
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-2">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{company}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{location}</p>
        </div>
        <div className="space-y-3">
          {roles.map((role, i) => (
            <div key={i}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-1.5">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{role.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">{role.dates}</p>
              </div>
              <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
                {role.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
