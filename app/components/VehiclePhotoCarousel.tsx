"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { VehiclePhoto } from "../lib/interests";

type Props = {
  vehicleName: string;
  photos: VehiclePhoto[];
  sizes: string;
};

type PendingNav = {
  targetIndex: number;
  startScrollLeft: number;
  fromMarker: boolean;
  queuedDelta: -1 | 1 | null;
};

function getVisualSlides(track: HTMLElement): Array<{ el: HTMLElement; domIndex: number; left: number }> {
  const children = Array.from(track.children) as HTMLElement[];
  return children
    .map((el, domIndex) => ({ el, domIndex, left: el.offsetLeft }))
    .sort((a, b) => a.left - b.left);
}

function getNearestDomIndex(track: HTMLElement): number {
  const center = track.scrollLeft + track.clientWidth / 2;
  const children = Array.from(track.children) as HTMLElement[];
  let nearest = 0;
  let minDistance = Infinity;
  children.forEach((el, domIndex) => {
    const slideCenter = el.offsetLeft + el.offsetWidth / 2;
    const distance = Math.abs(slideCenter - center);
    if (distance < minDistance) {
      minDistance = distance;
      nearest = domIndex;
    }
  });
  return nearest;
}

function preferredBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

export default function VehiclePhotoCarousel({ vehicleName, photos, sizes }: Props) {
  const count = photos.length;
  const canLoop = count >= 3;

  const trackRef = useRef<HTMLDivElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState(0);
  const [statusText, setStatusText] = useState("");

  const activeIndexRef = useRef(0);
  const settledIndexRef = useRef(0);
  const hasInteractedRef = useRef(false);
  const pendingRef = useRef<PendingNav | null>(null);
  const rafRef = useRef<number | null>(null);
  const unlockRaf1Ref = useRef<number | null>(null);
  const unlockRaf2Ref = useRef<number | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentVarRef = useRef<number | null>(null);
  const pendingFocusRef = useRef<"prev" | "next" | null>(null);
  const isUnmountedRef = useRef(false);

  const setActive = (index: number) => {
    if (activeIndexRef.current !== index) {
      activeIndexRef.current = index;
      setActiveIndex(index);
    }
  };

  const applyOrderWithCompensation = (
    track: HTMLElement,
    nextCurrent: number | null,
    anchorDomIndex: number,
    lockOverflow: boolean
  ) => {
    const slides = Array.from(track.children) as HTMLElement[];
    const anchor = slides[anchorDomIndex];
    if (!anchor) return;

    const beforeLeft = anchor.offsetLeft;
    const prevSnap = track.style.scrollSnapType;
    track.style.scrollSnapType = "none";

    if (lockOverflow) {
      if (unlockRaf1Ref.current !== null) cancelAnimationFrame(unlockRaf1Ref.current);
      if (unlockRaf2Ref.current !== null) cancelAnimationFrame(unlockRaf2Ref.current);
      track.style.overflowX = "hidden";
    }

    if (nextCurrent === null) {
      track.style.setProperty("--current", "initial");
    } else {
      track.style.setProperty("--current", String(nextCurrent));
    }
    currentVarRef.current = nextCurrent;

    // Force synchronous layout read for compensating instant scroll.
    const delta = anchor.offsetLeft - beforeLeft;
    if (delta !== 0) {
      track.scrollTo({ left: track.scrollLeft + delta, behavior: "instant" });
    }

    track.style.scrollSnapType = prevSnap;

    if (lockOverflow) {
      unlockRaf1Ref.current = requestAnimationFrame(() => {
        unlockRaf2Ref.current = requestAnimationFrame(() => {
          if (!isUnmountedRef.current && trackRef.current === track) {
            track.style.overflowX = "";
          }
        });
      });
    }
  };

  const scrollToDomIndex = (track: HTMLElement, domIndex: number, behavior: ScrollBehavior) => {
    const slide = track.children[domIndex] as HTMLElement | undefined;
    if (!slide) return;
    const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    track.scrollTo({ left: targetLeft, behavior });
  };

  const navigateStep = (delta: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    hasInteractedRef.current = true;
    const pending = pendingRef.current;

    // If a marker trip temporarily unparked the slides, queue a prev/next click until settle.
    if (canLoop && pending?.fromMarker) {
      pending.queuedDelta = delta;
      return;
    }

    const baseDomIndex = pending ? pending.targetIndex : getNearestDomIndex(track);
    let nextDomIndex: number;

    if (canLoop) {
      const visual = getVisualSlides(track);
      const pos = visual.findIndex((s) => s.domIndex === baseDomIndex);
      const nextPos = pos + delta;
      if (nextPos >= 0 && nextPos < visual.length) {
        nextDomIndex = visual[nextPos].domIndex;
      } else {
        nextDomIndex = (baseDomIndex + delta + count) % count;
      }
    } else {
      nextDomIndex = Math.max(0, Math.min(count - 1, baseDomIndex + delta));
      if (nextDomIndex === baseDomIndex) return;
    }

    const startScrollLeft = Math.round(track.scrollLeft);
    pendingRef.current = {
      targetIndex: nextDomIndex,
      startScrollLeft,
      fromMarker: false,
      queuedDelta: null,
    };
    setActive(nextDomIndex);
    scrollToDomIndex(track, nextDomIndex, preferredBehavior());
  };

  const navigateToSlide = (targetDomIndex: number) => {
    const track = trackRef.current;
    if (!track) return;

    const currentNearest = getNearestDomIndex(track);
    if (targetDomIndex === currentNearest && !pendingRef.current) return;

    hasInteractedRef.current = true;

    // Restore DOM sequence order before a marker trip so navigation travels in sequence order.
    if (canLoop && currentVarRef.current !== null) {
      applyOrderWithCompensation(track, null, currentNearest, false);
    }

    const startScrollLeft = Math.round(track.scrollLeft);
    pendingRef.current = {
      targetIndex: targetDomIndex,
      startScrollLeft,
      fromMarker: canLoop,
      queuedDelta: null,
    };
    setActive(targetDomIndex);
    scrollToDomIndex(track, targetDomIndex, preferredBehavior());
  };

  useEffect(() => {
    isUnmountedRef.current = false;
    const track = trackRef.current;
    if (!track) return;

    if (canLoop) {
      if (!CSS.supports("order: sibling-count()")) {
        track.style.setProperty("--children-count", String(count));
      }
      applyOrderWithCompensation(track, 0, 0, true);
    }

    const handleSettled = () => {
      const pending = pendingRef.current;
      const currentLeft = Math.round(track.scrollLeft);

      // Ignore a stale settle belonging to an earlier compensating scroll before a new trip moved.
      if (pending && currentLeft === pending.startScrollLeft) {
        const targetSlide = track.children[pending.targetIndex] as HTMLElement | undefined;
        const targetLeft = targetSlide
          ? Math.round(targetSlide.offsetLeft - (track.clientWidth - targetSlide.offsetWidth) / 2)
          : currentLeft;
        if (targetLeft !== currentLeft) return;
      }

      const nearest = getNearestDomIndex(track);

      // Ignore scrollend events fired mid-flight toward a different pending target.
      if (pending && nearest !== pending.targetIndex) return;

      const queuedDelta = pending?.queuedDelta ?? null;
      const wasFromMarker = pending?.fromMarker ?? false;
      pendingRef.current = null;

      setActive(nearest);

      if (canLoop && currentVarRef.current !== nearest) {
        applyOrderWithCompensation(track, nearest, nearest, queuedDelta === null && !wasFromMarker);
      }

      if (settledIndexRef.current !== nearest) {
        const prevSettled = settledIndexRef.current;
        settledIndexRef.current = nearest;
        setSettledIndex(nearest);

        if (hasInteractedRef.current) {
          setStatusText(`Photo ${nearest + 1} of ${count}`);
        }

        // Redirect focus after React commits the updated disabled attributes.
        if (!canLoop) {
          const activeEl = document.activeElement;
          if (nearest === 0 && activeEl === prevButtonRef.current && prevSettled !== 0) {
            pendingFocusRef.current = "next";
          } else if (
            nearest === count - 1 &&
            activeEl === nextButtonRef.current &&
            prevSettled !== count - 1
          ) {
            pendingFocusRef.current = "prev";
          }
        }
      }

      if (queuedDelta !== null) {
        requestAnimationFrame(() => {
          if (!isUnmountedRef.current) navigateStep(queuedDelta);
        });
      }
    };

    const supportsScrollEnd = "onscrollend" in window;

    const handleScroll = () => {
      if (rafRef.current === null && !pendingRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          if (!pendingRef.current && trackRef.current === track) {
            setActive(getNearestDomIndex(track));
          }
        });
      }

      if (!supportsScrollEnd) {
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(handleSettled, 120);
      }
    };

    const handlePointerOrWheel = () => {
      hasInteractedRef.current = true;
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    track.addEventListener("pointerdown", handlePointerOrWheel, { passive: true });
    track.addEventListener("wheel", handlePointerOrWheel, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettled, { passive: true });
    }

    return () => {
      isUnmountedRef.current = true;
      track.removeEventListener("scroll", handleScroll);
      track.removeEventListener("pointerdown", handlePointerOrWheel);
      track.removeEventListener("wheel", handlePointerOrWheel);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettled);
      }
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (unlockRaf1Ref.current !== null) cancelAnimationFrame(unlockRaf1Ref.current);
      if (unlockRaf2Ref.current !== null) cancelAnimationFrame(unlockRaf2Ref.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
    // navigateStep reads stable refs and props that do not change for a given vehicle card.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canLoop, count]);

  useEffect(() => {
    const target = pendingFocusRef.current;
    if (!target) return;
    pendingFocusRef.current = null;
    if (target === "prev") prevButtonRef.current?.focus();
    else nextButtonRef.current?.focus();
  }, [settledIndex]);

  const prevDisabled = !canLoop && settledIndex === 0;
  const nextDisabled = !canLoop && settledIndex === count - 1;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${vehicleName} photos`}
      className="relative aspect-[4/3] bg-tan-100 dark:bg-racing-950"
    >
      {/* Controls precede the track in DOM order per accessibility guidance */}
      <div className="pointer-events-none absolute inset-y-0 inset-x-2 z-10 flex items-center justify-between">
        <button
          ref={prevButtonRef}
          type="button"
          onClick={() => navigateStep(-1)}
          disabled={prevDisabled}
          aria-label={`Previous ${vehicleName} photo`}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-racing-950/70 text-white shadow-sm backdrop-blur-[2px] hover:bg-racing-950/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors [touch-action:manipulation]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          ref={nextButtonRef}
          type="button"
          onClick={() => navigateStep(1)}
          disabled={nextDisabled}
          aria-label={`Next ${vehicleName} photo`}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-racing-950/70 text-white shadow-sm backdrop-blur-[2px] hover:bg-racing-950/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors [touch-action:manipulation]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label={`${vehicleName} photo slides`}
        data-loop={canLoop ? "true" : undefined}
        className="vehicle-carousel-track h-full w-full"
      >
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            className="relative h-full w-full flex-[0_0_100%] snap-center"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={sizes}
              className="object-cover"
              style={photo.position ? { objectPosition: photo.position } : undefined}
            />
          </div>
        ))}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusText}
      </p>

      <nav
        aria-label={`Choose ${vehicleName} photo`}
        className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-racing-950/65 px-1.5 py-0.5 backdrop-blur-[2px]"
      >
        {photos.map((photo, index) => {
          const isActive = activeIndex === index;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => navigateToSlide(index)}
              aria-label={`Show photo ${index + 1} of ${count}`}
              aria-current={isActive ? "true" : undefined}
              className="flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-tan-300 [touch-action:manipulation]"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full transition-all ${
                  isActive ? "w-4 bg-white" : "w-1.5 bg-white/60 hover:bg-white/85"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
