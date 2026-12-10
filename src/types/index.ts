/* Shared content types. All content lives in src/data — components only render it. */

export interface Profile {
  name: string;
  firstName: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  githubUsername: string;
  resumeUrl: string;
  /** Date the current role started, used to compute years of experience. */
  careerStart: string;
  experienceLabel: string;
  tagline: string;
  positioning: string;
}

export interface AboutContent {
  story: string[];
  specializations: { title: string; detail: string }[];
  philosophy: string;
  interests: string[];
}

export interface TechItem {
  id: string;
  name: string;
  /** Short explanation shown when the item is selected. Grounded in the resume. */
  detail: string;
  /** Ids of other items this technology is commonly paired with in my work. */
  links?: string[];
}

export interface TechGroup {
  id: string;
  title: string;
  color: string;
  items: TechItem[];
}

export interface ExperienceChapter {
  discipline: string;
  summary: string;
  points: string[];
  stack: string[];
}

export interface Role {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  overview: string;
  chapters: ExperienceChapter[];
  contributions: { value: string; label: string }[];
  technologies: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  score: string;
}

export interface ArchitectureLayer {
  layer: string;
  items: string[];
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  category: string;
  status: string;
  accent: string;
  /** One-line summary for cards. */
  summary: string;
  overview: string;
  problem: string;
  role: string;
  architecture: ArchitectureLayer[];
  technologies: string[];
  challenges: { challenge: string; solution: string }[];
  contributions: string[];
  /** Visual motif for the generated illustration (no real screenshots are public). */
  visual: "commerce" | "conversation" | "dashboard" | "builder";
  /** Only set when a real public URL exists. Never invent one. */
  githubUrl?: string;
  liveUrl?: string;
  confidentialityNote?: string;
}

export type ArchNodeId =
  | "frontend"
  | "api-client"
  | "backend"
  | "logic"
  | "database"
  | "auth"
  | "cache"
  | "storage"
  | "jobs"
  | "ai"
  | "external";

export interface ArchNode {
  id: ArchNodeId;
  label: string;
  kind: "core" | "branch";
  responsibility: string;
  practice: string;
  tools: string[];
}

export interface ArchPreset {
  id: string;
  label: string;
  description: string;
  nodes: ArchNodeId[];
}

export interface FocusItem {
  title: string;
  detail: string;
  tags: string[];
}

export interface NavItem {
  id: string;
  label: string;
}
