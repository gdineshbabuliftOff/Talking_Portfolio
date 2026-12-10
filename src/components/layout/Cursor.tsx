"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/useDevice";

/** Dot + trailing ring cursor for desktop mice. Grows over interactive elements. */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08 });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    const ringEl = ring.current;
    const dotEl = dot.current;

    const onMove = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const interactive = (e.target as Element | null)?.closest("a, button, [data-cursor='hover'], input, textarea, select, label");
      ringEl.dataset.state = interactive ? "hover" : "idle";
    };
    const onLeave = () => {
      ringEl.style.opacity = "0";
      dotEl.style.opacity = "0";
    };
    const onEnter = () => {
      ringEl.style.opacity = "1";
      dotEl.style.opacity = "1";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]">
      <div ref={dot} className="absolute left-0 top-0 -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-snow mix-blend-difference" />
      <div
        ref={ring}
        data-state="idle"
        className="absolute left-0 top-0 -ml-5 -mt-5 size-10 rounded-full border border-snow/50 mix-blend-difference transition-[width,height,margin,background-color] duration-300 data-[state=hover]:-ml-8 data-[state=hover]:-mt-8 data-[state=hover]:size-16 data-[state=hover]:bg-snow/10"
      />
    </div>
  );
}
