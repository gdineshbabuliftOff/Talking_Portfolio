/**
 * A small, real retrieval pipeline over this portfolio's own content.
 *
 * - Tokenization, retrieval (TF-IDF scoring) and prompt construction are real and run in the browser.
 * - Generation is SIMULATED by default: an extractive summarizer picks the most relevant sentences.
 *   To use a real LLM, implement `Generator` against a server route (keep API keys on the server)
 *   and pass it to `runPipeline` — see README "AI Lab integration".
 */
import { roles } from "@/data/experience";
import { allTech } from "@/data/expertise";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export interface Chunk {
  id: string;
  source: string;
  text: string;
}

export interface ScoredChunk extends Chunk {
  score: number;
}

export interface Generator {
  label: string;
  simulated: boolean;
  generate(input: { question: string; prompt: string; context: ScoredChunk[]; tokens: string[] }): Promise<string>;
}

const STOP = new Set(
  "a an the and or of to in on for with by at from is are was were be been has have had do does did what which who whom how why when where his her he she it its this that these those i me my you your about into than then there their them they as can could would should will just also any all".split(
    " ",
  ),
);

export function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+#\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[.-]+|[.-]+$/g, ""))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

/** Knowledge base built from the same data files that render the site. */
export function buildKnowledge(): Chunk[] {
  const chunks: Chunk[] = [];
  chunks.push({ id: "profile", source: "Profile", text: `${profile.name} is a ${profile.title} in ${profile.location}. ${profile.positioning}` });
  for (const role of roles) {
    chunks.push({ id: `role-${role.company}`, source: role.company, text: `${role.role} at ${role.company} since ${role.start}. ${role.overview}` });
    role.chapters.forEach((ch, i) =>
      chunks.push({ id: `chapter-${i}`, source: `${role.company} · ${ch.discipline}`, text: `${ch.points.join(" ")} Stack: ${ch.stack.join(", ")}.` }),
    );
  }
  for (const p of projects) {
    chunks.push({ id: `project-${p.slug}`, source: p.name, text: `${p.name} (${p.category}). ${p.overview} Technologies: ${p.technologies.join(", ")}.` });
    p.challenges.forEach((c, i) => chunks.push({ id: `project-${p.slug}-${i}`, source: p.name, text: `${c.challenge} ${c.solution}` }));
  }
  for (const t of allTech) chunks.push({ id: `tech-${t.id}`, source: `Skill · ${t.name}`, text: `${t.name}: ${t.detail}` });
  return chunks;
}

export function retrieve(tokens: string[], chunks: Chunk[], k = 3): ScoredChunk[] {
  const docs = chunks.map((c) => tokenize(`${c.source} ${c.text}`));
  const df = new Map<string, number>();
  docs.forEach((d) => new Set(d).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));
  const n = chunks.length;
  return chunks
    .map((c, i) => {
      const doc = docs[i];
      let score = 0;
      for (const q of new Set(tokens)) {
        const tf = doc.filter((t) => t === q || (q.length > 3 && t.startsWith(q))).length;
        if (!tf) continue;
        const idf = Math.log(1 + n / (df.get(q) ?? 1));
        score += (tf / (tf + 1.2)) * idf;
      }
      return { ...c, score: Number(score.toFixed(3)) };
    })
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

export function buildPrompt(question: string, context: ScoredChunk[]) {
  const ctx = context.map((c, i) => `[${i + 1}] (${c.source}) ${c.text}`).join("\n");
  return [
    `SYSTEM: You answer questions about ${profile.name}'s professional work.`,
    "Use ONLY the numbered context. Cite sources like [1]. If the context is not enough, say so.",
    "",
    "CONTEXT:",
    ctx || "(no relevant context found)",
    "",
    `QUESTION: ${question}`,
  ].join("\n");
}

/** Default generator: extractive, deterministic, no network. Clearly labelled as simulated in the UI. */
export const simulatedGenerator: Generator = {
  label: "Simulated (extractive, no LLM call)",
  simulated: true,
  async generate({ context, tokens }) {
    if (!context.length) return "I couldn't find anything about that in this portfolio's knowledge base. Try asking about projects, AI work, cloud or databases.";
    const q = new Set(tokens);
    const sentences = context.flatMap((c, i) =>
      c.text
        .split(/(?<=\.)\s+/)
        .map((s) => ({ s: s.trim(), cite: i + 1, hits: tokenize(s).filter((t) => q.has(t)).length })),
    );
    const best = sentences
      .filter((x) => x.s.length > 20)
      .sort((a, b) => b.hits - a.hits)
      .slice(0, 3)
      .map((x) => `${x.s.replace(/\.$/, "")} [${x.cite}].`);
    return best.join(" ");
  },
};
