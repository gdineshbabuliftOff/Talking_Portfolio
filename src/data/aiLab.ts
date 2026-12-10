/** AI Lab content: capability tiles and sample questions for the pipeline demo. */

export const labCapabilities = [
  {
    id: "llm-apps",
    title: "LLM-powered applications",
    detail: "Language models as a feature inside a product, not a bolt-on chat box.",
    stage: "inference",
  },
  {
    id: "assistants",
    title: "AI assistants",
    detail: "Conversational agents across text and voice — like Riya on WhatsApp and phone.",
    stage: "response",
  },
  {
    id: "prompting",
    title: "Prompt engineering",
    detail: "System instructions, retrieved context and the question, assembled deliberately.",
    stage: "prompt",
  },
  {
    id: "rag",
    title: "Retrieval-augmented generation",
    detail: "Find the right knowledge first, then let the model answer from it.",
    stage: "retrieval",
  },
  {
    id: "workflows",
    title: "AI workflows",
    detail: "Chaining steps — parse, retrieve, generate, validate — with fallbacks between them.",
    stage: "input",
  },
  {
    id: "automation",
    title: "Intelligent automation",
    detail: "Webhooks and APIs that let AI act on real systems, monitored for latency and errors.",
    stage: "response",
  },
] as const;

export type PipelineStageId = "input" | "retrieval" | "prompt" | "inference" | "response";

export const pipelineStages: { id: PipelineStageId; label: string; caption: string }[] = [
  { id: "input", label: "Input", caption: "Normalize & tokenize the question" },
  { id: "retrieval", label: "Retrieval", caption: "Score knowledge chunks for relevance" },
  { id: "prompt", label: "Prompt", caption: "Assemble instructions + context" },
  { id: "inference", label: "Inference", caption: "Model generates an answer" },
  { id: "response", label: "Response", caption: "Ground, cite and return" },
];

export const sampleQuestions = [
  "What AI work has Dinesh shipped?",
  "Which cloud services does he deploy on?",
  "How did he build SkinLaundry's backend?",
  "What databases has he worked with?",
];
