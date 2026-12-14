import Image from "next/image";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-tan-100/90 via-tan-50 to-racing-50/80 dark:from-racing-950 dark:via-racing-900 dark:to-racing-800 pt-20">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <FadeIn>
            <p className="text-sm font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-4">
              Welcome
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-racing-900 dark:text-white leading-tight mb-4">
              Hi, I&apos;m <span className="text-racing-700 dark:text-tan-300">Ryan J. Richards</span>
            </h1>
            <p className="text-xl md:text-2xl text-tan-800 dark:text-tan-100 mb-4">
              Enterprise Account Executive
            </p>

            {/* Current company badge */}
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/90 dark:bg-racing-800/90 border border-tan-300/90 dark:border-tan-400/35 text-racing-800 dark:text-tan-200 text-xs font-semibold rounded-full mb-8">
              <span className="w-2 h-2 bg-racing-500 dark:bg-tan-400 rounded-full animate-pulse" />
              Currently @ CoreStory
            </span>

            <p className="text-base text-tan-900/80 dark:text-tan-100/80 max-w-xl mb-10 leading-relaxed">
              Turning codebase complexity into continuous developer context — partnering with CTOs
              and VPs of Engineering at large enterprises so their teams and AI agents work from a
              shared picture of how their systems run. Based in Greater Cleveland, Ohio.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#experience"
                className="px-6 py-3 bg-racing-700 text-white font-medium rounded hover:bg-racing-800 dark:bg-tan-400 dark:text-racing-950 dark:hover:bg-tan-300 dark:font-semibold transition-colors"
              >
                View My Experience
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-tan-600 bg-white/70 dark:bg-transparent dark:border-tan-200/70 text-tan-900 dark:text-tan-50 font-medium rounded hover:bg-tan-600 dark:hover:bg-tan-50 hover:text-white dark:hover:text-racing-950 transition-colors"
              >
                Get In Touch
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-6 mt-12">
              <a
                href="https://github.com/ryanjrichards"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-tan-700/80 hover:text-racing-700 dark:text-tan-300/80 dark:hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ryanjrichards/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-tan-700/80 hover:text-racing-700 dark:text-tan-300/80 dark:hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="mailto:ryanjrichards0@gmail.com"
                aria-label="Email"
                className="text-tan-700/80 hover:text-racing-700 dark:text-tan-300/80 dark:hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </FadeIn>

          {/* Photo */}
          <FadeIn delay={200} className="flex justify-center order-first md:order-none">
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden ring-4 ring-tan-300/80 dark:ring-tan-400/40 shadow-2xl shadow-racing-950/15 bg-tan-100 dark:bg-racing-800">
              <Image
                src="/profile.jpg"
                alt="Ryan J. Richards"
                fill
                className="object-cover"
                priority
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
