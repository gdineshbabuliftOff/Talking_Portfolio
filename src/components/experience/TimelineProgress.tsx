"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Vertical line that fills as the timeline scrolls past, and lights up each chapter's marker. */
export function TimelineProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = ref.current;
    const list = line?.parentElement;
    if (!line || !list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: reduced ? 1 : 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: reduced ? false : 0.4 } },
      );
      list.querySelectorAll<HTMLElement>("[data-marker]").forEach((m) => {
        gsap.to(m, {
          scrollTrigger: {
            trigger: m,
            start: "top 60%",
            toggleClass: { targets: m, className: "is-lit" },
          },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute left-[7px] top-0 h-full w-px origin-top bg-gradient-to-b from-cyan via-electric to-violet md:left-[calc(25%+7px)]"
    />
  );
}
