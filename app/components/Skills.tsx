import FadeIn from "./FadeIn";

const skillGroups = [
  {
    category: "Sales Engineering",
    skills: ["Technical Discovery", "Solution Selling", "POC Management", "MEDDIC/MEDDPICC", "RFP/RFI Responses"],
  },
  {
    category: "Demo & Presentation",
    skills: ["Live Demos", "Whiteboarding", "Executive Presentations", "Technical Storytelling", "Product Evangelism"],
  },
  {
    category: "Cloud & Architecture",
    skills: ["AWS", "Microsoft Azure", "Google Cloud", "SaaS Architecture", "SSO/SAML"],
  },
  {
    category: "Integrations & APIs",
    skills: ["REST APIs", "API Integrations", "Postman", "Webhooks", "JSON/XML"],
  },
  {
    category: "CRM & Sales Tools",
    skills: ["Salesforce", "Gong", "Outreach", "LinkedIn Sales Navigator", "ZoomInfo"],
  },
  {
    category: "Technical Foundations",
    skills: ["Python", "SQL", "Git", "Linux/Bash", "Networking Fundamentals"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase mb-3">
              Skills
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              What I Bring to the Table
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="border border-slate-200 rounded-lg p-6"
              >
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm px-3 py-1.5 bg-slate-100 text-slate-700 rounded font-medium"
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
