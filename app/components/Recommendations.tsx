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
    <section id="recommendations" className="py-24 bg-tan-50 dark:bg-racing-950">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-3">
              Endorsements
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-racing-900 dark:text-white">
              What Colleagues Say
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {quotes.map((q, i) => (
            <FadeIn key={q.name} delay={i * 80}>
              <blockquote className="bg-white dark:bg-racing-900 border border-tan-200 dark:border-tan-400/20 rounded-xl p-6 flex flex-col h-full shadow-sm shadow-tan-900/5">
                <p className="text-sm text-tan-900/85 dark:text-tan-100/85 leading-relaxed flex-1 mb-6">
                  &ldquo;{q.quote}&rdquo;
                </p>
                <footer className="border-t border-tan-100 dark:border-tan-400/15 pt-4">
                  <p className="text-sm font-bold text-racing-900 dark:text-white">{q.name}</p>
                  <p className="text-xs text-tan-600/85 dark:text-tan-300/80 mt-0.5">{q.role}</p>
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
            className="inline-flex items-center text-sm font-medium text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-tan-100 transition-colors"
          >
            Read all 20 recommendations on LinkedIn →
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
