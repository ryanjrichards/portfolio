export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-espresso-950 py-6 border-t border-espresso-800">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-espresso-400">
        <span>© {year} Ryan J. Richards. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="https://github.com/ryanjrichards" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/ryanjrichards/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            LinkedIn
          </a>
          <a href="mailto:ryanjrichards0@gmail.com" className="hover:text-white transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
