import FadeIn from "./FadeIn";

const skillGroups = [
  {
    category: "Sales Methodology",
    skills: ["MEDDIC/MEDDPICC", "Value-Based Discovery", "POV/POC Management", "Executive Alignment", "Multi-Threading", "Deal Strategy"],
  },
  {
    category: "Observability & Monitoring",
    skills: ["Datadog", "APM & Distributed Tracing", "Log Management", "Infrastructure Monitoring", "Real User Monitoring", "MTTR Reduction"],
  },
  {
    category: "Presentation & Value Selling",
    skills: ["Live Demos", "Executive QBRs", "ROI Modeling", "Business Case Development", "Technical Storytelling", "Stakeholder Management"],
  },
  {
    category: "Cloud & Architecture",
    skills: ["AWS", "Microsoft Azure", "Google Cloud", "SaaS Architecture", "Cloud Modernization"],
  },
  {
    category: "AI & Data",
    skills: ["AI Training & Evaluation", "LLM Evaluation", "Power BI", "SQL", "Data Analysis"],
  },
  {
    category: "CRM & Sales Tools",
    skills: ["Salesforce", "Gong", "Outreach", "LinkedIn Sales Navigator", "ZoomInfo"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-3">
              Skills
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              What I Bring to the Table
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="border border-slate-200 dark:border-slate-700 rounded-lg p-6"
              >
                <h3 className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
