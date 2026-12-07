export interface Profile {
  name: string;
  fullName: string;
  title: string;
  tagline: string;
  yearsOfExperience: number;
  location: string;
  summary: string[];
  photo: { src: string; alt: string };
  resumePath: string;
  contact: {
    email: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    linkedinUrl: string;
    githubUrl: string;
    githubUser: string;
  };
  education: { course: string; institution: string; detail: string }[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export type ProjectStatus = "em-desenvolvimento" | "publicado";

export interface ProjectDecision {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  summary: string;
  goal: string;
  status: ProjectStatus;
  authorial: boolean;
  stack: string[];
  features: string[];
  problem: string;
  objectives: string[];
  solution: string;
  architecture: {
    description: string;
    layers: { name: string; detail: string }[];
  };
  decisions: ProjectDecision[];
  /** Somente resultados reais e verificáveis. Vazio enquanto o projeto não estiver publicado. */
  results: string[];
  screenshots: { src: string; alt: string }[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
}

export type ServiceIcon =
  | "layers"
  | "server"
  | "layout"
  | "braces"
  | "workflow"
  | "bot"
  | "refresh"
  | "rocket"
  | "compass";

export interface EngagementModel {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export type OpportunityType =
  | "contratacao-pj"
  | "oportunidade-profissional"
  | "desenvolvimento-projeto"
  | "manutencao-sistemas"
  | "consultoria"
  | "outro";

export type LeadCategory = "recrutamento" | "comercial" | "outro";
