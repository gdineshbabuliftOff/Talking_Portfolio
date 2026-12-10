/**
 * Personal profile — the single source for identity, links and story.
 * Facts come from public/resume/G_Dinesh_Babu_Resume.pdf. Do not add claims that are not in the resume.
 */
import type { AboutContent, Education, NavItem, Profile } from "@/types";

export const profile: Profile = {
  name: "G Dinesh Babu",
  firstName: "Dinesh",
  title: "Full Stack AI Engineer",
  location: "Bengaluru, India",
  email: "gdineshbabu01@gmail.com",
  linkedin: "https://linkedin.com/in/dinesh-babu-g-98bbb0257/",
  github: "https://github.com/gdineshbabu",
  githubUsername: "gdineshbabu",
  resumeUrl: "/resume/G_Dinesh_Babu_Resume.pdf",
  careerStart: "2024-06-01",
  experienceLabel: "2.5+ years",
  tagline: "Building intelligent digital experiences through engineering, creativity, and artificial intelligence.",
  positioning:
    "Full stack engineer building scalable web and mobile applications, backend systems, cloud integrations and AI-powered products.",
};

export const about: AboutContent = {
  story: [
    "I'm an engineer who enjoys turning complex ideas into practical digital products.",
    "From crafting responsive interfaces to designing scalable backend architectures and integrating AI capabilities, I enjoy working across the entire technology stack.",
    "I believe great software is not just about writing code. It's about solving problems, creating meaningful experiences, and building systems that scale.",
  ],
  specializations: [
    {
      title: "Product interfaces",
      detail: "React.js, Next.js (App Router, Server Actions) and React Native apps for web, iOS and Android.",
    },
    {
      title: "Backend & APIs",
      detail: "Node.js, NestJS and Python services, secure REST APIs, webhooks and serverless endpoints.",
    },
    {
      title: "Data & cloud",
      detail: "PostgreSQL, Firebase and Redis, deployed on AWS Elastic Beanstalk, Lambda, S3 and Vercel.",
    },
    {
      title: "Applied AI",
      detail: "LLM integration with the OpenAI / ChatGPT API, prompt engineering and conversational agent workflows.",
    },
  ],
  philosophy:
    "Ship production-ready software, measure it, and keep improving it. Clean component architecture, reliable APIs, observability from day one, and performance treated as a feature.",
  interests: [
    "Retrieval-augmented generation and context grounding",
    "Conversational agents across text and voice",
    "Scalable backend architecture and system design",
    "Core Web Vitals and front-end performance",
  ],
};

export const education: Education[] = [
  {
    institution: "Mother Theresa Institute of Engineering & Technology",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2020 – 2024",
    score: "Aggregate 78.4%",
  },
  {
    institution: "Mother Theresa Junior College",
    degree: "Board of Intermediate Education (MPC)",
    period: "2018 – 2020",
    score: "Aggregate 84.6%",
  },
];

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "ai-lab", label: "AI Lab" },
  { id: "contact", label: "Contact" },
];
