/**
 * Technology universe. Explanations describe how each technology shows up in my work,
 * based on the resume. No proficiency levels are implied.
 */
import type { TechGroup } from "@/types";

export const coreNode = "Full Stack AI Engineer";

export const techGroups: TechGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    color: "#4F8CFF",
    items: [
      {
        id: "react",
        name: "React",
        detail: "The base of every interface I build, with component-driven architecture, Zustand for client state and TanStack Query for server state.",
        links: ["nextjs", "react-native", "typescript"],
      },
      {
        id: "nextjs",
        name: "Next.js",
        detail: "App Router, SSR/SSG/CSR and Server Actions. Used for SkinLaundry, LiftOffHub and the Blogers.io rendering pipeline.",
        links: ["react", "vercel", "typescript"],
      },
      {
        id: "react-native",
        name: "React Native",
        detail: "iOS and Android apps, including the SkinLaundry iOS business app and the LiftOffHub mobile portal.",
        links: ["react", "typescript"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        detail: "My default language across front end and back end, keeping contracts between clients and APIs explicit.",
        links: ["nestjs", "nodejs", "react"],
      },
      {
        id: "javascript",
        name: "JavaScript",
        detail: "Modern ES6+ JavaScript underneath everything that runs in the browser and on Node.js.",
        links: ["typescript", "nodejs"],
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        detail: "Used to build a reusable, atomic-design component system for LiftOffHub, and on Blogers.io.",
        links: ["react", "nextjs"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    color: "#38D9F9",
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        detail: "Runtime for the backend microservices and serverless endpoints behind production web and mobile apps.",
        links: ["nestjs", "lambda", "rest"],
      },
      {
        id: "nestjs",
        name: "NestJS",
        detail: "Structured, modular services — used for the SkinLaundry backend microservices.",
        links: ["nodejs", "postgresql", "microservices"],
      },
      {
        id: "python",
        name: "Python",
        detail: "Django and FastAPI services. Riya's conversational backend is written in Python with Django.",
        links: ["openai", "rest"],
      },
      {
        id: "rest",
        name: "REST APIs",
        detail: "Secure, high-throughput RESTful APIs and webhook listeners for authentication, data streaming and SaaS integrations.",
        links: ["nodejs", "python", "microservices"],
      },
      {
        id: "microservices",
        name: "Microservices",
        detail: "Splitting backends into focused services — Node.js / NestJS services and AWS Lambda functions on SkinLaundry.",
        links: ["nestjs", "lambda", "rest"],
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    color: "#925CFF",
    items: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        detail: "Relational store for transaction records — used in SkinLaundry's payment and media pipelines.",
        links: ["nestjs", "s3"],
      },
      {
        id: "firebase",
        name: "Firebase",
        detail: "Firestore and Firebase Authentication. Blogers.io uses Firebase Auth for secure multi-tenant access.",
        links: ["nextjs", "react-native"],
      },
      {
        id: "redis",
        name: "Redis",
        detail: "In-memory caching and cache invalidation, part of my backend toolkit for keeping hot data fast.",
        links: ["nodejs", "postgresql"],
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    color: "#8FB4FF",
    items: [
      {
        id: "aws",
        name: "AWS",
        detail: "Where I deploy, manage and monitor production workloads, with Sentry exception tracking and zero-downtime releases.",
        links: ["lambda", "s3", "beanstalk"],
      },
      {
        id: "lambda",
        name: "Lambda",
        detail: "Serverless functions for backend microservices — part of the SkinLaundry service layer.",
        links: ["aws", "nodejs", "microservices"],
      },
      {
        id: "s3",
        name: "S3",
        detail: "Object storage for media pipelines on SkinLaundry and Blogers.io.",
        links: ["aws", "postgresql"],
      },
      {
        id: "beanstalk",
        name: "Elastic Beanstalk",
        detail: "Managed hosting for application workloads with zero-downtime releases.",
        links: ["aws", "nodejs"],
      },
      {
        id: "vercel",
        name: "Vercel",
        detail: "Deployment platform for Next.js applications.",
        links: ["nextjs"],
      },
    ],
  },
  {
    id: "ai",
    title: "AI & Emerging Tech",
    color: "#C9B8FF",
    items: [
      {
        id: "openai",
        name: "OpenAI APIs",
        detail: "Integrated the ChatGPT API with Twilio in Riya for context-aware replies over WhatsApp and voice.",
        links: ["llm", "python", "prompting"],
      },
      {
        id: "llm",
        name: "LLM Integration",
        detail: "Putting language models inside real products, with error fallbacks and latency monitoring around every call.",
        links: ["openai", "rag", "rest"],
      },
      {
        id: "genai",
        name: "Generative AI",
        detail: "Building features where generated text drives the experience — conversational agents and AI-enabled workflows.",
        links: ["llm", "prompting"],
      },
      {
        id: "prompting",
        name: "Prompt Engineering",
        detail: "Designing prompts and conversational agent workflows that stay grounded in context.",
        links: ["openai", "genai", "rag"],
      },
      {
        id: "rag",
        name: "RAG",
        detail: "Retrieval-augmented generation and context grounding: fetching relevant knowledge before the model answers. See the AI Lab below for a working sketch.",
        links: ["llm", "prompting", "postgresql"],
      },
    ],
  },
];

export const allTech = techGroups.flatMap((g) => g.items.map((item) => ({ ...item, groupId: g.id, color: g.color })));
