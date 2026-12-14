"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = !entry.isIntersecting;
        if (!nextVisible && document.activeElement === buttonRef.current) {
          document.getElementById("main-content")?.focus({ preventScroll: true });
        }
        setVisible(nextVisible);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const handleBlur = (event: React.FocusEvent<HTMLButtonElement>) => {
    if (!visible && !event.relatedTarget) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  };

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[500px] w-px"
      />
      <button
        ref={buttonRef}
        type="button"
        onClick={scrollToTop}
        onBlur={handleBlur}
        aria-label="Scroll to top"
        inert={!visible}
        className={`fixed bottom-6 right-6 z-50 p-3 bg-racing-800 text-tan-50 rounded-full shadow-lg shadow-black/20 hover:bg-racing-700 hover:-translate-y-0.5 dark:bg-tan-400 dark:text-racing-950 dark:hover:bg-tan-300 border border-tan-300/70 ring-1 ring-white/15 dark:border-tan-300/60 dark:ring-0 transition-[opacity,transform,visibility,background-color] duration-300 cursor-pointer ${
          visible
            ? "visible opacity-100 translate-y-0"
            : "invisible opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </>
  );
}
