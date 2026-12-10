"use client";

import { Play, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { pipelineStages, sampleQuestions, type PipelineStageId } from "@/data/aiLab";
import {
  buildKnowledge,
  buildPrompt,
  retrieve,
  simulatedGenerator,
  tokenize,
  type Generator,
  type ScoredChunk,
} from "@/lib/ai-lab/pipeline";

type Run = {
  tokens: string[];
  context: ScoredChunk[];
  prompt: string;
  answer: string;
  shown: string;
};

const empty: Run = { tokens: [], context: [], prompt: "", answer: "", shown: "" };

export function PipelineConsole({ highlight, generator = simulatedGenerator }: { highlight: PipelineStageId | null; generator?: Generator }) {
  const knowledge = useMemo(() => buildKnowledge(), []);
  const [question, setQuestion] = useState(sampleQuestions[0]);
  const [stage, setStage] = useState<number>(-1);
  const [run, setRun] = useState<Run>(empty);
  const [busy, setBusy] = useState(false);
  const runId = useRef(0);

  useEffect(() => () => void (runId.current += 1), []);

  async function execute(q: string) {
    const trimmed = q.trim().slice(0, 200);
    if (!trimmed) return;
    const id = ++runId.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
    const alive = () => id === runId.current;

    setBusy(true);
    setRun(empty);

    setStage(0);
    const tokens = tokenize(trimmed);
    await wait(450);
    if (!alive()) return;
    setRun((r) => ({ ...r, tokens }));

    setStage(1);
    await wait(650);
    const context = retrieve(tokens, knowledge, 3);
    if (!alive()) return;
    setRun((r) => ({ ...r, context }));

    setStage(2);
    await wait(550);
    const prompt = buildPrompt(trimmed, context);
    if (!alive()) return;
    setRun((r) => ({ ...r, prompt }));

    setStage(3);
    let answer: string;
    try {
      answer = await generator.generate({ question: trimmed, prompt, context, tokens });
    } catch {
      answer = "The generator failed. A production pipeline would fall back to a safe default reply here.";
    }
    if (!alive()) return;
    setRun((r) => ({ ...r, answer }));

    // Stream words to mimic token-by-token output.
    const words = answer.split(" ");
    for (let i = 1; i <= words.length; i++) {
      if (!alive()) return;
      setRun((r) => ({ ...r, shown: words.slice(0, i).join(" ") }));
      await wait(28);
    }
    setStage(4);
    setBusy(false);
  }

  const lit = (i: number) => stage >= i;

  return (
    <div className="panel overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.15em] text-mist">
          <span className="size-2 rounded-full bg-cyan" aria-hidden="true" />
          RAG PIPELINE · LIVE IN YOUR BROWSER
        </div>
        <span className="rounded-full border border-violet/50 bg-violet/10 px-3 py-1 font-mono text-[0.62rem] tracking-[0.12em] text-[#C9B8FF]">
          {generator.simulated ? "SIMULATED INFERENCE — NO LLM IS CALLED" : generator.label.toUpperCase()}
        </span>
      </div>

      {/* Input */}
      <form
        className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void execute(question);
        }}
      >
        <label htmlFor="lab-q" className="sr-only">Ask about my work</label>
        <input
          id="lab-q"
          value={question}
          maxLength={200}
          onChange={(e) => setQuestion(e.target.value)}
          className="min-w-0 flex-1 rounded-xl border border-line bg-void/60 px-4 py-3 font-mono text-sm text-snow placeholder:text-dim focus:border-cyan focus:outline-none"
          placeholder="Ask about my projects, stack or AI work…"
        />
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-snow px-5 py-3 text-sm font-medium text-void transition-colors hover:bg-cyan disabled:opacity-50"
        >
          {busy ? <RotateCcw className="size-4 animate-spin" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          {busy ? "Running" : "Run pipeline"}
        </button>
      </form>
      <div className="flex flex-wrap gap-2 border-b border-line px-5 py-3">
        {sampleQuestions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => {
              setQuestion(q);
              void execute(q);
            }}
            className="chip transition-colors hover:border-cyan hover:text-snow"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Stage rail */}
      <ol className="grid grid-cols-5 border-b border-line" aria-label="Pipeline stages">
        {pipelineStages.map((s, i) => (
          <li
            key={s.id}
            aria-current={stage === i ? "step" : undefined}
            className={`relative px-2 py-4 text-center transition-colors duration-500 sm:px-3 ${
              highlight === s.id ? "bg-cyan/[0.07]" : ""
            } ${i > 0 ? "border-l border-line" : ""}`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-electric to-cyan transition-transform duration-700 ${lit(i) ? "scale-x-100" : "scale-x-0"}`}
            />
            <span className={`block font-mono text-[0.6rem] ${lit(i) ? "text-cyan" : "text-dim"}`}>0{i + 1}</span>
            <span className={`mt-1 block text-xs font-medium sm:text-sm ${lit(i) ? "text-snow" : "text-mist"}`}>{s.label}</span>
            <span className="mt-1 hidden text-[0.68rem] leading-snug text-dim lg:block">{s.caption}</span>
          </li>
        ))}
      </ol>

      {/* Outputs */}
      <div className="grid gap-px bg-line md:grid-cols-2" aria-live="polite">
        <Pane title="01 · Tokens">
          {run.tokens.length ? (
            <div className="flex flex-wrap gap-1.5">
              {run.tokens.map((t, i) => (
                <span key={`${t}-${i}`} className="rounded-md bg-electric/15 px-2 py-0.5 font-mono text-xs text-[#9DBCFF]">
                  {t}
                </span>
              ))}
            </div>
          ) : (
            <Idle />
          )}
        </Pane>
        <Pane title="02 · Retrieved context">
          {stage >= 1 && run.context.length ? (
            <ol className="space-y-2">
              {run.context.map((c, i) => (
                <li key={c.id} className="rounded-lg border border-line p-2.5">
                  <div className="flex justify-between font-mono text-[0.62rem] text-dim">
                    <span>[{i + 1}] {c.source}</span>
                    <span className="text-cyan">score {c.score}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-mist">{c.text}</p>
                </li>
              ))}
            </ol>
          ) : stage >= 1 && run.prompt ? (
            <p className="text-xs text-mist">No matching context.</p>
          ) : (
            <Idle />
          )}
        </Pane>
        <Pane title="03 · Constructed prompt">
          {run.prompt ? (
            <pre className="max-h-48 overflow-auto whitespace-pre-wrap font-mono text-[0.68rem] leading-relaxed text-mist">{run.prompt}</pre>
          ) : (
            <Idle />
          )}
        </Pane>
        <Pane title="04 · Response">
          {run.shown ? (
            <p className="text-sm leading-relaxed text-snow">
              {run.shown}
              {stage < 4 ? <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 bg-cyan animate-blink" aria-hidden="true" /> : null}
            </p>
          ) : (
            <Idle />
          )}
        </Pane>
      </div>
    </div>
  );
}

function Pane({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-[150px] bg-navy/95 p-5">
      <p className="mb-3 font-mono text-[0.62rem] tracking-[0.15em] text-dim">{title.toUpperCase()}</p>
      {children}
    </div>
  );
}

function Idle() {
  return <p className="font-mono text-xs text-dim">— waiting for a run</p>;
}
