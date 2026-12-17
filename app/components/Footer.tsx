import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="surface-dark bg-racing-950 pt-7 pb-24 sm:py-7 border-t border-tan-400/20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-tan-200/75">
        <span className="tracking-wide text-center sm:text-left">
          © {year} <span className="font-display text-tan-100">Ryan J. Richards</span>. All rights reserved.
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link
            href="/resume"
            data-rum-action="footer_resume"
            className="hover:text-tan-200 transition-colors"
          >
            Resume
          </Link>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <Link
            href="/writing"
            data-rum-action="footer_writing"
            className="hover:text-tan-200 transition-colors"
          >
            Writing
          </Link>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <Link
            href="/use-cases"
            data-rum-action="footer_use_cases"
            className="hover:text-tan-200 transition-colors"
          >
            Use Cases
          </Link>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <Link
            href="/certifications"
            data-rum-action="footer_certifications"
            className="hover:text-tan-200 transition-colors"
          >
            Certifications
          </Link>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <Link
            href="/architecture"
            data-rum-action="footer_architecture"
            className="hover:text-tan-200 transition-colors"
          >
            Architecture
          </Link>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <Link
            href="/about"
            data-rum-action="footer_about"
            className="hover:text-tan-200 transition-colors"
          >
            Beyond Work
          </Link>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <a
            href="https://github.com/ryanjrichards"
            target="_blank"
            rel="noopener noreferrer"
            data-rum-action="footer_github"
            className="hover:text-tan-200 transition-colors"
          >
            GitHub
          </a>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <a
            href="https://www.linkedin.com/in/ryanjrichards/"
            target="_blank"
            rel="noopener noreferrer"
            data-rum-action="footer_linkedin"
            className="hover:text-tan-200 transition-colors"
          >
            LinkedIn
          </a>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <a
            href="mailto:ryan@ryanjrichards.io"
            data-rum-action="footer_email"
            className="hover:text-tan-200 transition-colors"
          >
            Email
          </a>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <Link
            href="/contact"
            data-rum-action="footer_contact"
            className="hover:text-tan-200 transition-colors"
          >
            Contact
          </Link>
          <span className="h-3.5 w-px bg-tan-400/25" aria-hidden="true" />
          <Link
            href="/privacy"
            data-rum-action="footer_privacy"
            className="hover:text-tan-200 transition-colors"
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
