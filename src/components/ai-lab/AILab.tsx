"use client";

import { useState } from "react";
import { labCapabilities, type PipelineStageId } from "@/data/aiLab";
import { PipelineConsole } from "./PipelineConsole";

/** Capability tiles on the left light up the pipeline stage they rely on. */
export function AILab() {
  const [hover, setHover] = useState<PipelineStageId | null>(null);

  return (
    <div className="mt-16 grid gap-6 md:mt-20 lg:grid-cols-12">
      <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
        {labCapabilities.map((c, i) => (
          <li key={c.id}>
            <div
              tabIndex={0}
              onMouseEnter={() => setHover(c.stage)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(c.stage)}
              onBlur={() => setHover(null)}
              className="group h-full rounded-xl border border-line p-4 transition-colors hover:border-violet/60 hover:bg-violet/[0.05] focus-visible:border-violet/60"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-medium tracking-tight">{c.title}</h3>
                <span className="font-mono text-[0.6rem] text-dim">L{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-mist">{c.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="lg:col-span-8">
        <PipelineConsole highlight={hover} />
        <p className="mt-4 text-xs leading-relaxed text-dim">
          Tokenizing, retrieval and prompt construction really run here, over this site&apos;s own content. The answer is
          assembled from the retrieved sentences instead of calling a model, so no API keys are exposed. A real LLM can be
          plugged in through a server route — the interface is already in place.
        </p>
      </div>
    </div>
  );
}
