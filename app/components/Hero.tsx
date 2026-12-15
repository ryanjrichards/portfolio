import Image from "next/image";
import Link from "next/link";
import { getBookingUrl } from "../lib/booking";

const heroMetrics = [
  { value: "8+", label: "Years in Enterprise Tech" },
  { value: "$8M+", label: "Closed/Won Enterprise Business" },
  { value: "30+", label: "Enterprise Accounts" },
  { value: "9", label: "Cloud, AI & Tech Certs" },
];

export default function Hero() {
  const bookingUrl = getBookingUrl();
  return (
    <section className="hero-section surface-dark relative min-h-dvh flex flex-col justify-between overflow-clip bg-gradient-to-br from-racing-950 via-racing-900 to-racing-800 text-tan-50 pt-24">
      {/* Subtle radial emerald & saddle-tan ambient glows */}
      <div
        aria-hidden="true"
        className="hero-parallax-orb-a pointer-events-none absolute -top-32 -left-32 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(39,105,79,0.28)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="hero-parallax-orb-b pointer-events-none absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(194,149,94,0.16)_0%,transparent_70%)]"
      />
      {/* Architectural hairline grid & faint luxury grain overlay */}
      <div
        aria-hidden="true"
        className="hero-parallax-grid pointer-events-none absolute inset-0 bg-architectural-grid-dark"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-luxury-grain"
      />

      {/* Main Hero Canvas */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 py-12 sm:py-16 lg:py-20 my-auto">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-tan-400/75" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.22em] text-tan-300/90 uppercase">
                Greater Cleveland, Ohio
              </p>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-tan-50 leading-[1.03] mb-2.5">
              Ryan J. Richards
            </h1>

            <div className="mb-5 space-y-1">
              <p className="text-sm sm:text-base font-semibold tracking-[0.14em] text-tan-300 uppercase">
                Enterprise Account Executive
              </p>
              <p className="text-sm sm:text-base font-semibold tracking-[0.14em] text-tan-50 uppercase">
                CoreStory
              </p>
            </div>

            <p className="font-display text-2xl sm:text-[1.7rem] leading-[1.24] text-tan-100/95 mb-4">
              Technical depth for CTOs.{" "}
              <span className="text-tan-300">
                Commercial rigor for complex enterprise deals.
              </span>
            </p>

            <p className="text-base sm:text-[17px] text-tan-100/80 max-w-xl mb-8 leading-relaxed">
              Helping engineering leaders across growing and Fortune 2000 enterprises turn
              complex codebases into continuous developer and AI agent context.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
              <a
                href="#experience"
                data-rum-action="hero_cta_experience"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded bg-tan-400 text-racing-950 font-semibold text-base tracking-wide hover:bg-tan-300 hover:-translate-y-0.5 transition-[transform,background-color,color,border-color,box-shadow] shadow-lg shadow-black/20"
              >
                View My Experience
              </a>
              <a
                href="#contact"
                data-rum-action="hero_cta_contact"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded border border-tan-200/45 text-tan-50 font-medium text-base tracking-wide hover:bg-tan-50 hover:text-racing-950 hover:border-tan-50 hover:-translate-y-0.5 transition-[transform,background-color,color,border-color,box-shadow]"
              >
                Get In Touch
              </a>
            </div>

            {/* Social links & Resume */}
            <div className="mt-8 pt-6 border-t border-tan-400/15 flex flex-col lg:flex-row lg:items-center gap-y-4 lg:gap-x-5">
              <div className="flex items-center gap-4 shrink-0">
                <a
                  href="https://github.com/ryanjrichards"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  data-rum-action="social_github"
                  className="p-2 -m-2 inline-flex items-center justify-center text-tan-200/75 hover:text-tan-300 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/ryanjrichards/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  data-rum-action="social_linkedin"
                  className="p-2 -m-2 inline-flex items-center justify-center text-tan-200/75 hover:text-tan-300 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="mailto:ryan@ryanjrichards.io"
                  aria-label="Email"
                  data-rum-action="social_email"
                  className="p-2 -m-2 inline-flex items-center justify-center text-tan-200/75 hover:text-tan-300 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
              </div>
              <span className="hidden lg:block h-4 w-px bg-tan-400/30 shrink-0" aria-hidden="true" />
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-x-4 gap-y-2.5">
                <Link
                  href="/resume"
                  data-rum-action="hero_resume"
                  className="inline-flex items-center py-1 text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap text-tan-300 hover:text-white transition-colors"
                >
                  Resume ↗
                </Link>
                <Link
                  href="/writing"
                  data-rum-action="hero_writing"
                  className="inline-flex items-center py-1 text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap text-tan-200/85 hover:text-white transition-colors"
                >
                  Writing ↗
                </Link>
                <Link
                  href="/architecture"
                  data-rum-action="hero_architecture"
                  className="inline-flex items-center py-1 text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap text-tan-200/85 hover:text-white transition-colors"
                >
                  Architecture ↗
                </Link>
                {bookingUrl && (
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-rum-action="hero_booking_click"
                    className="inline-flex items-center py-1 text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap text-tan-300 hover:text-white transition-colors"
                  >
                    Book a Call ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Editorial Portrait with offset double-hairline tan frame + credential plate */}
          <div className="md:col-span-5 flex justify-center order-first md:order-none">
            <div className="group relative">
              <div
                aria-hidden="true"
                className="hero-frame-back pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-tan-400/40 transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:translate-y-4 motion-reduce:transform-none"
              />
              <div
                aria-hidden="true"
                className="hero-frame-front pointer-events-none absolute inset-0 -translate-x-2 -translate-y-2 rounded-2xl border border-tan-300/20 transition-transform duration-500 ease-out group-hover:-translate-x-3 group-hover:-translate-y-3 motion-reduce:transform-none"
              />
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-[21rem] md:h-[21rem] lg:w-[25rem] lg:h-[25rem] rounded-2xl overflow-hidden border border-tan-300/50 bg-racing-900 shadow-2xl shadow-black/40">
                <Image
                  src="/profile.jpg"
                  alt="Ryan J. Richards, Enterprise Account Executive at CoreStory"
                  fill
                  sizes="(max-width: 640px) 240px, (max-width: 768px) 288px, (max-width: 1024px) 336px, 400px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
                  priority
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-metric architectural serif ribbon */}
      <div className="relative z-10 w-full border-t border-tan-400/25 bg-racing-950/55 backdrop-blur-md shadow-[inset_0_1px_0_rgba(212,180,136,0.14)]">
        <div className="max-w-6xl mx-auto px-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-tan-400/25">
            {heroMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                data-spotlight
                className={`overflow-clip flex flex-col-reverse justify-end py-5 sm:py-6 pr-4 lg:px-8 hover:bg-racing-900/50 transition-colors ${
                  idx >= 2 ? "border-t border-tan-400/20 lg:border-t-0" : ""
                } ${
                  idx % 2 === 1 ? "border-l border-tan-400/20 pl-4 sm:pl-6 lg:border-l-0" : "pl-0"
                } ${idx === 0 ? "lg:pl-0" : ""} ${idx === heroMetrics.length - 1 ? "lg:pr-0" : ""}`}
              >
                <dt className="mt-1 text-sm sm:text-[15px] text-tan-100/80 tracking-wide">
                  {metric.label}
                </dt>
                <dd className="font-display text-3xl sm:text-4xl font-semibold text-tan-300 tracking-tight">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
