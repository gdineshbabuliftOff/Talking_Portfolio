"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useCallback, useMemo, useRef, useState } from "react";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { allTech, techGroups } from "@/data/expertise";
import { useGpuTier, useInView, usePrefersReducedMotion } from "@/hooks/useDevice";

const TechUniverseScene = dynamic(() => import("@/three/scenes/TechUniverseScene"), {
  ssr: false,
  loading: () => <SceneLoading />,
});

function SceneLoading() {
  return (
    <div className="grid h-full place-items-center font-mono text-xs tracking-[0.2em] text-dim">
      INITIALISING UNIVERSE…
    </div>
  );
}

const byId = new Map(allTech.map((t) => [t.id, t]));

/** Ids connected to `id` in either direction. */
function relatedTo(id: string | null) {
  const set = new Set<string>();
  if (!id) return set;
  const item = byId.get(id);
  item?.links?.forEach((l) => set.add(l));
  allTech.forEach((t) => t.links?.includes(id) && set.add(t.id));
  return set;
}

export function TechUniverse() {
  const [selected, setSelected] = useState<string | null>("rag");
  const [hovered, setHovered] = useState<string | null>(null);
  const tier = useGpuTier();
  const reduced = usePrefersReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sceneRef);

  const active = hovered ?? selected;
  const related = useMemo(() => relatedTo(active), [active]);
  const detail = selected ? byId.get(selected) : null;
  const detailGroup = detail ? techGroups.find((g) => g.id === detail.groupId) : null;
  const onHover = useCallback((id: string | null) => setHovered(id), []);
  const onSelect = useCallback((id: string) => setSelected(id), []);
  const show3d = tier === "high" || tier === "low";

  return (
    <div ref={sceneRef} className="mt-16 grid gap-6 lg:grid-cols-12">
      {/* 3D universe (decorative mirror of the accessible list) */}
      {show3d ? (
        <div className="panel relative h-[420px] overflow-hidden sm:h-[520px] lg:col-span-8 lg:h-[640px]" aria-hidden="true">
          <ErrorBoundary fallback={<SceneLoading />}>
            <TechUniverseScene
              activeId={active}
              related={related}
              onHover={onHover}
              onSelect={onSelect}
              quality={tier}
              animate={!reduced}
              running={inView}
            />
          </ErrorBoundary>
          <p className="pointer-events-none absolute bottom-4 left-5 font-mono text-[0.65rem] tracking-[0.18em] text-dim">
            {tier === "high" ? "DRAG TO ORBIT · CLICK A NODE" : "TAP A NODE OR USE THE LIST"}
          </p>
        </div>
      ) : null}

      <div className={`flex flex-col gap-6 ${show3d ? "lg:col-span-4" : "lg:col-span-12"}`}>
        {/* Detail panel */}
        <div className="panel min-h-[220px] p-6" aria-live="polite">
          <AnimatePresence mode="wait">
            {detail && detailGroup ? (
              <motion.div
                key={detail.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="eyebrow" style={{ color: detailGroup.color }}>
                  {detailGroup.title}
                </p>
                <h3 className="mt-3 text-3xl display">{detail.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-mist">{detail.detail}</p>
                {detail.links?.length ? (
                  <div className="mt-5">
                    <p className="font-mono text-[0.65rem] tracking-[0.18em] text-dim">CONNECTS TO</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {detail.links.map((l) => {
                        const t = byId.get(l);
                        return t ? (
                          <button key={l} type="button" onClick={() => setSelected(l)} className="chip transition-colors hover:border-cyan hover:text-snow">
                            {t.name}
                          </button>
                        ) : null;
                      })}
                    </div>
                  </div>
                ) : null}
              </motion.div>
            ) : (
              <p className="text-sm text-mist">Select a technology to learn how I use it.</p>
            )}
          </AnimatePresence>
        </div>

        {/* Accessible list — always available, the only view without WebGL */}
        <div className={`grid gap-5 ${show3d ? "" : "sm:grid-cols-2 lg:grid-cols-5"}`}>
          {techGroups.map((g) => (
            <fieldset key={g.id}>
              <legend className="mb-2 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-mist">
                <span className="size-1.5 rounded-full" style={{ background: g.color }} aria-hidden="true" />
                {g.title}
              </legend>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((item) => {
                  const isSel = selected === item.id;
                  const isRel = related.has(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSel}
                      onClick={() => setSelected(item.id)}
                      onMouseEnter={() => setHovered(item.id)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(item.id)}
                      onBlur={() => setHovered(null)}
                      className={`rounded-full border px-3 py-1.5 text-[0.8rem] transition-colors duration-200 ${
                        isSel
                          ? "border-transparent text-void"
                          : isRel
                            ? "border-cyan/60 text-snow"
                            : "border-line text-mist hover:text-snow"
                      }`}
                      style={isSel ? { background: g.color } : undefined}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </div>
    </div>
  );
}
