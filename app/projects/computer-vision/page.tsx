import Link from "next/link";

export const metadata = {
  title: "Computer Vision Demo | Ryan J. Richards",
  description: "Real-time browser-based object detection using TensorFlow.js and COCO-SSD.",
  alternates: {
    canonical: "/projects/computer-vision",
  },
  openGraph: {
    title: "Computer Vision Demo | Ryan J. Richards",
    description: "Real-time browser-based object detection using TensorFlow.js and COCO-SSD.",
    url: "/projects/computer-vision",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Computer Vision Demo | Ryan J. Richards",
    description: "Real-time browser-based object detection using TensorFlow.js and COCO-SSD.",
  },
};

export default function ComputerVisionPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-racing-950 flex flex-col">
      {/* Top bar */}
      <header className="border-b border-tan-200 dark:border-tan-400/20 bg-tan-50 dark:bg-racing-950">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-sm font-medium text-tan-800 dark:text-tan-200 hover:text-racing-900 dark:hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Portfolio
          </Link>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-tan-200/80 dark:bg-tan-500/25 text-tan-900 dark:text-tan-200">
            In Progress
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-lg w-full text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-tan-50 dark:bg-racing-900 border border-tan-200 dark:border-tan-400/25 mb-8">
            <svg className="w-10 h-10 text-racing-700 dark:text-tan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.069A1 1 0 0121 8.867V15.13a1 1 0 01-1.447.898L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
            </svg>
          </div>

          <p className="text-xs font-semibold tracking-widest text-tan-600 dark:text-tan-300 uppercase mb-3">
            Project
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-racing-900 dark:text-white mb-4">
            Computer Vision Demo
          </h1>
          <p className="text-base text-tan-900/80 dark:text-tan-100/80 leading-relaxed mb-10">
            Real-time object detection running entirely in the browser — no server, no uploads.
            Uses TensorFlow.js with a pre-trained COCO-SSD model and your webcam to identify
            and label objects in the scene as they move.
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {["TensorFlow.js", "Next.js", "TypeScript", "WebRTC", "COCO-SSD"].map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 bg-tan-50 dark:bg-racing-900 text-racing-800 dark:text-tan-200 border border-racing-200 dark:border-tan-400/25 rounded font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Under construction notice */}
          <div className="rounded-xl border border-dashed border-tan-300 dark:border-tan-400/30 bg-tan-50 dark:bg-racing-900 px-6 py-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-tan-500 animate-pulse" />
              <p className="text-sm font-semibold text-racing-900 dark:text-tan-100">Under Construction</p>
            </div>
            <p className="text-sm text-tan-800 dark:text-tan-200/85">
              This demo is being built. Check back soon.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
