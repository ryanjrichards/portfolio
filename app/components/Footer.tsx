export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-racing-950 py-6 border-t border-tan-400/20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-tan-200/70">
        <span>© {year} Ryan J. Richards. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="/resume" className="hover:text-tan-200 transition-colors">
            Resume
          </a>
          <a href="https://github.com/ryanjrichards" target="_blank" rel="noopener noreferrer" className="hover:text-tan-200 transition-colors">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/ryanjrichards/" target="_blank" rel="noopener noreferrer" className="hover:text-tan-200 transition-colors">
            LinkedIn
          </a>
          <a href="mailto:ryanjrichards0@gmail.com" className="hover:text-tan-200 transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
