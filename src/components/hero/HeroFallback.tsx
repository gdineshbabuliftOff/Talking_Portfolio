import { mulberry32 } from "@/three/utils";

/** Static, GPU-free stand-in for the hero scene: a glowing core and a neural mesh in SVG. */
export function HeroFallback() {
  const rand = mulberry32(11);
  const nodes = Array.from({ length: 34 }, (_, i) => {
    const a = (i / 34) * Math.PI * 2;
    const r = 120 + rand() * 90;
    return { x: 300 + Math.cos(a) * r, y: 300 + Math.sin(a) * r * 0.9 };
  });
  const edges = nodes.flatMap((n, i) => [
    [n, nodes[(i + 1) % nodes.length]],
    [n, nodes[(i + 5) % nodes.length]],
  ]);

  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[8vw]">
      <svg viewBox="0 0 600 600" className="h-[80vmin] w-[80vmin] opacity-80">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38D9F9" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#4F8CFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#925CFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="150" fill="url(#core)" />
        <ellipse cx="300" cy="300" rx="235" ry="70" fill="none" stroke="#4F8CFF" strokeOpacity="0.4" transform="rotate(-18 300 300)" />
        <ellipse cx="300" cy="300" rx="260" ry="90" fill="none" stroke="#925CFF" strokeOpacity="0.3" transform="rotate(24 300 300)" />
        {edges.map(([a, b], i) => (
          <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#38D9F9" strokeOpacity="0.14" />
        ))}
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r="2" fill="#F5F7FA" fillOpacity="0.8" />
        ))}
      </svg>
    </div>
  );
}
