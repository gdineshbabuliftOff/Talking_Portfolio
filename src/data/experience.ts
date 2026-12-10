/**
 * Professional experience. Every point paraphrases the resume; metrics are only those printed in it.
 */
import type { Role } from "@/types";

export const roles: Role[] = [
  {
    company: "LiftOff LLC",
    role: "Software Developer / Full-Stack Engineer",
    location: "Bengaluru, India",
    start: "June 2024",
    end: "Present",
    overview:
      "Building production web, mobile and AI applications for US-based enterprise clients, working in Agile/Scrum sprints with product managers and cross-functional teams.",
    contributions: [
      { value: "6+", label: "production web & mobile apps architected, built and deployed" },
      { value: "35%", label: "lower initial server response latency on bandwidth-constrained mobile networks" },
      { value: "99.8%+", label: "operational uptime maintained on SkinLaundry" },
    ],
    chapters: [
      {
        discipline: "Frontend development",
        summary: "Interfaces for web and mobile, built to be fast.",
        points: [
          "Built React.js and Next.js web apps and React Native iOS/Android apps used by active global user bases.",
          "Diagnosed and resolved performance bottlenecks, improving Core Web Vitals (LCP, FID, CLS).",
        ],
        stack: ["React.js", "Next.js", "React Native", "TypeScript", "Tailwind CSS"],
      },
      {
        discipline: "Full-stack development",
        summary: "Owning features from the screen to the server.",
        points: [
          "Engineered lean client state with Zustand and used TanStack Query for server caching, background re-fetching and optimistic UI updates.",
          "Shipped full-stack features across Next.js clients and Node.js / NestJS services.",
        ],
        stack: ["Zustand", "TanStack Query", "Next.js", "Node.js"],
      },
      {
        discipline: "Backend architecture",
        summary: "Secure, high-throughput services.",
        points: [
          "Designed and maintained secure, high-throughput RESTful APIs and serverless endpoints for data streaming, authentication and SaaS integrations.",
          "Built backend microservices with Node.js, NestJS and AWS Lambda.",
        ],
        stack: ["Node.js", "NestJS", "Python", "AWS Lambda", "REST APIs"],
      },
      {
        discipline: "API integrations",
        summary: "Connecting products to the platforms businesses run on.",
        points: [
          "Integrated and orchestrated Zenoti, Builder.io, VWO, Segment, Hotjar and Perfect Corp. for clinical booking, dynamic content, real-time analytics and AI-enabled features.",
        ],
        stack: ["Zenoti", "Builder.io", "Segment", "Hotjar", "VWO", "Perfect Corp.", "Twilio"],
      },
      {
        discipline: "Database engineering",
        summary: "Relational and NoSQL data where each fits.",
        points: [
          "Used PostgreSQL for relational transaction records and Firebase (Firestore, Auth) for multi-tenant access.",
        ],
        stack: ["PostgreSQL", "Firebase", "Redis"],
      },
      {
        discipline: "Cloud infrastructure",
        summary: "Deploying and watching production workloads.",
        points: [
          "Deploy, manage and monitor workloads on AWS Elastic Beanstalk, AWS Lambda and S3 with automated Sentry exception tracking and zero-downtime releases.",
        ],
        stack: ["AWS Elastic Beanstalk", "AWS Lambda", "AWS S3", "Vercel", "Sentry"],
      },
      {
        discipline: "AI engineering",
        summary: "LLMs inside real products.",
        points: [
          "Built backend services for Riya, an AI chatbot and voice assistant, integrating OpenAI's ChatGPT API and Twilio across WhatsApp and voice.",
          "Implemented error fallbacks and latency monitoring for reliable conversational turnarounds.",
        ],
        stack: ["ChatGPT API", "Prompt Engineering", "Python", "Django", "Twilio"],
      },
    ],
    technologies: [
      "React.js",
      "Next.js",
      "React Native",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Python",
      "PostgreSQL",
      "AWS",
      "Sentry",
      "Jira",
      "Notion",
    ],
  },
];
