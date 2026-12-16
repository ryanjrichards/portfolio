"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

const MIN_ZOOM = 100;
const MAX_ZOOM = 400;
const ZOOM_STEP = 50;

/**
 * Clickable system architecture diagram with a native top-layer `<dialog>` lightbox
 * supporting zoom controls, tap/click-to-zoom at cursor, desktop drag-panning, and mobile touch pan/pinch.
 */
export default function ArchitectureDiagram() {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    scrollTop: 0,
  });

  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [dragging, setDragging] = useState(false);

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setZoom(MIN_ZOOM);
    dialog.showModal();
  }, []);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const handleClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    setZoom(MIN_ZOOM);
    setDragging(false);
    dragStateRef.current.active = false;
  }, []);

  // Center viewport on scaled target after zooming around a specific normalized coordinate (rx, ry)
  const applyZoom = useCallback((nextZoom: number, rx = 0.5, ry = 0.5) => {
    const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
    setZoom(clamped);

    requestAnimationFrame(() => {
      const vp = viewportRef.current;
      if (!vp) return;
      if (clamped === MIN_ZOOM) {
        vp.scrollTo({ left: 0, top: 0 });
        return;
      }
      const maxX = Math.max(0, vp.scrollWidth - vp.clientWidth);
      const maxY = Math.max(0, vp.scrollHeight - vp.clientHeight);
      vp.scrollLeft = Math.min(maxX, Math.max(0, rx * vp.scrollWidth - vp.clientWidth / 2));
      vp.scrollTop = Math.min(maxY, Math.max(0, ry * vp.scrollHeight - vp.clientHeight / 2));
    });
  }, []);

  const zoomIn = useCallback(() => {
    applyZoom(zoom + ZOOM_STEP);
  }, [applyZoom, zoom]);

  const zoomOut = useCallback(() => {
    applyZoom(zoom - ZOOM_STEP);
  }, [applyZoom, zoom]);

  const resetZoom = useCallback(() => {
    applyZoom(MIN_ZOOM);
  }, [applyZoom]);

  // Progressive fallback for browsers without native `closedby="any"` (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      zoomIn();
    } else if (event.key === "-") {
      event.preventDefault();
      zoomOut();
    } else if (event.key === "0") {
      event.preventDefault();
      resetZoom();
    }
  };

  const handleCanvasPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || zoom <= MIN_ZOOM) {
      dragStateRef.current.active = false;
      dragStateRef.current.moved = false;
      return;
    }
    const vp = viewportRef.current;
    if (!vp) return;

    dragStateRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      scrollLeft: vp.scrollLeft,
      scrollTop: vp.scrollTop,
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleCanvasPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active) return;
    const vp = viewportRef.current;
    if (!vp) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      state.moved = true;
    }
    vp.scrollLeft = state.scrollLeft - dx;
    vp.scrollTop = state.scrollTop - dy;
  };

  const stopDragging = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setDragging(false);
  };

  const handleImageClick = (event: React.MouseEvent<HTMLImageElement>) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }

    if (zoom > MIN_ZOOM) {
      resetZoom();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const rx = rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0.5;
    const ry = rect.height > 0 ? (event.clientY - rect.top) / rect.height : 0.5;
    const vp = viewportRef.current;
    const targetZoom = vp && vp.clientWidth < 640 ? 250 : 200;
    applyZoom(targetZoom, rx, ry);
  };

  return (
    <figure className="mb-14">
      <button
        type="button"
        onClick={openDialog}
        // No aria-label: the name comes from the image's alt text plus the visible "Click to zoom"
        // hint, so speech-input users can activate the button by saying what they see.
        data-rum-action="architecture_diagram_zoom"
        className="group relative block w-full text-left surface-card rounded-2xl overflow-clip border border-slate-200 dark:border-slate-700/70 bg-white cursor-zoom-in hover:border-racing-400/70 dark:hover:border-tan-300/60 focus-visible:outline-2 focus-visible:outline-offset-4 transition-colors"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/architecture.svg"
          alt="ryanjrichards.io System Architecture and CoreStory v3 Living Intelligence"
          width={1280}
          height={900}
          className="w-full h-auto block"
        />
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-racing-950/85 text-tan-100 text-xs font-medium border border-tan-400/35 shadow-md backdrop-blur-xs group-hover:bg-racing-900 transition-colors">
          <svg
            className="w-3.5 h-3.5 text-tan-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15zm0-10.5v6m-3-3h6"
            />
          </svg>
          <span className="hidden sm:inline">Click to zoom</span>
          <span className="sm:hidden">Tap to zoom</span>
        </span>
      </button>

      <figcaption className="mt-3 text-sm text-tan-700/80 dark:text-tan-300/75 text-center">
        High-level system architecture mapped with CoreStory v3 living intelligence and verified
        against source.
      </figcaption>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={handleClose}
        onKeyDown={handleDialogKeyDown}
        className="diagram-lightbox m-auto w-[96vw] max-w-[1440px] h-[90dvh] max-h-[90dvh] p-0 flex-col rounded-2xl border border-tan-400/30 bg-slate-50 dark:bg-racing-950 text-racing-900 dark:text-tan-50 shadow-2xl overflow-hidden"
      >
        {/* Lightbox Header & Zoom Toolbar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-tan-400/20 bg-white/95 dark:bg-racing-950/95 shrink-0">
          <h2
            id={titleId}
            className="text-sm sm:text-base font-semibold tracking-tight text-racing-900 dark:text-white truncate"
          >
            System Architecture Diagram
          </h2>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 dark:border-tan-400/25 bg-slate-50 dark:bg-racing-900/75 p-0.5"
              role="group"
              aria-label="Zoom controls"
            >
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                className="min-w-10 min-h-10 inline-flex items-center justify-center rounded-md text-base font-semibold text-racing-900 dark:text-tan-100 hover:bg-white dark:hover:bg-racing-800 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                −
              </button>
              <button
                type="button"
                onClick={resetZoom}
                aria-label="Reset zoom to 100%"
                className="min-h-10 px-2.5 inline-flex items-center justify-center text-xs font-semibold tabular-nums text-racing-800 dark:text-tan-200 hover:bg-white dark:hover:bg-racing-800 rounded-md transition-colors cursor-pointer"
              >
                {zoom}%
              </button>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                className="min-w-10 min-h-10 inline-flex items-center justify-center rounded-md text-base font-semibold text-racing-900 dark:text-tan-100 hover:bg-white dark:hover:bg-racing-800 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                +
              </button>
            </div>

            <a
              href="/architecture.svg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open raw SVG in new tab"
              className="hidden sm:inline-flex min-h-10 px-3 items-center justify-center rounded-lg border border-slate-200 dark:border-tan-400/25 text-xs font-semibold text-racing-800 dark:text-tan-200 hover:bg-slate-100 dark:hover:bg-racing-900 transition-colors"
            >
              Open SVG ↗
            </a>

            <button
              type="button"
              autoFocus
              onClick={closeDialog}
              aria-label="Close diagram preview"
              className="min-w-10 min-h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-tan-400/25 bg-white dark:bg-racing-900 text-racing-900 dark:text-tan-100 hover:bg-slate-100 dark:hover:bg-racing-800 transition-colors cursor-pointer"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Zoomable & Pannable Scroll Canvas */}
        <div
          ref={viewportRef}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          style={{ touchAction: "pan-x pan-y pinch-zoom" }}
          className={`relative flex-1 overflow-auto overscroll-contain bg-white select-none p-2 sm:p-4 ${
            zoom > MIN_ZOOM
              ? dragging
                ? "cursor-grabbing"
                : "cursor-grab"
              : "flex items-center justify-center cursor-zoom-in"
          }`}
        >
          <div
            style={
              zoom > MIN_ZOOM
                ? { width: `${zoom}%`, minWidth: `${zoom}%` }
                : { width: "100%", maxWidth: "1280px" }
            }
            className="mx-auto"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/architecture.svg"
              alt="ryanjrichards.io System Architecture and CoreStory v3 Living Intelligence"
              width={1280}
              height={900}
              draggable={false}
              onClick={handleImageClick}
              className="w-full h-auto block"
            />
          </div>
        </div>

        {/* Subtle Interaction Hint */}
        <div className="px-4 py-2 border-t border-slate-200 dark:border-tan-400/20 bg-white/95 dark:bg-racing-950/95 text-xs text-slate-600 dark:text-tan-200/80 flex items-center justify-between gap-3 shrink-0">
          <span className="hidden sm:inline">
            Click diagram to zoom · Drag to pan · Press Esc or click outside to close
          </span>
          <span className="sm:hidden">
            Tap diagram or pinch to zoom · Swipe to pan
          </span>
          <a
            href="/architecture.svg"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden font-semibold text-racing-700 dark:text-tan-300"
          >
            Open SVG ↗
          </a>
        </div>
      </dialog>
    </figure>
  );
}
