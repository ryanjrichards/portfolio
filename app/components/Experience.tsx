import FadeIn from "./FadeIn";

const experiences = [
  {
    company: "CoreStory",
    role: "Enterprise Account Executive",
    period: "Nov 2026 – Present",
    location: "Greater Cleveland, Ohio",
    accent: "bg-forest-700",
    bullets: [
      "Partner with CTOs and VPs of Engineering across financial services, insurance, healthcare, telecom, retail, and logistics to drive enterprise adoption of CoreStory's code intelligence platform.",
      "Lead full-cycle enterprise sales motions helping engineering organizations build a persistent, AI-analyzed understanding of complex codebases so human teams and AI agents work from the same picture of the system.",
      "Leverage 8+ years of engineering and pre-sales experience to earn early technical credibility with architecture leaders and translate codebase modernization into executive business cases.",
    ],
  },
  {
    company: "Datadog",
    role: "Senior Enterprise Sales Engineer → Enterprise Sales Engineer",
    period: "Jul 2024 – Nov 2026",
    location: "Cleveland, Ohio",
    accent: "bg-forest-600",
    bullets: [
      "Drove deal strategy and technical qualification across 30+ enterprise and Fortune 1000 accounts, advancing six- and seven-figure opportunities from discovery through close; promoted to Senior Enterprise Sales Engineer.",
      "Recognized as 2025 SE Overachiever of the Year and 2x SE of the Quarter (2026 Q1 at 124%, 2026 Q3 at 310%; 2025 Q2–Q4 at 309%, 153%, and 128%).",
      "Architected complex proof-of-value engagements and sourced net-new whitespace pipeline by defining success criteria, managing multi-threaded stakeholders, and validating outcomes that generated $3M+ in pipeline.",
    ],
  },
  {
    company: "Appen",
    role: "Applied AI Solutions Architect (Pre-Sales)",
    period: "Feb 2022 – Jul 2024",
    location: "Cleveland, Ohio",
    accent: "bg-forest-500",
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
    accent: "bg-espresso-600",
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
    accent: "bg-espresso-400",
    bullets: [
      "Captured a multi-million-dollar enterprise deal through SI partner channels, contributing to 426% quota attainment by leading technical validation and co-selling motions with IBM/Kyndryl and Lenovo.",
      "Managed a $2M+ book of business across 20 enterprise accounts as Technical Account Manager, owning renewals, expansion, and churn mitigation at a 95% retention rate.",
      "Built product integrations including Power BI, Intel EMA, and custom data-forwarding services as Applied Engineer, expanding solution footprint and supporting cross-sell opportunities.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-espresso-50 dark:bg-espresso-950">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-espresso-500 dark:text-espresso-400 uppercase mb-3">
              Work History
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-espresso-900 dark:text-white">
              Experience
            </h2>
          </div>
        </FadeIn>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-2 bottom-2 w-px bg-espresso-200 dark:bg-espresso-800 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.company + exp.role} delay={i * 80}>
                <div className="md:pl-20 relative">
                  {/* Timeline dot */}
                  <div
                    className={`hidden md:block absolute left-[26px] top-5 w-5 h-5 rounded-full border-2 border-espresso-50 dark:border-espresso-950 shadow-md ${exp.accent}`}
                  />

                  <div className="bg-white dark:bg-espresso-900 border border-espresso-200/80 dark:border-espresso-800 rounded-xl p-6 shadow-sm shadow-espresso-900/5">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                      <div>
                        <h3 className="text-base font-bold text-espresso-900 dark:text-white leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-forest-700 dark:text-forest-300 font-semibold text-sm mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <p className="text-sm text-espresso-600 dark:text-espresso-300">{exp.period}</p>
                        <p className="text-xs text-espresso-400 dark:text-espresso-400 mt-0.5">{exp.location}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-sm text-espresso-700 dark:text-espresso-200 leading-relaxed"
                        >
                          <span className="text-forest-600 dark:text-forest-400 shrink-0 mt-0.5">▸</span>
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
