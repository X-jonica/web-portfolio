import {
  Monitor,
  Server,
  Workflow,
  Container,
  type LucideIcon,
} from "lucide-react";

/**
 * Compétences — 2 colonnes : DEV (frontend + backend + data) et DEVOPS (CI/CD + infra).
 *
 * Les titres de catégories sont des clés de dictionnaire i18n
 * (`skills.categories.*`) ; les sous-titres ne sont constitués que de noms
 * de technologies, qui ne se traduisent pas.
 *
 * Les items utilisent des slugs de logos officiels (fichiers SVG
 * dans `/public/static/skills/{slug}.svg`) pour un rendu visuel fidèle.
 */

export interface SkillCategory {
  icon: LucideIcon;
  titleKey: string;
  subtitle: string;
}

export interface SkillItem {
  /** Slug du logo officiel (fichier `/public/static/skills/{slug}.svg`) */
  slug: string;
  label: string;
  color: string;
}

export const devCategories: SkillCategory[] = [
  {
    icon: Monitor,
    titleKey: "skills.categories.frontend",
    subtitle: "Next.js · React · TypeScript · TanStack Query",
  },
  {
    icon: Server,
    titleKey: "skills.categories.backend",
    subtitle: "NestJS · Node.js · Python · REST · GraphQL",
  },
];

export const devSkills: SkillItem[] = [
  { slug: "typescript", label: "TYPESCRIPT", color: "#3178C6" },
  { slug: "react", label: "REACT", color: "#61DAFB" },
  { slug: "nextjs", label: "NEXT.JS", color: "#FFFFFF" },
  { slug: "nestjs", label: "NEST.JS", color: "#E0234E" },
  { slug: "nodejs", label: "NODE.JS", color: "#3C873A" },
  { slug: "python", label: "PYTHON", color: "#3776AB" },
  { slug: "postgresql", label: "POSTGRES", color: "#336791" },
  { slug: "mysql", label: "MYSQL", color: "#00758F" },
  { slug: "tailwindcss", label: "TAILWIND", color: "#06B6D4" },
  { slug: "vite", label: "VITE", color: "#646CFF" },
  { slug: "tanstackquery", label: "TANSTACK QUERY", color: "#FF4154" },
  { slug: "zod", label: "ZOD", color: "#3068B8" },
  { slug: "husky", label: "HUSKY", color: "#F0DB4F" },
  { slug: "javascript", label: "VANILLA JS", color: "#F7DF1E" },
];

export const devopsCategories: SkillCategory[] = [
  {
    icon: Workflow,
    titleKey: "skills.categories.ciCd",
    subtitle: "GitHub Actions · GitLab CI · Jenkins · Ansible",
  },
  {
    icon: Container,
    titleKey: "skills.categories.infra",
    subtitle: "Docker · Kubernetes · Nginx · Linux · Keycloak",
  },
];

export const devopsSkills: SkillItem[] = [
  { slug: "docker", label: "DOCKER", color: "#2496ED" },
  { slug: "kubernetes", label: "KUBERNETES", color: "#326CE5" },
  { slug: "git", label: "GIT", color: "#F05032" },
  { slug: "linux", label: "LINUX", color: "#FCC624" },
  { slug: "githubactions", label: "GITHUB ACTIONS", color: "#2088FF" },
  { slug: "gitlabci", label: "GITLAB CI", color: "#FC6D26" },
  { slug: "jenkins", label: "JENKINS", color: "#D24939" },
  { slug: "ansible", label: "ANSIBLE", color: "#EE0000" },
  { slug: "nginx", label: "NGINX", color: "#009639" },
  { slug: "gitops", label: "GITOPS", color: "#4FC08D" },
  { slug: "bash", label: "BASH", color: "#4EAA25" },
  { slug: "dockercompose", label: "DOCKER-COMPOSE", color: "#3D9BE9" },
  { slug: "keycloak", label: "KEYCLOAK", color: "#4D4D4D" },
];
