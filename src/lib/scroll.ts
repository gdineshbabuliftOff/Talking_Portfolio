"use client";

import type Lenis from "lenis";

/** Module-level handle to the active Lenis instance (null with reduced motion / before mount). */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

/** Smoothly scrolls to a section id, falling back to native scrolling. Moves focus for keyboard users. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: id === "home" ? 0 : -10, duration: 1.4 });
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

/** Normalized page scroll progress (0..1), read by the 3D scenes without React renders. */
export const scrollState = { progress: 0, velocity: 0 };
