import FadeIn from "./FadeIn";

const highlights = [
  { value: "6+", label: "Years in Enterprise Tech" },
  { value: "11", label: "Certifications Earned" },
  { value: "$8M+", label: "Closed/Won Business Supported" },
  { value: "4", label: "Datadog Certifications" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <FadeIn>
            <p className="text-sm font-semibold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-3">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Connecting technology to business outcomes
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              Enterprise sales professional with 6+ years driving revenue across observability, AI, and
              enterprise SaaS. Currently an Enterprise Sales Engineer at Datadog, partnering with account
              teams on strategic Fortune 1000 accounts to advance new ARR and expansions through
              value-based discovery, POV delivery, and executive alignment.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              My background spans pre-sales roles at Appen (AI/ML), Thentia (govtech SaaS), and Lakeside
              Software (digital experience), giving me the technical depth to engage engineering and
              architecture teams while driving executive buy-in and commercial momentum. Experienced
              operating in MEDDIC-driven sales motions across complex, multi-threaded enterprise deals.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Based in Greater Cleveland, Ohio. University of Pittsburgh — B.S. Information Science, Networks &amp;
              Security. Minor in Mandarin Chinese.
            </p>
          </FadeIn>

          {/* Highlights + GitHub */}
          <div>
            <FadeIn delay={150}>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {highlights.map((h) => (
                  <div
                    key={h.label}
                    className="flex flex-col gap-1 p-6 border border-slate-100 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800"
                  >
                    <span className="text-3xl font-bold text-blue-700 dark:text-blue-400">{h.value}</span>
                    <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">{h.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={250}>
              <p className="text-xs font-semibold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-3">
                GitHub Activity
              </p>
              <img
                src="https://ghchart.rshah.org/1d4ed8/ryanjrichards"
                alt="Ryan J. Richards GitHub contribution graph"
                className="w-full rounded dark:brightness-75 dark:contrast-125"
              />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
