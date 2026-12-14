import FadeIn from "./FadeIn";

const projects = [
  {
    title: "Personal Portfolio",
    description:
      "This site — a personal portfolio and resume landing page built with Next.js and Tailwind, deployed independently.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/ryanjrichards/portfolio",
    live: "https://ryanjrichards.io",
    href: null,
  },
  {
    title: "Computer Vision Demo",
    description:
      "A browser-based computer vision app using TensorFlow.js and a pre-trained COCO-SSD model for real-time object detection via webcam — no server required. Demonstrates practical ML deployment at the edge.",
    tags: ["TensorFlow.js", "Next.js", "TypeScript", "WebRTC", "COCO-SSD"],
    github: null,
    live: null,
    href: "/projects/computer-vision",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-espresso-900 border-t border-espresso-100 dark:border-espresso-800">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-14">
            <p className="text-sm font-semibold tracking-widest text-espresso-500 dark:text-espresso-400 uppercase mb-3">
              Built & Shipped
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-espresso-900 dark:text-white">
              Projects
            </h2>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <FadeIn key={project.title} delay={i * 80}>
              <div className="bg-espresso-50/60 dark:bg-espresso-800/60 border border-espresso-200/80 dark:border-espresso-700 rounded-xl p-6 flex flex-col h-full hover:shadow-md hover:shadow-espresso-900/10 dark:hover:shadow-black/40 transition-shadow">
                <h3 className="text-base font-bold text-espresso-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-espresso-600 dark:text-espresso-300 leading-relaxed flex-1 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-white dark:bg-espresso-900 border border-forest-200/80 dark:border-forest-800 text-forest-800 dark:text-forest-200 rounded font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-sm font-medium">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-espresso-600 dark:text-espresso-300 hover:text-espresso-900 dark:hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                      </svg>
                      GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-forest-700 dark:text-forest-300 hover:text-forest-900 dark:hover:text-forest-100 flex items-center gap-1.5 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Live Demo
                    </a>
                  )}
                  {project.href && (
                    <a
                      href={project.href}
                      className="text-forest-700 dark:text-forest-300 hover:text-forest-900 dark:hover:text-forest-100 flex items-center gap-1.5 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      View Project
                    </a>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
