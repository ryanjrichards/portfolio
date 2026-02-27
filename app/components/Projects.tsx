const projects = [
  {
    title: "Project Alpha",
    description:
      "A full-stack SaaS platform for team task management. Features real-time collaboration, role-based access control, and automated reporting.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Project Beta",
    description:
      "An open-source CLI tool that streamlines deployment workflows. Reduced average deployment time by 60% for teams using CI/CD pipelines.",
    tags: ["Node.js", "Docker", "GitHub Actions"],
    github: "https://github.com",
    live: null,
  },
  {
    title: "Project Gamma",
    description:
      "A data visualization dashboard for financial analytics. Processes and displays millions of data points with sub-second response times.",
    tags: ["React", "D3.js", "Python", "FastAPI"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Project Delta",
    description:
      "A mobile-first e-commerce storefront with headless CMS integration, custom checkout flow, and advanced product filtering.",
    tags: ["Next.js", "Shopify", "Tailwind CSS"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Project Epsilon",
    description:
      "Internal tooling for automated report generation. Saves the operations team 10+ hours per week through scheduled PDF export and email delivery.",
    tags: ["Python", "Celery", "Redis", "PostgreSQL"],
    github: "https://github.com",
    live: null,
  },
  {
    title: "Project Zeta",
    description:
      "A cross-platform desktop app for local file management with tagging, full-text search, and cloud backup support.",
    tags: ["Electron", "React", "SQLite"],
    github: "https://github.com",
    live: "https://example.com",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase mb-3">
            My Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Featured Projects
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{project.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed flex-1 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                  Code
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 hover:text-blue-900 flex items-center gap-1.5 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
