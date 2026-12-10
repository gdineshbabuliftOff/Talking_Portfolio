/** Deterministic PRNG so geometry is stable across renders (and pure for React). */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const palette = {
  void: "#07080D",
  navy: "#0B1020",
  electric: "#4F8CFF",
  cyan: "#38D9F9",
  violet: "#925CFF",
  snow: "#F5F7FA",
} as const;

/** Window-level pointer in normalized device coordinates; the HTML overlay sits above the canvas. */
export const pointerState = { x: 0, y: 0 };
let pointerBound = false;
export function bindPointer() {
  if (pointerBound || typeof window === "undefined") return;
  pointerBound = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      pointerState.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
}
