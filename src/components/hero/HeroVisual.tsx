"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { useGpuTier, useInView, usePrefersReducedMotion } from "@/hooks/useDevice";
import { HeroFallback } from "./HeroFallback";

const HeroScene = dynamic(() => import("@/three/scenes/HeroScene"), { ssr: false });

/** Chooses the WebGL scene (full or lite) or the static fallback, and pauses rendering offscreen. */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const tier = useGpuTier();
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, "0px");

  return (
    <div ref={ref} className="absolute inset-0">
      {tier === "none" ? <HeroFallback /> : null}
      {tier === "high" || tier === "low" ? (
        <div role="img" aria-label="An animated 3D neural core: a glowing crystal surrounded by a network of signals and drifting particles." className="absolute inset-0">
          <ErrorBoundary fallback={<HeroFallback />}>
            <HeroScene quality={tier} active={inView} animate={!reduced} />
          </ErrorBoundary>
        </div>
      ) : null}
    </div>
  );
}
