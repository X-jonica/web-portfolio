import coverDocker from "@/assets/blog/docker-multi-stage-build.svg";
import coverGitlab from "@/assets/blog/gitlab-ci-pipeline.svg";
import coverGitOps from "@/assets/blog/gitops-declarative-sync.svg";
import coverK8s from "@/assets/blog/kubernetes-resource-limits.svg";
import coverNginx from "@/assets/blog/nginx-reverse-proxy-tls.svg";
import coverOtel from "@/assets/blog/opentelemetry-observability.svg";
import type { BlogPost, BlogSource } from "@/components/molecules/BlogCard";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n";

/**
 * Blog — Veille DevOps, articles techniques et ressources utiles.
 * Uniquement les sujets de la semaine 50 (6–13 décembre 2026).
 */
const blogPosts: Record<Locale, BlogPost[]> = {
  fr: [
    {
      id: "devops-veille-semaine-50-hashicorp",
      image: coverDocker,
      title: "Incident de sécurité chez HashiCorp (HCP Terraform)",
      excerpt:
        "HashiCorp a suspendu temporairement HCP Terraform après un accès non autorisé. Pourquoi protéger les secrets et les states Terraform est critique.",
      category: "Sécurité",
      author: profile.name,
      date: "2026-12-08",
      readTime: "6 min",
      slug: "devops-veille-semaine-50-hashicorp",
      content: [
        { type: "p", text: "HashiCorp a suspendu temporairement son service hébergé HCP Terraform après la découverte d'un accès non autorisé. C'est le sujet DevOps le plus commenté de la semaine (6–13 décembre 2026)." },
        { type: "h2", text: "Qu'est-ce que Terraform ?" },
        { type: "p", text: "Terraform est un outil d'Infrastructure as Code (IaC) qui permet de provisionner et gérer l'infrastructure via des fichiers de configuration déclaratifs, versionnables comme du code." },
        { type: "h2", text: "Pourquoi protéger les secrets et les states ?" },
        { type: "p", text: "Le state Terraform contient l'état complet de votre infrastructure. S'il est exposé, un attaquant peut connaître l'architecture détaillée et parfois accéder à des secrets." },
        { type: "ul", items: [
          "Chiffrer les states Terraform au repos et en transit",
          "Ne jamais committer de secrets dans le code",
          "Utiliser un backend distant avec verrouillage",
          "Appliquer le moindre privilège sur les accès au state",
        ]},
        { type: "quote", text: "Un state compromis, c'est une infrastructure entière exposée." },
      ],
      sources: [
        { label: "DevOps.com – News", url: "https://devops.com/category/news" },
        { label: "On Call Brief, semaine 50", url: "https://www.tellerstech.com/on-call-brief-news/2026-W50/" },
      ],
    },
    {
      id: "devops-veille-semaine-50-mops-stealer",
      image: coverGitlab,
      title: "Campagne GitHub malveillante (Mops Stealer)",
      excerpt:
        "Plus de 3 500 dépôts GitHub ont diffusé un voleur d'identifiants. Un sujet idéal pour aborder la sécurité de la chaîne d'approvisionnement (DevSecOps).",
      category: "DevSecOps",
      author: profile.name,
      date: "2026-12-09",
      readTime: "5 min",
      slug: "devops-veille-semaine-50-mops-stealer",
      content: [
        { type: "p", text: "Plus de 3 500 dépôts GitHub ont diffusé Mops Stealer, un voleur d'identifiants ciblant les développeurs. Un seul téléchargement sur un poste de développement peut exposer des identifiants, des outils de codage IA et des environnements cloud complets." },
        { type: "h2", text: "Chaîne d'approvisionnement logicielle" },
        { type: "p", text: "Dans une approche DevSecOps, la sécurité couvre toute la chaîne, depuis les dépendances et les dépôts jusqu'au déploiement en production." },
        { type: "ul", items: [
          "Vérifier l'origine et l'intégrité des dépendances avant installation",
          "Analyser les dépôts tiers avec des outils de sécurité (SAST/SCA)",
          "Signer les commits et les tags (GPG, SSH)",
          "Surveiller les alertes Dependabot et les vulnérabilités connues",
        ]},
        { type: "quote", text: "Une dépendance compromise compromet toute la chaîne de livraison." },
        { type: "p", text: "Sources : DevOps.com." },
      ],
      sources: [
        { label: "DevOps.com", url: "https://devops.com/" },
      ],
    },
    {
      id: "devops-veille-semaine-50-aws-agent",
      image: coverK8s,
      title: "L'agent IA DevOps d'AWS étendu à toute l'exploitation IT",
      excerpt:
        "AWS fait évoluer son agent IA pour les workflows DevOps vers une gestion plus large des opérations informatiques.",
      category: "Cloud & IA",
      author: profile.name,
      date: "2026-12-10",
      readTime: "4 min",
      slug: "devops-veille-semaine-50-aws-agent",
      content: [
        { type: "p", text: "AWS étend son agent IA, lancé initialement pour gérer les workflows DevOps, à d'autres tâches de gestion des opérations informatiques (IT Ops). L'agent peut désormais orchestrer des tâches au-delà du pipeline CI/CD classique." },
        { type: "h2", text: "Ce que cela change pour les DevOps" },
        { type: "ul", items: [
          "Automatisation accrue des tâches récurrentes d'exploitation",
          "Moins d'intervention manuelle sur les incidents courants",
          "Intégration plus étroite entre DevOps et IT Ops",
        ]},
        { type: "quote", text: "L'agent IA devient un copilote pour l'exploitation, pas seulement pour le déploiement." },
        { type: "p", text: "Sources : DevOps.com — tag DevOps." },
      ],
      sources: [
        { label: "DevOps.com – DevOps Articles", url: "https://devops.com/tag/devops" },
      ],
    },
    {
      id: "devops-veille-semaine-50-redhat-ai",
      image: coverOtel,
      title: "Red Hat AI 3.6 et les agents IA autonomes",
      excerpt:
        "Red Hat AI 3.6 vise à résoudre les problèmes d'exploitation et de sécurité des agents IA autonomes au niveau de l'infrastructure.",
      category: "Platform Engineering",
      author: profile.name,
      date: "2026-12-11",
      readTime: "5 min",
      slug: "devops-veille-semaine-50-redhat-ai",
      content: [
        { type: "p", text: "Red Hat AI 3.6 cherche à résoudre les problèmes d'exploitation et de sécurité des agents IA autonomes, au niveau de l'infrastructure. Il donne aux développeurs plus de contrôle sur ces agents et sur l'exécution du code qu'ils génèrent." },
        { type: "h2", text: "Enjeux pour les équipes platform" },
        { type: "ul", items: [
          "Contrôle précis sur l'exécution des agents IA",
          "Sécurisation des workloads IA en production",
          "Gouvernance des modèles et des données",
        ]},
        { type: "quote", text: "Un agent autonome sans garde-fou est un risque d'exploitation." },
        { type: "p", text: "Sources : Platform Engineering — DevOps.com." },
      ],
      sources: [
        { label: "Platform Engineering – DevOps.com", url: "https://devops.com/tag/platform-engineering" },
      ],
    },
    {
      id: "devops-veille-semaine-50-copilot",
      image: coverNginx,
      title: "Nouveautés GitHub Copilot",
      excerpt:
        "Decision models en préversion publique et GPT-6.3 Astra disponible en général pour le codage agentique.",
      category: "Outils IA",
      author: profile.name,
      date: "2026-12-12",
      readTime: "4 min",
      slug: "devops-veille-semaine-50-copilot",
      content: [
        { type: "p", text: "GitHub Copilot évolue avec deux annonces majeures : les « decision models » sont en préversion publique via le SDK Copilot et accessibles à tous les clients, et GPT-6.3 Astra est disponible en général pour le codage agentique, les tâches longues et l'utilisation du terminal." },
        { type: "h2", text: "Impact sur le quotidien DevOps" },
        { type: "ul", items: [
          "Génération de code et de scripts IaC assistée par IA",
          "Automatisation de tâches longues via des agents",
          "Utilisation directe du terminal avec Copilot",
        ]},
        { type: "quote", text: "Copilot passe de l'assistant à l'agent capable d'exécuter des tâches complexes." },
        { type: "p", text: "Sources : Changes.Watch — digest DevOps semaine 50 (57 mises à jour recensées)." },
      ],
      sources: [
        { label: "Changes.Watch – digest DevOps semaine 50", url: "https://www.changes.watch/weekly/devops/2026-w50" },
      ],
    },
    {
      id: "devops-veille-semaine-50-cicd-ia",
      image: coverGitOps,
      title: "Outils de test et de CI/CD pilotés par l'IA",
      excerpt:
        "Blitzy, Momentic et CircleCI renforcent leurs plateformes avec des fonctionnalités de test et de CI/CD basées sur l'IA.",
      category: "CI/CD",
      author: profile.name,
      date: "2026-12-13",
      readTime: "5 min",
      slug: "devops-veille-semaine-50-cicd-ia",
      content: [
        { type: "p", text: "Plusieurs outils de test et de CI/CD intègrent désormais l'IA : Blitzy ajoute des analyses de couverture de tests (unitaires, intégration, end-to-end) et génère des PR validées ; Momentic lance automatiquement des tests à chaque pull request ; CircleCI étend « Smarter Testing » pour réduire les coûts de CI/CD." },
        { type: "h2", text: "Ce que cela apporte" },
        { type: "ul", items: [
          "Détection automatique des lacunes de tests",
          "Génération de PR pour combler les gaps de couverture",
          "Réduction des coûts de CI/CD via des tests plus ciblés",
        ]},
        { type: "quote", text: "Tests pilotés par l'IA : moins de régressions, moins de coûts, plus de confiance." },
        { type: "p", text: "Sources : DevOps.com et InfoQ DevOps." },
      ],
      sources: [
        { label: "DevOps.com", url: "https://devops.com/" },
        { label: "InfoQ DevOps", url: "https://www.infoq.com/Devops/news/" },
      ],
    },
    {
      id: "devops-veille-semaine-50-tendances",
      image: coverDocker,
      title: "Tendances de fond : platform engineering, MCP et agents cloud",
      excerpt:
        "InfoQ classe les agents IA pour l'ingénierie cloud chez les « Early Adopters ». Le platform engineering et le MCP passent en « Early Majority ». GitOps devient la norme sur Kubernetes.",
      category: "Tendances",
      author: profile.name,
      date: "2026-12-13",
      readTime: "6 min",
      slug: "devops-veille-semaine-50-tendances",
      content: [
        { type: "p", text: "Selon InfoQ, les agents IA pour l'ingénierie cloud sont classés dans la catégorie « Early Adopters ». Le platform engineering et le Model Context Protocol (MCP) passent dans l'« Early Majority ». Un autre article de la semaine indique que GitOps est devenu la norme pour la livraison sur Kubernetes." },
        { type: "h2", text: "Ce que cela signifie en pratique" },
        { type: "ul", items: [
          "Platform engineering : les équipes construisent des plateformes internes pour les développeurs",
          "MCP : protocole pour connecter les agents IA aux outils et données de l'entreprise",
          "GitOps : tout l'état du cluster Kubernetes est piloté par des dépôts Git",
        ]},
        { type: "quote", text: "GitOps n'est plus une option, c'est la norme de livraison Kubernetes." },
        { type: "p", text: "Sources : InfoQ Cloud and DevOps Trends 2026, DevOps Trends 2027." },
      ],
      sources: [
        { label: "InfoQ Cloud and DevOps Trends 2026", url: "https://www.infoq.com/articles/cloud-devops-trends-2026/" },
        { label: "DevOps Trends 2027", url: "https://actocodes.hashnode.dev/devops-trends-2027" },
      ],
    },
  ],
  en: [
    {
      id: "devops-weekly-50-hashicorp",
      image: coverDocker,
      title: "HashiCorp Security Incident (HCP Terraform)",
      excerpt:
        "HashiCorp temporarily suspended HCP Terraform after unauthorized access. Why protecting Terraform secrets and states is critical.",
      category: "Security",
      author: profile.name,
      date: "2026-12-08",
      readTime: "6 min",
      slug: "devops-weekly-50-hashicorp",
      content: [
        { type: "p", text: "HashiCorp temporarily suspended its hosted HCP Terraform service after the discovery of unauthorized access. It is the most commented DevOps topic of the week (6–13 December 2026)." },
        { type: "h2", text: "What is Terraform?" },
        { type: "p", text: "Terraform is an Infrastructure as Code (IaC) tool that lets you provision and manage infrastructure (servers, networks, databases) through declarative configuration files, versioned like code." },
        { type: "h2", text: "Why protect secrets and states?" },
        { type: "p", text: "The Terraform state contains the complete state of your infrastructure. If exposed, an attacker can know the detailed architecture and sometimes access secrets stored in plain text or poorly protected." },
        { type: "ul", items: [
          "Encrypt Terraform states at rest and in transit",
          "Never commit secrets (AWS keys, tokens, passwords) in code",
          "Use a remote backend with locking (S3 + DynamoDB, Terraform Cloud, Scalr...)",
          "Apply least privilege on state access",
        ]},
        { type: "quote", text: "A compromised state means an entire infrastructure exposed." },
      ],
      sources: [
        { label: "DevOps.com – News", url: "https://devops.com/category/news" },
        { label: "On Call Brief, week 50", url: "https://www.tellerstech.com/on-call-brief-news/2026-W50/" },
      ],
    },
    {
      id: "devops-weekly-50-mops-stealer",
      image: coverGitlab,
      title: "Malicious GitHub Campaign (Mops Stealer)",
      excerpt:
        "More than 3,500 GitHub repositories spread a credential stealer. A perfect topic for software supply chain security (DevSecOps).",
      category: "DevSecOps",
      author: profile.name,
      date: "2026-12-09",
      readTime: "5 min",
      slug: "devops-weekly-50-mops-stealer",
      content: [
        { type: "p", text: "More than 3,500 GitHub repositories spread Mops Stealer, a credential stealer targeting developers. A single download on a developer workstation can expose credentials, AI coding tools and entire cloud environments." },
        { type: "h2", text: "Software Supply Chain" },
        { type: "p", text: "In a DevSecOps approach, security covers the whole chain, from dependencies and repositories to production deployment." },
        { type: "ul", items: [
          "Verify origin and integrity of dependencies before installation",
          "Scan third-party repositories with security tools (SAST/SCA)",
          "Sign commits and tags (GPG, SSH)",
          "Monitor Dependabot alerts and known vulnerabilities",
        ]},
        { type: "quote", text: "A compromised dependency compromises the entire delivery chain." },
        { type: "p", text: "Sources: DevOps.com." },
      ],
      sources: [
        { label: "DevOps.com", url: "https://devops.com/" },
      ],
    },
    {
      id: "devops-weekly-50-aws-agent",
      image: coverK8s,
      title: "AWS DevOps AI Agent Extended to All IT Operations",
      excerpt:
        "AWS extends its AI agent for DevOps workflows to a broader management of IT operations.",
      category: "Cloud & AI",
      author: profile.name,
      date: "2026-12-10",
      readTime: "4 min",
      slug: "devops-weekly-50-aws-agent",
      content: [
        { type: "p", text: "AWS extends its AI agent, initially launched to manage DevOps workflows, to other IT operations management tasks. The agent can now orchestrate tasks beyond the classic CI/CD pipeline." },
        { type: "h2", text: "What This Changes for DevOps" },
        { type: "ul", items: [
          "Increased automation of recurring operations tasks",
          "Less manual intervention on common incidents",
          "Closer integration between DevOps and IT Ops",
        ]},
        { type: "quote", text: "The AI agent becomes a copilot for operations, not just for deployment." },
        { type: "p", text: "Sources: DevOps.com — DevOps tag." },
      ],
      sources: [
        { label: "DevOps.com – DevOps Articles", url: "https://devops.com/tag/devops" },
      ],
    },
    {
      id: "devops-weekly-50-redhat-ai",
      image: coverOtel,
      title: "Red Hat AI 3.6 and Autonomous AI Agents",
      excerpt:
        "Red Hat AI 3.6 aims to solve operations and security issues of autonomous AI agents at the infrastructure level.",
      category: "Platform Engineering",
      author: profile.name,
      date: "2026-12-11",
      readTime: "5 min",
      slug: "devops-weekly-50-redhat-ai",
      content: [
        { type: "p", text: "Red Hat AI 3.6 seeks to solve operations and security issues of autonomous AI agents at the infrastructure level. It gives developers more control over these agents and the code they execute." },
        { type: "h2", text: "Challenges for Platform Teams" },
        { type: "ul", items: [
          "Precise control over AI agent execution",
          "Securing AI workloads in production",
          "Model and data governance",
        ]},
        { type: "quote", text: "An autonomous agent without guardrails is an operations risk." },
        { type: "p", text: "Sources: Platform Engineering — DevOps.com." },
      ],
      sources: [
        { label: "Platform Engineering – DevOps.com", url: "https://devops.com/tag/platform-engineering" },
      ],
    },
    {
      id: "devops-weekly-50-copilot",
      image: coverNginx,
      title: "GitHub Copilot News",
      excerpt:
        "Decision models in public preview and GPT-6.3 Astra generally available for agentic coding.",
      category: "AI Tools",
      author: profile.name,
      date: "2026-12-12",
      readTime: "4 min",
      slug: "devops-weekly-50-copilot",
      content: [
        { type: "p", text: "GitHub Copilot evolves with two major announcements: 'decision models' are in public preview via the Copilot SDK and accessible to all clients, and GPT-6.3 Astra is generally available for agentic coding, long tasks and terminal use." },
        { type: "h2", text: "Impact on DevOps Daily Work" },
        { type: "ul", items: [
          "AI-assisted code and IaC script generation",
          "Automation of long tasks via agents",
          "Direct terminal use with Copilot",
        ]},
        { type: "quote", text: "Copilot moves from assistant to agent capable of executing complex tasks." },
        { type: "p", text: "Sources: Changes.Watch — DevOps week 50 digest (57 updates listed)." },
      ],
      sources: [
        { label: "Changes.Watch – DevOps week 50", url: "https://www.changes.watch/weekly/devops/2026-w50" },
      ],
    },
    {
      id: "devops-weekly-50-cicd-ia",
      image: coverGitOps,
      title: "AI-Powered Testing and CI/CD Tools",
      excerpt:
        "Blitzy, Momentic and CircleCI strengthen their platforms with AI-based testing and CI/CD features.",
      category: "CI/CD",
      author: profile.name,
      date: "2026-12-13",
      readTime: "5 min",
      slug: "devops-weekly-50-cicd-ia",
      content: [
        { type: "p", text: "Several testing and CI/CD tools now integrate AI: Blitzy adds test coverage analysis (unit, integration, end-to-end) and generates validated PRs; Momentic automatically runs tests on every pull request; CircleCI extends 'Smarter Testing' to reduce CI/CD costs." },
        { type: "h2", text: "What This Brings" },
        { type: "ul", items: [
          "Automatic detection of test gaps",
          "PR generation to fill coverage gaps",
          "Reduced CI/CD costs through more targeted testing",
        ]},
        { type: "quote", text: "AI-powered testing: fewer regressions, lower costs, more confidence." },
        { type: "p", text: "Sources: DevOps.com and InfoQ DevOps." },
      ],
      sources: [
        { label: "DevOps.com", url: "https://devops.com/" },
        { label: "InfoQ DevOps", url: "https://www.infoq.com/Devops/news/" },
      ],
    },
    {
      id: "devops-weekly-50-tendances",
      image: coverDocker,
      title: "Trends: Platform Engineering, MCP and Cloud Agents",
      excerpt:
        "InfoQ classifies cloud engineering AI agents as 'Early Adopters'. Platform engineering and MCP move to 'Early Majority'. GitOps becomes the norm for Kubernetes delivery.",
      category: "Trends",
      author: profile.name,
      date: "2026-12-13",
      readTime: "6 min",
      slug: "devops-weekly-50-tendances",
      content: [
        { type: "p", text: "According to InfoQ, AI agents for cloud engineering are classified as 'Early Adopters'. Platform engineering and the Model Context Protocol (MCP) move to 'Early Majority'. Another article this week indicates that GitOps has become the norm for Kubernetes delivery." },
        { type: "h2", text: "What This Means in Practice" },
        { type: "ul", items: [
          "Platform engineering: teams build internal platforms for developers",
          "MCP: protocol to connect AI agents to company tools and data",
          "GitOps: the entire Kubernetes cluster state is driven by Git repositories",
        ]},
        { type: "quote", text: "GitOps is no longer an option, it's the Kubernetes delivery standard." },
        { type: "p", text: "Sources: InfoQ Cloud and DevOps Trends 2026, DevOps Trends 2027." },
      ],
      sources: [
        { label: "InfoQ Cloud and DevOps Trends 2026", url: "https://www.infoq.com/articles/cloud-devops-trends-2026/" },
        { label: "DevOps Trends 2027", url: "https://actocodes.hashnode.dev/devops-trends-2027" },
      ],
    },
  ],
};

