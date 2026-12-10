import type { Project } from "@/types";

/**
 * Abstract, hand-drawn interface illustrations. Client work is confidential, so these
 * represent the kind of product — they are clearly labelled and are not screenshots.
 */
export function ProjectVisual({ project }: { project: Project }) {
  const c = project.accent;
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.1rem] bg-[#0A0F1E]">
      <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(70% 60% at 70% 20%, ${c}33, transparent 70%)` }} />
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgb(245_247_250/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(245_247_250/0.05)_1px,transparent_1px)] [background-size:32px_32px]" />
      <svg viewBox="0 0 640 420" className="relative h-full w-full" role="img" aria-label={`Illustration representing ${project.name}`}>
        {project.visual === "commerce" && <Commerce c={c} />}
        {project.visual === "conversation" && <Conversation c={c} />}
        {project.visual === "dashboard" && <Dashboard c={c} />}
        {project.visual === "builder" && <Builder c={c} />}
      </svg>
      <span className="absolute bottom-3 right-4 font-mono text-[0.6rem] tracking-[0.18em] text-dim">ILLUSTRATION · NOT A SCREENSHOT</span>
    </div>
  );
}

const line = "rgb(245 247 250 / 0.14)";
const soft = "rgb(245 247 250 / 0.06)";

function Commerce({ c }: { c: string }) {
  return (
    <g>
      {/* Browser */}
      <rect x="40" y="50" width="400" height="300" rx="14" fill="#0E1528" stroke={line} />
      <circle cx="62" cy="70" r="4" fill={line} />
      <circle cx="76" cy="70" r="4" fill={line} />
      <circle cx="90" cy="70" r="4" fill={line} />
      <rect x="60" y="100" width="170" height="14" rx="7" fill={soft} />
      <rect x="60" y="124" width="120" height="10" rx="5" fill={soft} />
      {Array.from({ length: 3 }).map((_, i) => (
        <g key={i} transform={`translate(${60 + i * 125} 160)`}>
          <rect width="110" height="120" rx="10" fill={soft} stroke={line} />
          <rect x="12" y="12" width="86" height="56" rx="6" fill={i === 1 ? c : "rgb(245 247 250 / 0.08)"} opacity={i === 1 ? 0.55 : 1} />
          <rect x="12" y="80" width="60" height="8" rx="4" fill={line} />
          <rect x="12" y="96" width="40" height="8" rx="4" fill={soft} />
        </g>
      ))}
      {/* Phone with booking slots */}
      <rect x="440" y="90" width="160" height="300" rx="26" fill="#0B1020" stroke={c} strokeOpacity="0.6" />
      <rect x="490" y="102" width="60" height="8" rx="4" fill={line} />
      <rect x="458" y="128" width="124" height="12" rx="6" fill={soft} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={458 + (i % 3) * 42} y={156 + Math.floor(i / 3) * 34} width="36" height="26" rx="6" fill={i === 5 ? c : soft} stroke={line} />
      ))}
      <rect x="458" y="300" width="124" height="34" rx="17" fill={c} />
    </g>
  );
}

function Conversation({ c }: { c: string }) {
  const bubbles = [
    { x: 70, y: 70, w: 220, me: false },
    { x: 330, y: 130, w: 240, me: true },
    { x: 70, y: 190, w: 260, me: false },
    { x: 380, y: 250, w: 190, me: true },
  ];
  return (
    <g>
      {bubbles.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={b.w} height="44" rx="16" fill={b.me ? c : soft} fillOpacity={b.me ? 0.35 : 1} stroke={b.me ? c : line} />
          <rect x={b.x + 16} y={b.y + 13} width={b.w * 0.6} height="7" rx="3.5" fill={line} />
          <rect x={b.x + 16} y={b.y + 25} width={b.w * 0.35} height="7" rx="3.5" fill={soft} />
        </g>
      ))}
      {/* Voice waveform */}
      <g transform="translate(70 330)">
        {Array.from({ length: 56 }).map((_, i) => {
          const h = 6 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 46;
          return <rect key={i} x={i * 9} y={-h / 2} width="4" height={h} rx="2" fill={c} opacity={0.35 + (i % 7) / 12} />;
        })}
      </g>
    </g>
  );
}

function Dashboard({ c }: { c: string }) {
  return (
    <g>
      <rect x="40" y="40" width="560" height="340" rx="14" fill="#0E1528" stroke={line} />
      <rect x="40" y="40" width="120" height="340" rx="14" fill={soft} />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x="60" y={80 + i * 34} width={i === 1 ? 80 : 64} height="10" rx="5" fill={i === 1 ? c : line} />
      ))}
      {Array.from({ length: 3 }).map((_, i) => (
        <g key={i} transform={`translate(${184 + i * 136} 66)`}>
          <rect width="122" height="74" rx="10" fill={soft} stroke={line} />
          <rect x="14" y="16" width="50" height="8" rx="4" fill={line} />
          <rect x="14" y="36" width="70" height="20" rx="5" fill={i === 0 ? c : "rgb(245 247 250 / 0.12)"} opacity="0.7" />
        </g>
      ))}
      <rect x="184" y="160" width="394" height="196" rx="10" fill={soft} stroke={line} />
      {Array.from({ length: 14 }).map((_, i) => {
        const h = 30 + Math.abs(Math.sin(i * 0.8)) * 110;
        return <rect key={i} x={204 + i * 26} y={336 - h} width="14" height={h} rx="4" fill={c} opacity={0.25 + (i % 4) * 0.15} />;
      })}
    </g>
  );
}

function Builder({ c }: { c: string }) {
  return (
    <g>
      <rect x="40" y="40" width="110" height="340" rx="12" fill={soft} stroke={line} />
      {Array.from({ length: 5 }).map((_, i) => (
        <rect key={i} x="56" y={60 + i * 62} width="78" height="48" rx="8" fill="none" stroke={line} strokeDasharray="4 4" />
      ))}
      <rect x="170" y="40" width="430" height="340" rx="12" fill="#0E1528" stroke={line} />
      <rect x="190" y="62" width="390" height="90" rx="8" fill={soft} />
      <rect x="210" y="86" width="180" height="16" rx="8" fill={line} />
      <rect x="210" y="112" width="120" height="10" rx="5" fill={soft} />
      <rect x="190" y="168" width="190" height="190" rx="8" fill={soft} />
      <rect x="392" y="168" width="188" height="90" rx="8" fill={c} fillOpacity="0.18" stroke={c} strokeDasharray="6 5" />
      <rect x="392" y="268" width="188" height="90" rx="8" fill={soft} />
      {/* Dragged block + cursor */}
      <g transform="translate(120 222) rotate(-6)">
        <rect width="130" height="64" rx="8" fill={c} fillOpacity="0.85" />
        <rect x="14" y="16" width="70" height="8" rx="4" fill="#07080D" opacity="0.5" />
        <rect x="14" y="32" width="96" height="8" rx="4" fill="#07080D" opacity="0.3" />
      </g>
      <path d="M262 286 l0 26 l7 -7 l6 12 l5 -2 l-6 -12 l10 0 z" fill="#F5F7FA" />
    </g>
  );
}
