/**
 * How I approach application architecture. "practice" lines point to real, resume-backed usage.
 */
import type { ArchNode, ArchPreset } from "@/types";

export const archNodes: ArchNode[] = [
  {
    id: "frontend",
    label: "Frontend",
    kind: "core",
    responsibility: "Renders the experience, owns interaction state and stays fast on slow networks.",
    practice: "Next.js and React Native clients; lean Zustand state; Core Web Vitals work on production apps.",
    tools: ["Next.js", "React", "React Native", "Zustand"],
  },
  {
    id: "api-client",
    label: "API Client",
    kind: "core",
    responsibility: "One typed layer between UI and server: caching, background re-fetching, retries and optimistic updates.",
    practice: "TanStack Query for intelligent server caching and optimistic UI, removing redundant network requests.",
    tools: ["TanStack Query", "TypeScript", "REST"],
  },
  {
    id: "backend",
    label: "Backend Services",
    kind: "core",
    responsibility: "Exposes secure endpoints, validates input and routes work to the right service.",
    practice: "Node.js / NestJS microservices and AWS Lambda on SkinLaundry; Django REST APIs and webhook listeners on Riya.",
    tools: ["NestJS", "Node.js", "Django", "AWS Lambda"],
  },
  {
    id: "logic",
    label: "Business Logic",
    kind: "core",
    responsibility: "The rules of the product — scheduling, memberships, roles, conversations — kept independent of transport.",
    practice: "Treatment scheduling and memberships on SkinLaundry; intent routing and message parsing on Riya; role-based workflows on LiftOffHub.",
    tools: ["Domain services", "Validation"],
  },
  {
    id: "database",
    label: "Database",
    kind: "core",
    responsibility: "Durable, consistent data with the right model for each job.",
    practice: "PostgreSQL for relational transaction records; Firestore where a document model fits.",
    tools: ["PostgreSQL", "Firebase"],
  },
  {
    id: "auth",
    label: "Authentication",
    kind: "branch",
    responsibility: "Proves who the user is and what they may do.",
    practice: "JWT authentication on APIs; Firebase Authentication for multi-tenant access on Blogers.io.",
    tools: ["JWT", "Firebase Auth"],
  },
  {
    id: "cache",
    label: "Caching",
    kind: "branch",
    responsibility: "Keeps hot data close so the database and third parties aren't asked the same thing twice.",
    practice: "Client-side query caching with TanStack Query; Redis and cache invalidation on the server.",
    tools: ["Redis", "TanStack Query"],
  },
  {
    id: "storage",
    label: "Cloud Storage",
    kind: "branch",
    responsibility: "Stores and delivers media and files outside the database.",
    practice: "AWS S3 media pipelines on SkinLaundry and Blogers.io.",
    tools: ["AWS S3"],
  },
  {
    id: "jobs",
    label: "Serverless & Ops",
    kind: "branch",
    responsibility: "Runs work on demand, ships without downtime and reports failures.",
    practice: "AWS Lambda functions, Elastic Beanstalk deployments and automated Sentry exception tracking.",
    tools: ["AWS Lambda", "Elastic Beanstalk", "Sentry"],
  },
  {
    id: "ai",
    label: "AI Integration",
    kind: "branch",
    responsibility: "Builds prompts with context, calls the model, and degrades gracefully when it is slow or fails.",
    practice: "ChatGPT API inside Riya's conversational backend, with error fallbacks and latency monitoring.",
    tools: ["OpenAI API", "Prompt engineering"],
  },
  {
    id: "external",
    label: "External APIs",
    kind: "branch",
    responsibility: "Connects the product to the platforms the business already runs on.",
    practice: "Zenoti scheduling, Builder.io CMS, Twilio messaging, Segment, Hotjar and VWO.",
    tools: ["Zenoti", "Builder.io", "Twilio", "Segment"],
  },
];

export const archPresets: ArchPreset[] = [
  {
    id: "all",
    label: "My blueprint",
    description: "The full shape I start from. Each project uses the parts it needs.",
    nodes: archNodes.map((n) => n.id),
  },
  {
    id: "skinlaundry",
    label: "SkinLaundry",
    description: "Web + iOS clients, NestJS and Lambda services, Zenoti and Builder.io, PostgreSQL and S3.",
    nodes: ["frontend", "api-client", "backend", "logic", "database", "storage", "jobs", "external"],
  },
  {
    id: "riya",
    label: "Riya",
    description: "Twilio webhooks into Django services that route intent and call the ChatGPT API.",
    nodes: ["backend", "logic", "database", "ai", "external"],
  },
  {
    id: "blogers-io",
    label: "Blogers.io",
    description: "A Next.js builder with Firebase multi-tenant auth and S3 media delivery.",
    nodes: ["frontend", "api-client", "backend", "logic", "auth", "storage"],
  },
];
