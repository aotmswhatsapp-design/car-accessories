"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-triggered reveal. Flips a boolean once — every frame of motion itself
 * stays in CSS (`animate-rise` + per-item animation-delay).
 *
 * Markup stays visible until the observer is actually armed, so a failed
 * hydration or missing IntersectionObserver never leaves the section blank.
 */
export function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  // Reduced motion (and environments without IntersectionObserver) start fully
  // revealed, so the observer effect below only has to run for the animated case.
  const [state, setState] = useState(() => {
    const reduced =
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    return { ready: reduced, shown: reduced };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen (reload mid-page): reveal in the same commit, no flash.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      setState({ ready: true, shown: true });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState({ ready: true, shown: true });
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );

    setState({ ready: true, shown: false });
    observer.observe(el);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, reveal: !state.ready || state.shown };
}