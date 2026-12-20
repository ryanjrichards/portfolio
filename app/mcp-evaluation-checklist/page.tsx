import SectionLink from "../components/SectionLink";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { BOOKING_URL } from "../lib/booking";
import { CHECKLIST_DESCRIPTION, CHECKLIST_TITLE, checklistSections } from "../lib/checklist";
import PrintButton from "./PrintButton";

const URL = "https://ryanjrichards.io/mcp-evaluation-checklist";

export const metadata: Metadata = {
  title: CHECKLIST_TITLE,
  description: CHECKLIST_DESCRIPTION,
  alternates: { canonical: "/mcp-evaluation-checklist" },
  openGraph: {
    title: `${CHECKLIST_TITLE} | Ryan J. Richards`,
    description: CHECKLIST_DESCRIPTION,
    siteName: "Ryan J. Richards",
    url: "/mcp-evaluation-checklist",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: `${CHECKLIST_TITLE} | Ryan J. Richards`,
    description: CHECKLIST_DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "@id": `${URL}#checklist`,
      name: CHECKLIST_TITLE,
      description: CHECKLIST_DESCRIPTION,
      url: URL,
      author: { "@id": "https://ryanjrichards.io/#person" },
      isAccessibleForFree: true,
      step: checklistSections.map((section) => ({
        "@type": "HowToSection",
        name: section.title,
        itemListElement: section.items.map((text) => ({ "@type": "HowToStep", text })),
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ryanjrichards.io" },
        { "@type": "ListItem", position: 2, name: CHECKLIST_TITLE, item: URL },
      ],
    },
  ],
};

export default function ChecklistPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="no-print">
        <Navbar />
      </div>
      <main
        id="main-content"
        tabIndex={-1}
        className="pt-28 pb-20 print:pt-0 print:pb-0 bg-white dark:bg-racing-900 min-h-dvh"
      >
        <article className="max-w-3xl mx-auto px-6 print:px-0">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
              Free checklist · No sign-up
            </p>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl print:text-2xl font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.15]">
            {CHECKLIST_TITLE}
          </h1>
          <p className="mt-4 print:mt-2 text-base sm:text-[17px] print:text-sm text-tan-900/85 dark:text-tan-100/85 leading-relaxed">
            For engineering leaders weighing an MCP code-context tool who aren&apos;t ready to talk to
            sales yet. Run these checks on your own data and repos, whichever vendor you pick.
          </p>
          <div className="mt-5 print:hidden">
            <PrintButton />
          </div>

          {checklistSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="mt-10 print:mt-4 print:break-inside-avoid scroll-mt-24"
            >
              <div className="group flex items-baseline gap-1">
                <h2
                  id={`${section.id}-title`}
                  className="font-display text-xl sm:text-2xl print:text-lg font-semibold text-racing-900 dark:text-white"
                >
                  {section.title}
                </h2>
                <SectionLink id={section.id} label={section.title} />
              </div>
              <p className="mt-2 print:mt-1 text-[15px] print:text-xs text-tan-900/85 dark:text-tan-100/80">
                {section.intro}
              </p>
              <ul className="mt-3 print:mt-1 space-y-2 print:space-y-0.5">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] print:text-xs leading-relaxed text-racing-900 dark:text-tan-50">
                    <span
                      aria-hidden="true"
                      className="mt-1 print:mt-0.5 h-4 w-4 print:h-3 print:w-3 shrink-0 rounded border-2 border-racing-700 dark:border-tan-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 print:hidden text-sm text-tan-800/85 dark:text-tan-200/80">
                Background:{" "}
                <Link
                  href={`/writing/${section.source.slug}`}
                  className="underline underline-offset-2 text-racing-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white"
                >
                  {section.source.anchor}
                </Link>
              </p>
            </section>
          ))}

          <p className="mt-10 print:mt-4 pt-6 print:pt-2 border-t border-tan-200 dark:border-tan-400/20 text-sm print:text-[10px] text-tan-800/85 dark:text-tan-200/80">
            Ryan J. Richards · ryanjrichards.io/mcp-evaluation-checklist
            <span className="print:hidden">
              {" "}· Want a second opinion on your results?{" "}
              {BOOKING_URL ? (
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-rum-action="checklist_booking_click"
                  className="underline underline-offset-2 text-racing-700 dark:text-tan-300"
                >
                  Book a call ↗
                </a>
              ) : (
                <Link href="/contact" className="underline underline-offset-2 text-racing-700 dark:text-tan-300">
                  Get in touch
                </Link>
              )}
            </span>
          </p>
        </article>
      </main>
      <div className="no-print">
        <Footer />
      </div>
    </>
  );
}
