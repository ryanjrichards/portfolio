import FadeIn from "./FadeIn";

const quotes = [
  {
    name: "Mark Lessard",
    initials: "ML",
    linkedinUrl: "https://www.linkedin.com/in/mark-lessard/",
    role: "Sr. Software Engineer, Ag & Trading at Cargill · Former Client",
    quote:
      "Ryan has that deeper fundamental understanding of computer systems and logic that is not commonly found with everyone in the industry. Combine that with his calm demeanor in higher stress customer engagements and I see Ryan being an outstanding addition to any team where logic and calm calculated thought are required.",
  },
  {
    name: "Alexi Schwartzkopff",
    initials: "AS",
    linkedinUrl: "https://www.linkedin.com/in/alexi-schwartzkopff/",
    role: "Human Data for Frontier AI · Former Colleague at Appen",
    quote:
      "Ryan Richards was fundamental to success for new Gen-AI wins while we collaborated on a number of innovative programs. He is a solution engineer with sales-first focus that ensured the client experienced white-glove support on live API SFT/Eval training workflows for global LLM builders.",
  },
];

export default function Recommendations() {
  return (
    <section
      id="recommendations"
      tabIndex={-1}
      className="py-24 md:py-28 bg-tan-50 dark:bg-racing-950 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                04 / ENDORSEMENTS
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              What Clients &amp;{" "}
              <span className="text-racing-700 dark:text-tan-300">Colleagues Say</span>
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
                <div className="mb-3">
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl leading-none text-tan-400/45 dark:text-tan-400/25 select-none pointer-events-none block"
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
                      <a
                        href={q.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-rum-action="recommendation_linkedin_click"
                        className="hover:text-racing-700 dark:hover:text-tan-300 underline decoration-tan-400/50 underline-offset-2 transition-colors"
                      >
                        {q.name}
                      </a>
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
