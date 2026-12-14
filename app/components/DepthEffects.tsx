"use client";

import { useEffect } from "react";

/**
 * Lightweight pointer-follow spotlight controller updating --spot-x / --spot-y
 * on hovered [data-spotlight] elements without re-rendering React trees.
 */
export default function DepthEffects() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!canHover || !prefersMotion) return;

    let rafId = 0;
    let pendingTarget: HTMLElement | null = null;
    let pendingX = 0;
    let pendingY = 0;

    const flush = () => {
      rafId = 0;
      if (!pendingTarget) return;
      const rect = pendingTarget.getBoundingClientRect();
      pendingTarget.style.setProperty("--spot-x", `${pendingX - rect.left}px`);
      pendingTarget.style.setProperty("--spot-y", `${pendingY - rect.top}px`);
      pendingTarget = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!target) return;
      pendingTarget = target;
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
