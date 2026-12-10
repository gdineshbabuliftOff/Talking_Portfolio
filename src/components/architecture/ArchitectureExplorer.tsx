"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { archNodes, archPresets } from "@/data/architecture";
import type { ArchNodeId } from "@/types";

const pos: Record<ArchNodeId, [number, number]> = {
  frontend: [50, 8],
  "api-client": [50, 29],
  backend: [50, 50],
  logic: [50, 71],
  database: [50, 92],
  auth: [15, 22],
  cache: [15, 50],
  storage: [15, 78],
  jobs: [85, 22],
  ai: [85, 50],
  external: [85, 78],
};

const edges: [ArchNodeId, ArchNodeId][] = [
  ["frontend", "api-client"],
  ["api-client", "backend"],
  ["backend", "logic"],
  ["logic", "database"],
  ["auth", "backend"],
  ["cache", "backend"],
  ["storage", "backend"],
  ["jobs", "backend"],
  ["ai", "logic"],
  ["external", "logic"],
];

const byId = new Map(archNodes.map((n) => [n.id, n]));

export function ArchitectureExplorer() {
  const [presetId, setPresetId] = useState(archPresets[0].id);
  const [selected, setSelected] = useState<ArchNodeId>("backend");
  const preset = archPresets.find((p) => p.id === presetId) ?? archPresets[0];
  const inPreset = new Set(preset.nodes);
  const node = byId.get(selected)!;

  return (
    <div className="mt-16 md:mt-20">
      <div role="group" aria-label="Architecture examples" className="flex flex-wrap gap-2">
        {archPresets.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === presetId}
            onClick={() => setPresetId(p.id)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              p.id === presetId ? "border-snow bg-snow text-void" : "border-line text-mist hover:text-snow"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <p className="mt-4 max-w-2xl text-sm text-mist" aria-live="polite">{preset.description}</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Diagram (md+) */}
        <div className="panel relative hidden aspect-[4/3] overflow-hidden md:block lg:col-span-8">
          <div aria-hidden="true" className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgb(245_247_250/0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {edges.map(([a, b]) => {
              const live = inPreset.has(a) && inPreset.has(b);
              const focus = live && (a === selected || b === selected);
              const [x1, y1] = pos[a];
              const [x2, y2] = pos[b];
              const d = x1 === x2 ? `M${x1} ${y1} L${x2} ${y2}` : `M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
              return (
                <g key={`${a}-${b}`}>
                  <path d={d} fill="none" stroke="rgb(245 247 250 / 0.08)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  {live ? (
                    <path
                      d={d}
                      fill="none"
                      stroke={focus ? "#38D9F9" : "#4F8CFF"}
                      strokeOpacity={focus ? 1 : 0.55}
                      strokeWidth={focus ? 2 : 1.2}
                      strokeDasharray="6 6"
                      vectorEffect="non-scaling-stroke"
                      className="animate-dash"
                    />
                  ) : null}
                </g>
              );
            })}
          </svg>
          {archNodes.map((n) => {
            const [x, y] = pos[n.id];
            const live = inPreset.has(n.id);
            const isSel = n.id === selected;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setSelected(n.id)}
                aria-pressed={isSel}
                className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-sm font-medium backdrop-blur-md transition-all duration-300 ${
                  isSel
                    ? "border-cyan bg-cyan/15 text-snow shadow-[0_0_40px_-6px_rgb(56_217_249/0.6)]"
                    : live
                      ? n.kind === "core"
                        ? "border-electric/50 bg-navy/90 text-snow hover:border-cyan"
                        : "border-line bg-navy/90 text-snow/90 hover:border-cyan"
                      : "border-line/50 bg-void/80 text-dim"
                }`}
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span className="mr-2 font-mono text-[0.6rem] text-dim">{n.kind === "core" ? "CORE" : "EXT"}</span>
                {n.label}
              </button>
            );
          })}
        </div>

        {/* List (mobile) */}
        <ul className="grid grid-cols-2 gap-2 md:hidden">
          {archNodes.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => setSelected(n.id)}
                aria-pressed={n.id === selected}
                className={`w-full rounded-xl border px-3 py-3 text-left text-sm transition-colors ${
                  n.id === selected ? "border-cyan bg-cyan/10" : inPreset.has(n.id) ? "border-line text-snow" : "border-line/50 text-dim"
                }`}
              >
                <span className="block font-mono text-[0.6rem] text-dim">{n.kind === "core" ? "CORE" : "BRANCH"}</span>
                {n.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Detail */}
        <div className="panel p-6 md:p-8 lg:col-span-4" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="eyebrow">{node.kind === "core" ? "Core layer" : "Branch"}</p>
              <h3 className="mt-3 text-3xl display">{node.label}</h3>
              <p className="mt-6 font-mono text-[0.65rem] tracking-[0.18em] text-dim">RESPONSIBILITY</p>
              <p className="mt-2 leading-relaxed text-snow/90">{node.responsibility}</p>
              <p className="mt-6 font-mono text-[0.65rem] tracking-[0.18em] text-dim">IN PRACTICE</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{node.practice}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
                {node.tools.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
              {!inPreset.has(node.id) ? (
                <p className="mt-6 text-xs text-dim">Not part of the {preset.label} example.</p>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