const postSources: Record<string, BlogSource[]> = {
  "devops-veille-semaine-50-hashicorp": [
    { label: "DevOps.com – News", url: "https://devops.com/category/news" },
    { label: "On Call Brief, semaine 50", url: "https://www.tellerstech.com/on-call-brief-news/2026-W50/" },
  ],
  "devops-veille-semaine-50-mops-stealer": [
    { label: "DevOps.com", url: "https://devops.com/" },
  ],
  "devops-veille-semaine-50-aws-agent": [
    { label: "DevOps.com – DevOps Articles", url: "https://devops.com/tag/devops" },
  ],
  "devops-veille-semaine-50-redhat-ai": [
    { label: "Platform Engineering – DevOps.com", url: "https://devops.com/tag/platform-engineering" },
  ],
  "devops-veille-semaine-50-copilot": [
    { label: "Changes.Watch – digest DevOps semaine 50", url: "https://www.changes.watch/weekly/devops/2026-w50" },
  ],
  "devops-veille-semaine-50-cicd-ia": [
    { label: "DevOps.com", url: "https://devops.com/" },
    { label: "InfoQ DevOps", url: "https://www.infoq.com/Devops/news/" },
  ],
  "devops-veille-semaine-50-tendances": [
    { label: "InfoQ Cloud and DevOps Trends 2026", url: "https://www.infoq.com/articles/cloud-devops-trends-2026/" },
    { label: "DevOps Trends 2027", url: "https://actocodes.hashnode.dev/devops-trends-2027" },
  ],
  "devops-weekly-50-hashicorp": [
    { label: "DevOps.com – News", url: "https://devops.com/category/news" },
    { label: "On Call Brief, week 50", url: "https://www.tellerstech.com/on-call-brief-news/2026-W50/" },
  ],
  "devops-weekly-50-mops-stealer": [
    { label: "DevOps.com", url: "https://devops.com/" },
  ],
  "devops-weekly-50-aws-agent": [
    { label: "DevOps.com – DevOps Articles", url: "https://devops.com/tag/devops" },
  ],
  "devops-weekly-50-redhat-ai": [
    { label: "Platform Engineering – DevOps.com", url: "https://devops.com/tag/platform-engineering" },
  ],
  "devops-weekly-50-copilot": [
    { label: "Changes.Watch – DevOps week 50", url: "https://www.changes.watch/weekly/devops/2026-w50" },
  ],
  "devops-weekly-50-cicd-ia": [
    { label: "DevOps.com", url: "https://devops.com/" },
    { label: "InfoQ DevOps", url: "https://www.infoq.com/Devops/news/" },
  ],
  "devops-weekly-50-tendances": [
    { label: "InfoQ Cloud and DevOps Trends 2026", url: "https://www.infoq.com/articles/cloud-devops-trends-2026/" },
    { label: "DevOps Trends 2027", url: "https://actocodes.hashnode.dev/devops-trends-2027" },
  ],
};

export const getBlogPosts = (locale: Locale): BlogPost[] =>
  blogPosts[locale].map((post) => ({
    ...post,
    sources: postSources[post.id] ?? [],
  }));

