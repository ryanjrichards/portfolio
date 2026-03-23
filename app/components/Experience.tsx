import FadeIn from "./FadeIn";

const experiences = [
  {
    company: "Datadog",
    role: "Enterprise Sales Engineer",
    period: "Jul 2024 – Present",
    location: "Cleveland, Ohio",
    accent: "bg-blue-700",
    bullets: [
      "Drive deal strategy and technical qualification across 30+ enterprise and Fortune 1000 accounts, advancing six- and seven-figure opportunities from discovery through close; exceeded quota every quarter.",
      "Sourced net-new pipeline through targeted outbound into whitespace accounts, leveraging technical fluency to earn early credibility with engineering and operations buyers.",
      "Architect complex proof-of-value engagements by defining success criteria, managing multi-threaded stakeholder groups, and validating outcomes that accelerate contract decisions, generating $3M+ in pipeline.",
    ],
  },
  {
    company: "Appen",
    role: "Applied AI Solutions Architect (Pre-Sales)",
    period: "Feb 2022 – Jul 2024",
    location: "Cleveland, Ohio",
    accent: "bg-blue-600",
    bullets: [
      "Drove closed-won revenue across six-figure+ AI training and evaluation programs, owning the full sales cycle from prospecting through close; ranked #1 Solutions Architect company-wide.",
      "Crafted tailored demos and solution narratives that differentiated Appen against competitors, increasing win rates by 35% on complex enterprise opportunities.",
      "Expanded annual account revenue by $700K+ through strategic upsell and renewal motions tied to delivery outcomes and customer success criteria.",
    ],
  },
  {
    company: "Thentia",
    role: "Sales Engineer",
    period: "May 2021 – Feb 2022",
    location: "Cleveland, Ohio",
    accent: "bg-blue-500",
    bullets: [
      "Operated as sole Sales Engineer owning the technical sales cycle for multiple $1M+ ARR enterprise opportunities, from discovery and demo through contract signature.",
      "Led executive-facing product demonstrations for regulatory and public sector buyers, addressing security, workflow, and integration requirements to close complex deals.",
      "Automated CRM workflows and sales processes, improving pipeline rigor and forecasting accuracy while reducing manual effort.",
    ],
  },
  {
    company: "Lakeside Software",
    role: "Sales Engineer → Technical Account Manager → Applied Engineer",
    period: "Jun 2018 – May 2021",
    location: "Cleveland, OH · Ann Arbor, MI",
    accent: "bg-blue-400",
    bullets: [
      "Captured a multi-million-dollar enterprise deal through SI partner channels, contributing to 426% quota attainment by leading technical validation and co-selling motions with IBM/Kyndryl and Lenovo.",
      "Managed a $2M+ book of business across 20 enterprise accounts as Technical Account Manager, owning renewals, expansion, and churn mitigation at a 95% retention rate.",
      "Built product integrations including Power BI, Intel EMA, and custom data-forwarding services as Applied Engineer, expanding solution footprint and supporting cross-sell opportunities.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-3">
              Work History
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              Experience
            </h2>
          </div>
        </FadeIn>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-600 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.company + exp.role} delay={i * 80}>
                <div className="md:pl-20 relative">
                  {/* Timeline dot */}
                  <div
                    className={`hidden md:block absolute left-[26px] top-5 w-5 h-5 rounded-full border-2 border-slate-50 dark:border-slate-800 shadow-md ${exp.accent}`}
                  />

                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-blue-700 dark:text-blue-400 font-semibold text-sm mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <p className="text-sm text-slate-500 dark:text-slate-400">{exp.period}</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{exp.location}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="text-blue-400 shrink-0 mt-0.5">▸</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
