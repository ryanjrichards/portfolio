import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="surface-dark bg-racing-950 py-7 border-t border-tan-400/20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-tan-200/75">
        <span className="tracking-wide">
          © {year} <span className="font-display text-tan-100">Ryan J. Richards</span>. All rights reserved.
        </span>
        <div className="flex items-center gap-6 divide-x divide-tan-400/20">
          <Link
            href="/resume"
            data-rum-action="footer_resume"
            className="hover:text-tan-200 transition-colors"
          >
            Resume
          </Link>
          <a
            href="https://github.com/ryanjrichards"
            target="_blank"
            rel="noopener noreferrer"
            data-rum-action="footer_github"
            className="pl-6 hover:text-tan-200 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ryanjrichards/"
            target="_blank"
            rel="noopener noreferrer"
            data-rum-action="footer_linkedin"
            className="pl-6 hover:text-tan-200 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:ryan@ryanjrichards.io"
            data-rum-action="footer_email"
            className="pl-6 hover:text-tan-200 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
