import FadeIn from "./FadeIn";

const highlights = [
  { value: "7+", label: "Years in Enterprise Tech" },
  { value: "11", label: "Certifications Earned" },
  { value: "3", label: "Cloud Platforms" },
  { value: "4", label: "Datadog Certifications" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <FadeIn>
            <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase mb-3">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Connecting technology to business outcomes
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              I&apos;m an Enterprise Sales Engineer with over seven years of experience helping
              organizations navigate complex technology decisions. I specialize in connecting
              technical capabilities to business value — working alongside account teams to run
              discovery, deliver tailored demos, and guide prospects through rigorous technical
              evaluations.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              My background spans SaaS platforms, cloud infrastructure, and API-driven integrations,
              giving me the technical depth to engage confidently with engineering and architecture
              teams while communicating clearly with executives and business stakeholders.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Based in Greater Cleveland, Ohio, I stay current with the latest technology trends and enjoy
              finding creative ways to apply new tools to real-world problems.
            </p>
          </FadeIn>

          {/* Highlights */}
          <FadeIn delay={150}>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex flex-col gap-1 p-6 border border-slate-100 rounded-lg bg-slate-50"
                >
                  <span className="text-4xl font-bold text-blue-700">{h.value}</span>
                  <span className="text-sm text-slate-600 font-medium">{h.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
