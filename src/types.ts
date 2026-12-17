import type { LucideIcon } from "lucide-react";

export interface SocialLinks {
  /** URL completa, ex.: https://github.com/seu-usuario */
  github: string;
  linkedin: string;
  /** Apenas o endereço, ex.: nome@dominio.com */
  email: string;
  instagram: string;
}

export interface Profile {
  name: string;
  shortName: string;
  roles: string[];
  location?: string;
  about: string[];
  interests: string[];
  photo: string;
  photoAlt: string;
  /** Usuário do GitHub (sem @). Deixe vazio para mostrar apenas os projetos manuais. */
  githubUsername: string;
  /** Caminho do PDF dentro de /public (ex.: "curriculo.pdf") ou URL externa. */
  resumeUrl: string;
  links: SocialLinks;
}

export interface Experience {
  organization: string;
  role: string;
  /** Ex.: "2024 — atual". Deixe vazio para não exibir. */
  period: string;
  current?: boolean;
  highlights: string[];
  tags?: string[];
}

export interface Education {
  institution: string;
  course: string;
  level: string;
  period: string;
  focusAreas?: string[];
  note?: string;
}

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  items: string[];
}

export type ProjectArt = "vision" | "fsm-lock" | "lighting" | "mcu" | "seam" | "web";

export interface ManualProject {
  id: string;
  title: string;
  summary: string;
  context?: string;
  technologies: string[];
  art: ProjectArt;
  /** Nome exato do repositório no GitHub, para vincular automaticamente. */
  repo?: string;
  /** Link manual (usado se `repo` não for encontrado ou estiver vazio). */
  url?: string;
  featured?: boolean;
}

export interface Publication {
  title: string;
  authors: string;
  event: string;
  /** Trilha ou seção do evento (opcional). */
  track?: string;
  year: number;
  url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  topics?: string[];
  pushed_at: string;
  languages_url: string;
}

export interface RepoWithLanguages extends GitHubRepo {
  languages: string[];
}
