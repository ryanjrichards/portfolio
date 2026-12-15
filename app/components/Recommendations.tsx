import FadeIn from "./FadeIn";

const quotes = [
  {
    name: "Romain Chapman",
    initials: "RC",
    focus: "Technical Storytelling & Demos",
    role: "AI Commercialisation & Value Creation · Former Colleague at Appen",
    quote:
      "Ryan's ability to effectively communicate complex technical concepts in an accessible manner was instrumental in showcasing the value of our solutions. His demos were always well-prepared and tailored to meet the specific needs of each client, which greatly contributed to our success in securing new business.",
  },
  {
    name: "Cory Holland",
    initials: "CH",
    focus: "Workflow Architecture Under Pressure",
    role: "Sr. Training & Quality Manager @ Innodata · Former Colleague at Appen",
    quote:
      "I always appreciated Ryan's ability to clarify what a project needed to accomplish, streamline the workflow, and design a technical solution to make it doable and user friendly—quickly understanding user-side issues and solving them under tight time pressures.",
  },
];

export default function Recommendations() {
  return (
    <section
      id="recommendations"
      tabIndex={-1}
      className="cv-auto py-24 md:py-28 bg-tan-50 dark:bg-racing-950 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                06 / ENDORSEMENTS
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              What Colleagues{" "}
              <span className="text-racing-700 dark:text-tan-300">Say</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {quotes.map((q, i) => (
            <FadeIn key={q.name} stagger={i as 0 | 1} className="flex">
              <figure
                data-spotlight
                className="surface-card surface-card-interactive relative overflow-clip bg-white/90 dark:bg-racing-900/75 border border-tan-200 dark:border-tan-400/20 rounded-2xl p-7 sm:p-9 flex flex-col w-full h-full hover:border-tan-400/80"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-racing-700/70 via-tan-400/80 to-tan-300/60"
                />
                <div className="flex items-start justify-between gap-4 mb-4 pt-1">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-semibold tracking-[0.12em] uppercase bg-tan-50 dark:bg-racing-950/80 text-tan-700 dark:text-tan-300 border border-tan-200 dark:border-tan-400/25">
                    {q.focus}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-6xl leading-none text-tan-400/45 dark:text-tan-400/25 select-none pointer-events-none -mt-2"
                  >
                    &ldquo;
                  </span>
                </div>

                <blockquote
                  cite="https://www.linkedin.com/in/ryanjrichards/details/recommendations/"
                  className="flex-1 mb-8"
                >
                  <p className="font-display italic text-lg sm:text-[1.2rem] text-racing-900 dark:text-tan-50 leading-relaxed">
                    {q.quote}
                  </p>
                </blockquote>

                <figcaption className="pt-5 border-t border-tan-200 dark:border-tan-400/20 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-racing-900 text-tan-200 dark:bg-tan-400/15 dark:text-tan-200 border border-tan-400/35 flex items-center justify-center font-display text-sm font-semibold shrink-0"
                  >
                    {q.initials}
                  </span>
                  <div>
                    <p className="text-[15px] font-bold text-racing-900 dark:text-white tracking-tight">
                      {q.name}
                    </p>
                    <p className="text-sm text-tan-700/85 dark:text-tan-300/80 mt-0.5">{q.role}</p>
                  </div>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={160}>
            <a
              href="https://www.linkedin.com/in/ryanjrichards/details/recommendations/"
              target="_blank"
              rel="noopener noreferrer"
              data-rum-action="linkedin_recommendations"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-tan-100 transition-colors"
            >
            <span>Read all 20 recommendations on LinkedIn</span>
            <span
              className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
