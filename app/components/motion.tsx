"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";

/** Height of the sticky header, matching --nav in globals.css. */
const NAV = 64;
const REDUCED = "(prefers-reduced-motion: reduce)";

/** Feeds scroll position to CSS: --shift for parallax, --pan for the canvas gallery. Also reveals sections. */
function paint() {
  if (window.matchMedia(REDUCED).matches) return;
  const vh = window.innerHeight;

  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    // Measure the parent: the element itself is being moved.
    const box = el.parentElement!.getBoundingClientRect();
    if (box.bottom < -200 || box.top > vh + 200) return;
    const offset = (box.top + box.height / 2 - vh / 2) / vh;
    el.style.setProperty("--shift", `${offset * Number(el.dataset.parallax)}px`);
  });

  document.querySelectorAll<HTMLElement>("[data-pan]").forEach((el) => {
    const box = el.getBoundingClientRect();
    const pan = (NAV - box.top) / (box.height - (vh - NAV));
    el.style.setProperty("--pan", String(Math.min(1, Math.max(0, pan))));
  });

  // Also catches anything an anchor jump skipped past.
  document.querySelectorAll<HTMLElement>('[data-state="hidden"]').forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.9) el.dataset.state = "shown";
  });
}

/**
 * Render inside the page, not the layout: its effect then runs only once the
 * page has hydrated, so these DOM writes can't cause a hydration mismatch.
 */
export function ScrollEffects() {
  useLenis(paint);

  useEffect(() => {
    // Hidden only from here, so the page stays readable without JavaScript.
    if (!window.matchMedia(REDUCED).matches) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) el.dataset.state = "hidden";
      });
    }
    paint();
    window.addEventListener("resize", paint);

    return () => {
      window.removeEventListener("resize", paint);
      document
        .querySelectorAll<HTMLElement>('[data-state="hidden"]')
        .forEach((el) => delete el.dataset.state);
    };
  }, []);

  return null;
}

export function Motion({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.09, anchors: true, respectReducedMotion: true }}>
      {children}
    </ReactLenis>
  );
}
