"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  y?: number;
  /** Animate direct children one after another instead of the wrapper. */
  stagger?: number;
};

/** Fades and lifts content in as it enters the viewport. Content is visible without JS. */
export function Reveal({ children, as: Tag = "div", className, delay = 0, y = 40, stagger }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = stagger ? Array.from(el.children) : el;
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.1,
        delay,
        stagger: stagger ?? 0,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, y, stagger]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

type SplitProps = {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  /** Scrub the reveal with scroll instead of playing once. */
  scrub?: boolean;
};

/** Word-by-word masked reveal. Screen readers get the plain sentence. */
export function SplitReveal({ text, as: Tag = "p", className, wordClassName, scrub = false }: SplitProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = el.querySelectorAll("[data-word]");
    const ctx = gsap.context(() => {
      if (scrub) {
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
      } else {
        gsap.from(words, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.035,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      }
    }, el);
    return () => ctx.revert();
  }, [scrub]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span data-word className={`inline-block ${wordClassName ?? ""}`}>
            {word}
            {" "}
          </span>
        </span>
      ))}
    </Tag>
  );
}
