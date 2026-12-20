"use client";

import { useState } from "react";

/**
 * The "#" beside a section heading. It is a plain link to the section, so it works without
 * JavaScript and can be opened or copied like any link; a click also copies the full URL.
 * It sits next to the heading, not inside it, so screen readers announce the heading as is.
 * Shown on hover and keyboard focus; always shown on touch screens, which have no hover.
 */
export default function SectionLink({ id, label }: { id: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, "", `#${id}`);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    navigator.clipboard
      ?.writeText(window.location.href)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <span className="relative inline-flex shrink-0 items-center print:hidden">
      <a
        href={`#${id}`}
        onClick={handleClick}
        aria-label={`Copy link to section: ${label}`}
        data-rum-action="copy_section_link"
        className="rounded px-1 font-sans text-lg font-semibold text-tan-500 opacity-0 transition-opacity hover:text-racing-800 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-60 dark:text-tan-400 dark:hover:text-tan-200"
      >
        #
      </a>
      <span role="status" className="pointer-events-none absolute left-full ml-1 whitespace-nowrap text-xs font-medium text-racing-700 dark:text-tan-300">
        {copied ? "Link copied" : ""}
      </span>
    </span>
  );
}
