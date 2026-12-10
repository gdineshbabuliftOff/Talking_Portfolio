/**
 * Featured projects. Add, remove or reorder entries here — the showcase and case-study pages
 * are generated from this list. Only add githubUrl / liveUrl when a real public link exists.
 */
import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "skinlaundry",
    index: "01",
    name: "SkinLaundry",
    category: "E-commerce & clinical appointment platform",
    status: "Production",
    accent: "#4F8CFF",
    visual: "commerce",
    summary:
      "A production Next.js web app and React Native iOS app for clinic booking, memberships and e-commerce, backed by NestJS microservices on AWS.",
    overview:
      "SkinLaundry is a production platform for clinic appointment scheduling, membership management and digital e-commerce, delivered as a Next.js web application and a React Native iOS business application.",
    problem:
      "Customers needed one seamless way to book treatments, manage memberships and shop — on web and iOS — backed by the clinic's real scheduling system, while the business kept shipping content changes and experiments without hurting reliability.",
    role:
      "Full-stack engineer across the web app, the iOS app and the backend services: client features, microservices, third-party integrations and the payment and media pipelines.",
    architecture: [
      { layer: "Clients", items: ["Next.js web app", "React Native iOS app"] },
      { layer: "Services", items: ["Node.js / NestJS microservices", "AWS Lambda"] },
      { layer: "Integrations", items: ["Zenoti scheduling API", "Builder.io headless CMS", "Segment · Hotjar · VWO"] },
      { layer: "Data & operations", items: ["PostgreSQL", "AWS S3", "Sentry"] },
    ],
    technologies: [
      "Next.js",
      "React Native",
      "Node.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "AWS Lambda",
      "AWS S3",
      "Zenoti API",
      "Builder.io",
    ],
    challenges: [
      {
        challenge: "Treatment availability had to reflect the clinic's live schedule.",
        solution: "Built backend microservices with Node.js, NestJS and AWS Lambda that integrate Zenoti APIs for real-time treatment scheduling.",
      },
      {
        challenge: "Marketing needed to change content without engineering releases.",
        solution: "Integrated the Builder.io headless CMS so content is authored dynamically.",
      },
      {
        challenge: "Payments and media had to be handled securely across web and mobile.",
        solution: "Engineered payment and media pipelines on AWS S3, with PostgreSQL holding relational transaction records.",
      },
      {
        challenge: "Experiments and analytics could not cost reliability.",
        solution: "Integrated Segment, Hotjar, VWO and Sentry for event streaming, session analysis, A/B testing and error monitoring — maintaining 99.8%+ operational uptime.",
      },
    ],
    contributions: [
      "Developed and shipped the production Next.js web application and the React Native iOS business application.",
      "Built scalable backend microservices with Node.js, NestJS and AWS Lambda.",
      "Integrated Zenoti, Builder.io, Segment, Hotjar, VWO and Sentry.",
      "Engineered secure payment and media handling pipelines with AWS S3 and PostgreSQL.",
    ],
    confidentialityNote: "Client work. Details are limited to what is public in my resume; internal code and screens are not shown.",
  },
  {
    slug: "riya",
    index: "02",
    name: "Riya",
    category: "AI conversational chatbot & voice assistant",
    status: "Production / Live",
    accent: "#925CFF",
    visual: "conversation",
    summary:
      "Backend services for an AI chatbot and voice assistant that automates customer conversations over WhatsApp and phone using the ChatGPT API and Twilio.",
    overview:
      "Riya is an AI-powered conversational chatbot and voice assistant that automates multi-channel customer communication. I developed its backend services.",
    problem:
      "Customer conversations across WhatsApp messages and phone calls needed to be automated without losing context-aware, natural replies — and had to stay fast enough for real-time voice.",
    role:
      "Backend engineer: conversational services, LLM and telephony integration, intent routing APIs, and the reliability layer around them.",
    architecture: [
      { layer: "Channels", items: ["WhatsApp messaging", "Automated voice calls"] },
      { layer: "Messaging", items: ["Twilio", "Webhook listeners"] },
      { layer: "Backend", items: ["Python / Django", "REST APIs", "Intent routing & message parsing"] },
      { layer: "AI", items: ["OpenAI ChatGPT API", "Fallbacks & latency monitoring"] },
    ],
    technologies: ["Python", "Django", "ChatGPT API (OpenAI)", "Twilio", "REST APIs", "Webhooks"],
    challenges: [
      {
        challenge: "Understanding intent the same way across text and voice.",
        solution: "Integrated the ChatGPT API with Twilio for context-aware natural language understanding across WhatsApp and voice, with real-time response generation.",
      },
      {
        challenge: "Routing every inbound message to the right handler and keeping user data in sync.",
        solution: "Architected high-throughput REST APIs and webhook listeners that route intent, parse messages and synchronize user data with backend databases.",
      },
      {
        challenge: "LLM or provider hiccups could break a live conversation.",
        solution: "Implemented error fallbacks and latency monitoring for reliable conversational turnarounds across mobile and web channels.",
      },
    ],
    contributions: [
      "Developed the intelligent backend services for the chatbot and voice assistant.",
      "Integrated OpenAI's ChatGPT API and Twilio across WhatsApp and voice.",
      "Built REST APIs and webhook listeners for intent routing and data sync.",
      "Added error fallbacks and latency monitoring.",
    ],
    confidentialityNote: "Client work. Prompts, data and internal architecture details are confidential.",
  },
  {
    slug: "liftoffhub",
    index: "03",
    name: "LiftOffHub",
    category: "Enterprise operations & employee portal",
    status: "Internal enterprise",
    accent: "#38D9F9",
    visual: "dashboard",
    summary:
      "A responsive operations and employee-management portal for web and mobile, built on a reusable Tailwind component system with role-based dashboards.",
    overview:
      "LiftOffHub is an enterprise management portal on web (Next.js) and mobile (React Native) that streamlines internal operations, employee tracking and cross-department coordination.",
    problem:
      "Internal operations were spread across tools. Teams needed one portal that behaves consistently on desktop and phone, with views that depend on each person's role.",
    role: "Front-end and mobile engineer: portal features, the shared component system, dashboards and form workflows.",
    architecture: [
      { layer: "Clients", items: ["Next.js web", "React Native mobile"] },
      { layer: "UI system", items: ["Tailwind CSS", "Atomic design components"] },
      { layer: "Features", items: ["Role-based dashboards", "Validated, stateful forms"] },
      { layer: "Backend", items: ["REST APIs"] },
    ],
    technologies: ["Next.js", "React Native", "TypeScript", "Tailwind CSS", "REST APIs"],
    challenges: [
      {
        challenge: "Keeping one consistent experience across web and mobile.",
        solution: "Built a modular, reusable component system with Tailwind CSS and atomic design principles, which sped up feature work across product squads.",
      },
      {
        challenge: "Different roles need different views and permissions.",
        solution: "Implemented role-based dashboards and stateful form workflows with robust input validation.",
      },
    ],
    contributions: [
      "Built the portal on web (Next.js) and mobile (React Native).",
      "Created the reusable Tailwind component design system.",
      "Implemented role-based dashboards and validated form workflows.",
    ],
    confidentialityNote: "Internal tool. Screens are not public.",
  },
  {
    slug: "blogers-io",
    index: "04",
    name: "Blogers.io",
    category: "No-code website & content builder",
    status: "Web platform",
    accent: "#F5F7FA",
    visual: "builder",
    summary:
      "A no-code builder for websites, blogs and portfolios with drag-and-drop components, real-time preview, Firebase multi-tenant auth and S3 media.",
    overview:
      "Blogers.io is an interactive no-code builder that lets people design and publish custom websites, blogs and portfolio pages without writing code.",
    problem:
      "People wanted to publish good-looking, responsive pages without code — which means a builder that renders arbitrary user layouts reliably and keeps every tenant's data isolated.",
    role: "Full-stack engineer: builder architecture, rendering pipeline, authentication and media storage.",
    architecture: [
      { layer: "Builder", items: ["Drag-and-drop editor", "Real-time preview"] },
      { layer: "Rendering", items: ["Next.js dynamic page pipeline", "Responsive layout generation"] },
      { layer: "Auth", items: ["Firebase Authentication (multi-tenant)"] },
      { layer: "Media", items: ["AWS S3 storage & delivery"] },
    ],
    technologies: ["Next.js", "React.js", "Firebase Auth", "AWS S3", "TypeScript", "Tailwind CSS"],
    challenges: [
      {
        challenge: "Turning user-built layouts into fast, responsive pages.",
        solution: "Developed a drag-and-drop component architecture and dynamic page rendering pipelines with real-time preview and responsive layout generation.",
      },
      {
        challenge: "Many users share one platform.",
        solution: "Integrated Firebase Authentication for secure multi-tenant access and AWS S3 for media storage and low-latency delivery.",
      },
    ],
    contributions: [
      "Engineered the interactive no-code builder.",
      "Built the drag-and-drop component model and rendering pipeline.",
      "Integrated Firebase Authentication and AWS S3.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
