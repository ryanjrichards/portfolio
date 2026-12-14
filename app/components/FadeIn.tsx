"use client";

import { useEffect, useRef, useState } from "react";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: 0 | 1 | 2 | 3;
  variant?: "default" | "section";
}

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  stagger,
  variant = "default",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [fallbackHidden, setFallbackHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const supportsViewTimeline = CSS.supports(
      "(animation-timeline: view()) and (animation-range: entry)"
    );
    const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

    if (supportsViewTimeline || !prefersMotion) return;

    if (el.getBoundingClientRect().top <= window.innerHeight) return;

    setFallbackHidden(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFallbackHidden(false);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealModifier =
    stagger !== undefined
      ? `reveal-stagger-${stagger}`
      : variant === "section"
      ? "reveal-section"
      : "";
  const effectiveDelay = delay || (stagger !== undefined ? stagger * 90 : 0);

  return (
    <div
      ref={ref}
      className={`fade-in-reveal ${revealModifier} transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
        fallbackHidden ? "opacity-0 translate-y-6" : "opacity-100 translate-y-0"
      } ${className}`}
      style={effectiveDelay ? { transitionDelay: `${effectiveDelay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
