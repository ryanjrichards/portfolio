export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-950 py-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <span>© {year} Ryan J. Richards. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="https://github.com/ryanjrichards" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/ryanjrichards/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">
            LinkedIn
          </a>
          <a href="mailto:ryanjrichards0@gmail.com" className="hover:text-slate-300 transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
