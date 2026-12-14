import FadeIn from "./FadeIn";

const quotes = [
  {
    name: "Romain Chapman",
    role: "AI Commercialisation & Value Creation · Former Colleague at Appen",
    quote:
      "Ryan's ability to effectively communicate complex technical concepts in an accessible manner was instrumental in showcasing the value of our solutions. His demos were always well-prepared and tailored to meet the specific needs of each client, which greatly contributed to our success in securing new business.",
  },
  {
    name: "Cory Holland",
    role: "Sr. Training & Quality Manager @ Innodata · Former Colleague at Appen",
    quote:
      "I always appreciated Ryan's ability to clarify what a project needed to accomplish, streamline the workflow, and design a technical solution to make it doable and user friendly—quickly understanding user-side issues and solving them under tight time pressures.",
  },
];

export default function Recommendations() {
  return (
    <section
      id="recommendations"
      className="py-24 md:py-28 bg-tan-50 dark:bg-racing-950 border-t border-tan-200/70 dark:border-tan-400/15"
    >
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                06 / ENDORSEMENTS
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-racing-900 dark:text-white">
              What Colleagues{" "}
              <em className="italic font-medium text-racing-700 dark:text-tan-300">Say</em>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 md:gap-0 md:divide-x divide-tan-200 dark:divide-tan-400/20 border-y border-tan-200 dark:border-tan-400/20 py-10 md:py-12 mb-10">
          {quotes.map((q, i) => (
            <FadeIn
              key={q.name}
              delay={i * 80}
              className={i === 0 ? "md:pr-12" : "md:pl-12"}
            >
              <blockquote className="relative flex flex-col h-full pt-4">
                <span
                  aria-hidden="true"
                  className="font-display text-7xl md:text-8xl leading-none text-tan-400/45 dark:text-tan-400/25 select-none pointer-events-none -mb-6"
                >
                  &ldquo;
                </span>

                <p className="relative font-display italic text-lg md:text-xl text-racing-900 dark:text-tan-50 leading-relaxed flex-1 mb-8">
                  {q.quote}
                </p>

                <footer className="pt-5 border-t border-tan-200 dark:border-tan-400/20 flex items-start gap-3">
                  <span
                    className="h-px w-6 bg-tan-500 dark:bg-tan-400 mt-2.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-racing-900 dark:text-white tracking-tight">
                      {q.name}
                    </p>
                    <p className="text-xs text-tan-700/85 dark:text-tan-300/80 mt-0.5">{q.role}</p>
                  </div>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={160}>
          <a
            href="https://www.linkedin.com/in/ryanjrichards/details/recommendations/"
            target="_blank"
            rel="noopener noreferrer"
            data-rum-action="linkedin_recommendations"
            className="group inline-flex items-center gap-2 text-sm font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-tan-100 transition-colors"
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
