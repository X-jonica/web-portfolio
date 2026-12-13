export type ExperienceDomain = "frontend" | "backend" | "devops";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  domain: ExperienceDomain;
  description: string;
  highlights: string[];
}

/**
 * Parcours professionnel — informations réelles, séparées par domaine.
 */
export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "DevOps & Administrateur Système",
    company: "Orientation professionnelle",
    period: "2025 — Aujourd'hui",
    location: "Fianarantsoa, Madagascar",
    domain: "devops",
    description:
      "Orientation DevOps et administration système. Participation à la configuration de services AWS (S3, Cognito) pour l'intégration d'applications, sous la supervision d'un professionnel DevOps.",
    highlights: [
      "Configuration de services AWS : S3 (stockage) et Cognito (authentification)",
      "Apprentissage de Docker et conteneurisation",
      "Découverte de l'orchestration Kubernetes",
      "Administration système Linux et gestion des serveurs",
      "Veille technologique sur l'écosystème cloud native",
    ],
  },
  {
    id: "exp-2",
    role: "Développeur Backend & Full-Stack",
    company: "Formation continue",
    period: "2024 — 2025",
    location: "Fianarantsoa, Madagascar",
    domain: "backend",
    description:
      "Apprentissage du développement côté serveur avec PHP, Node.js et Python, complété par des cours de modélisation de bases de données et d'architecture logicielle.",
    highlights: [
      "Développement backend avec PHP, Node.js et Python",
      "Modélisation de bases de données et conception d'API",
      "Architecture full-stack et intégration frontend/backend",
      "Gestion de versions et workflow Git",
    ],
  },
  {
    id: "exp-3",
    role: "Développeur Frontend",
    company: "Formation Udemy — Enzo",
    period: "2023 — 2024",
    location: "Fianarantsoa, Madagascar",
    domain: "frontend",
    description:
      "Apprentissage des fondamentaux du développement frontend à travers un cours complet : HTML, CSS, JavaScript, frameworks modernes et bonnes pratiques d'intégration.",
    highlights: [
      "Bases du frontend : HTML5, CSS3, JavaScript ES6+",
      "Frameworks et bibliothèques frontend modernes",
      "Responsive design et expérience utilisateur",
      "Premiers projets web concrets",
    ],
  },
];
