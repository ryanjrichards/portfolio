"use client";

import { useState, useEffect, useId, useRef, useCallback } from "react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Insights", href: "#insights" },
];

const SCROLLSPY_IDS = [
  "about",
  "experience",
  "skills",
  "certifications",
  "insights",
  "faq",
  "contact",
];

let cachedDisplayTransitionSupport: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit(): boolean {
  return Boolean(
    typeof window !== "undefined" &&
      window.CSS?.supports?.("overlay", "auto") &&
      canTransitionDisplay()
  );
}

function supportsNativePopover(): boolean {
  return Boolean(
    typeof HTMLElement !== "undefined" && Object.hasOwn(HTMLElement.prototype, "popover")
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const rawId = useId();
  const menuId = `site-menu-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const sentinelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(
    async ({ returnFocus = false, immediate = false }: { returnFocus?: boolean; immediate?: boolean } = {}) => {
      const menu = menuRef.current;
      if (!menu) return;

      if (supportsNativePopover()) {
        let isOpen = false;
        try {
          isOpen = menu.matches(":popover-open");
        } catch {
          return;
        }
        if (!isOpen) return;

        if (!immediate && !supportsTopLayerExit()) {
          menu.setAttribute("data-closing", "");
          const animations = menu.getAnimations({ subtree: true });
          if (animations.length > 0) {
            await Promise.race([
              Promise.allSettled(animations.map((a) => a.finished)),
              new Promise((resolve) => setTimeout(resolve, 400)),
            ]);
          }
          if (!menu.hasAttribute("data-closing")) return;
          menu.removeAttribute("data-closing");
        }

        try {
          menu.hidePopover();
        } catch {
          // Ignore if already closed or popover attribute was removed
        }
      } else {
        menu.removeAttribute("data-popover-open");
        setMenuOpen(false);
      }

      if (returnFocus) {
        triggerRef.current?.focus();
      }
    },
    []
  );

  // Scrolled elevation via IntersectionObserver sentinel (no continuous scroll listener)
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isAtTop = entry.isIntersecting;
        setScrolled(!isAtTop);
        if (isAtTop) {
          setActiveSection("");
        }
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Scroll progress bar fallback only when CSS Scroll-Driven Animations are unsupported
  useEffect(() => {
    if (
      CSS.supports("animation-timeline", "scroll()") ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }

    const updateProgress = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // Scrollspy via single shared IntersectionObserver (includes #contact to clear #insights)
  useEffect(() => {
    const sections = SCROLLSPY_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Native popover state sync, desktop resize dismissal, and legacy popover fallback
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const nativePopover = supportsNativePopover();
    const mq = window.matchMedia("(min-width: 768px)");

    const syncPopoverMode = (isDesktop: boolean) => {
      if (isDesktop) {
        void closeMenu({ immediate: true });
        menu.removeAttribute("popover");
      } else if (!menu.hasAttribute("popover")) {
        menu.setAttribute("popover", "auto");
      }
    };

    syncPopoverMode(mq.matches);

    const onMediaChange = (event: MediaQueryListEvent) => {
      syncPopoverMode(event.matches);
    };
    mq.addEventListener("change", onMediaChange);

    if (nativePopover) {
      const onToggle = (event: Event) => {
        const toggleEvent = event as ToggleEvent;
        if (toggleEvent.newState === "open") {
          menu.removeAttribute("data-closing");
        }
        setMenuOpen(toggleEvent.newState === "open");
      };
      menu.addEventListener("toggle", onToggle);
      return () => {
        mq.removeEventListener("change", onMediaChange);
        menu.removeEventListener("toggle", onToggle);
      };
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.getAttribute("data-popover-open") === "true") {
        void closeMenu({ returnFocus: true });
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (
        target &&
        menu.getAttribute("data-popover-open") === "true" &&
        !menu.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        void closeMenu();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      mq.removeEventListener("change", onMediaChange);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [closeMenu]);

  const handleTriggerClick = () => {
    if (supportsNativePopover()) return;
    const menu = menuRef.current;
    if (!menu) return;
    const nextOpen = menu.getAttribute("data-popover-open") !== "true";
    if (nextOpen) {
      menu.setAttribute("data-popover-open", "true");
    } else {
      menu.removeAttribute("data-popover-open");
    }
    setMenuOpen(nextOpen);
  };

  const handleLinkClick = () => {
    void closeMenu({ returnFocus: false });
  };

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-10 w-px"
      />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-tan-50/90 dark:bg-racing-950/90 backdrop-blur-md border-b border-tan-200/80 dark:border-tan-400/20 shadow-md shadow-racing-950/5 dark:shadow-black/30"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Razor-thin 2px saddle-tan scroll progress bar */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="scroll-progress-bar absolute top-0 left-0 w-full h-[2px] bg-tan-400"
        />

        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <a
            href="#"
            className={`font-display text-xl font-semibold tracking-tight transition-colors ${
              scrolled
                ? "text-racing-900 dark:text-tan-50"
                : "text-tan-50 hover:text-tan-200"
            }`}
          >
            Ryan J. Richards
          </a>

          <div className="flex items-center gap-3 md:gap-6">
            <ThemeToggle
              className={`p-2 min-w-10 min-h-10 inline-flex items-center justify-center rounded transition-colors cursor-pointer ${
                scrolled
                  ? "text-tan-700 dark:text-tan-300 hover:text-racing-900 dark:hover:text-white"
                  : "text-tan-200 hover:text-white"
              }`}
            />

            <nav aria-label="Primary" className="flex items-center">
              <button
                ref={triggerRef}
                type="button"
                popoverTarget={menuId}
                popoverTargetAction="toggle"
                aria-controls={menuId}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={handleTriggerClick}
                className={`nav-menu-trigger md:hidden p-2 min-w-10 min-h-10 inline-flex items-center justify-center rounded transition-colors cursor-pointer ${
                  scrolled ? "text-racing-800 dark:text-tan-200" : "text-tan-100"
                }`}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {menuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>

              <ul
                id={menuId}
                ref={menuRef}
                popover="auto"
                className={`site-menu flex-col gap-3 md:flex-row md:items-center md:gap-7 max-md:rounded-xl max-md:border max-md:p-5 max-md:backdrop-blur-md max-md:shadow-2xl max-md:shadow-black/25 ${
                  scrolled
                    ? "max-md:bg-tan-50/95 max-md:dark:bg-racing-950/95 max-md:border-tan-200 max-md:dark:border-tan-400/20"
                    : "max-md:bg-racing-950/95 max-md:border-tan-400/20"
                }`}
              >
                <li className="md:hidden flex items-center justify-between pb-2 mb-1 border-b border-tan-400/20">
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-500 dark:text-tan-300">
                    Navigation
                  </span>
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => void closeMenu({ returnFocus: true })}
                    className={`p-1.5 rounded transition-colors cursor-pointer ${
                      scrolled
                        ? "text-racing-800/80 hover:text-racing-950 dark:text-tan-200/80 dark:hover:text-white"
                        : "text-tan-200/80 hover:text-white"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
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
                </li>
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.slice(1);
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={handleLinkClick}
                        aria-current={isActive ? "true" : undefined}
                        className={`block py-1 text-[15px] font-medium transition-colors ${
                          scrolled
                            ? isActive
                              ? "text-tan-700 dark:text-tan-300"
                              : "text-racing-800/80 dark:text-tan-100/80 hover:text-racing-950 dark:hover:text-white"
                            : isActive
                              ? "text-tan-300"
                              : "text-tan-100/85 hover:text-white"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
                <li className="pt-1 md:pt-0">
                  <a
                    href="#contact"
                    onClick={handleLinkClick}
                    className="inline-block w-full md:w-auto text-center text-[15px] font-semibold px-4 py-2 rounded bg-tan-400 text-racing-950 hover:bg-tan-300 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
