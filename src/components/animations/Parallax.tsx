"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

/** Moves its content along the y-axis relative to scroll. `speed` of 0.2 = 20% of the trigger distance. */
export function Parallax({ children, speed = 0.2, className, x = false }: { children: ReactNode; speed?: number; className?: string; x?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        x ? { xPercent: speed * 50 } : { yPercent: speed * 100 },
        {
          ...(x ? { xPercent: -speed * 50 } : { yPercent: -speed * 100 }),
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => ctx.revert();
  }, [speed, x]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
