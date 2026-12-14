import FadeIn from "./FadeIn";

const skillGroups = [
  {
    category: "Enterprise Sales",
    skills: ["Full-Cycle Enterprise Sales", "MEDDIC/MEDDPICC", "Value-Based Discovery", "Executive Alignment", "Multi-Threading", "Deal Strategy"],
  },
  {
    category: "AI & Code Intelligence",
    skills: ["Code Intelligence", "MCP & Agentic Context", "AI Training & Evaluation", "LLM Evaluation", "SQL", "Power BI"],
  },
  {
    category: "Observability & Monitoring",
    skills: ["Datadog", "APM & Distributed Tracing", "Log Management", "Infrastructure Monitoring", "Real User Monitoring", "MTTR Reduction"],
  },
  {
    category: "Presentation & Value Selling",
    skills: ["Live Demos", "POV/POC Management", "Executive QBRs", "ROI Modeling", "Business Case Development", "Technical Storytelling"],
  },
  {
    category: "Cloud & Architecture",
    skills: ["AWS", "Microsoft Azure", "Google Cloud", "SaaS Architecture", "Cloud Modernization"],
  },
  {
    category: "CRM & Sales Tools",
    skills: ["Salesforce", "Gong", "Outreach", "LinkedIn Sales Navigator", "ZoomInfo"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-espresso-900 border-t border-espresso-100 dark:border-espresso-800">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-espresso-500 dark:text-espresso-400 uppercase mb-3">
              Skills
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-espresso-900 dark:text-white">
              What I Bring to the Table
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="border border-espresso-200/80 dark:border-espresso-700/80 bg-espresso-50/50 dark:bg-espresso-800/50 rounded-lg p-6"
              >
                <h3 className="text-sm font-semibold text-forest-700 dark:text-forest-300 uppercase tracking-widest mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm px-3 py-1.5 bg-white dark:bg-espresso-900 border border-espresso-200/80 dark:border-espresso-700 text-espresso-800 dark:text-espresso-100 rounded font-medium"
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
