"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function subscribeQuery(query: string) {
  return (cb: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", cb);
    return () => mql.removeEventListener("change", cb);
  };
}

const subReduced = subscribeQuery(REDUCED);
const subFine = subscribeQuery(FINE_POINTER);

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subReduced, () => window.matchMedia(REDUCED).matches, () => false);
}

export function useFinePointer() {
  return useSyncExternalStore(subFine, () => window.matchMedia(FINE_POINTER).matches, () => false);
}

let webglCache: boolean | null = null;
function hasWebGL() {
  if (webglCache !== null) return webglCache;
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ?? canvas.getContext("webgl")) as WebGLRenderingContext | null;
    webglCache = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglCache = false;
  }
  return webglCache;
}

/** "pending" during SSR, then "high" | "low" (lighter scene) | "none" (static fallback). */
export type GpuTier = "pending" | "high" | "low" | "none";

function tierSnapshot(): GpuTier {
  if (!hasWebGL()) return "none";
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 8;
  if (cores <= 2 || (nav.deviceMemory !== undefined && nav.deviceMemory < 2)) return "none";
  if (window.innerWidth < 768 || cores <= 4) return "low";
  return "high";
}

const noopSubscribe = () => () => {};

export function useGpuTier(): GpuTier {
  return useSyncExternalStore(noopSubscribe, tierSnapshot, () => "pending");
}

/** True while the element is near/inside the viewport. Used to pause render loops offscreen. */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = "150px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}
