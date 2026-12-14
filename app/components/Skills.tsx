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
    <section id="skills" className="py-24 bg-white dark:bg-racing-900 border-t border-tan-200/70 dark:border-tan-400/15">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-3">
              Skills
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-racing-900 dark:text-white">
              What I Bring to the Table
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="border border-tan-200 dark:border-tan-400/25 bg-tan-50/80 dark:bg-racing-800/70 rounded-lg p-6"
              >
                <h3 className="text-sm font-semibold text-racing-700 dark:text-tan-300 uppercase tracking-widest mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm px-3 py-1.5 bg-white dark:bg-racing-950/80 border border-tan-200/90 dark:border-tan-400/25 text-racing-900 dark:text-tan-100 rounded font-medium"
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
