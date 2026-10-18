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
 * Blog — Articles DevOps : trucs utiles pour tous les DevOps et
 * nouvelles de la semaine dans le monde du DevOps.
 * Les nouveaux articles sont des mini-docs personnelles sur des technos
 * découvertes récemment, sans information venant de l'extérieur.
 */
const blogPosts: Record<Locale, BlogPost[]> = {
  fr: [
    {
      id: "devops-outils-indispensables-2026",
      image: coverDocker,
      title: "Les 10 outils DevOps indispensables en 2026",
      excerpt:
        "Une sélection d'outils qui facilitent le quotidien de tout ingénieur DevOps : CI/CD, conteneurs, observabilité, IaC et débogage.",
      category: "Outils",
      author: profile.name,
      date: "2026-01-10",
      readTime: "8 min",
      slug: "devops-outils-indispensables-2026",
      content: [
        {
          type: "p",
          text: "Le métier de DevOps évolue vite, mais certains outils restent incontournables. Voici une sélection de 10 outils qui méritent une place dans votre boîte à outils en 2026.",
        },
        { type: "h2", text: "1. Docker & containerd" },
        {
          type: "p",
          text: "Le standard incontournable pour packager et exécuter des applications de manière cohérente d'un poste à la production.",
        },
        { type: "h2", text: "2. Kubernetes" },
        {
          type: "p",
          text: "L'orchestrateur de conteneurs de référence pour gérer vos workloads à grande échelle.",
        },
        { type: "h2", text: "3. GitHub Actions / GitLab CI" },
        {
          type: "p",
          text: "Pour automatiser vos pipelines de build, test et déploiement directement depuis votre dépôt Git.",
        },
        { type: "h2", text: "4. Terraform / OpenTofu" },
        {
          type: "p",
          text: "L'Infrastructure as Code pour provisionner votre infrastructure de manière déclarative et versionnée.",
        },
        { type: "h2", text: "5. Prometheus & Grafana" },
        {
          type: "p",
          text: "Le duo classique pour collecter et visualiser les métriques de vos systèmes et applications.",
        },
        { type: "h2", text: "6. OpenTelemetry" },
        {
          type: "p",
          text: "Le standard ouvert pour l'instrumentation, la collecte et l'export de données de télémétrie (traces, métriques, logs).",
        },
        { type: "h2", text: "7. Ansible" },
        {
          type: "p",
          text: "Pour la gestion de configuration et l'automatisation sans agent sur vos serveurs.",
        },
        { type: "h2", text: "8. Helm" },
        {
          type: "p",
          text: "Le gestionnaire de paquets Kubernetes pour déployer et gérer vos applications sur un cluster.",
        },
        { type: "h2", text: "9. kubectl" },
        {
          type: "p",
          text: "L'outil en ligne de commande indispensable pour interagir avec vos clusters Kubernetes au quotidien.",
        },
        { type: "h2", text: "10. jq" },
        {
          type: "p",
          text: "Un utilitaire léger et puissant pour manipuler et filtrer du JSON depuis le terminal.",
        },
        { type: "quote", text: "Les meilleurs outils sont ceux qui vous font gagner du temps sans ajouter de complexité." },
      ],
    },
    {
      id: "devops-news-semaine-k8s-ebpf",
      image: coverK8s,
      title: "Nouvelles de la semaine : Kubernetes 1.33 et eBPF",
      excerpt:
        "Kubernetes 1.33 arrive avec de nouvelles fonctionnalités de scheduling, et eBPF continue de s'imposer pour l'observabilité réseau en temps réel.",
      category: "News",
      author: profile.name,
      date: "2026-01-17",
      readTime: "6 min",
      slug: "devops-news-semaine-k8s-ebpf",
      content: [
        {
          type: "p",
          text: "Cette semaine dans l'écosystème Kubernetes et cloud native, deux sujets retiennent l'attention : la sortie prochaine de Kubernetes 1.33 et les avancées d'eBPF pour l'observabilité.",
        },
        { type: "h2", text: "Kubernetes 1.33" },
        {
          type: "p",
          text: "La version 1.33 de Kubernetes introduit des améliorations du scheduler, notamment pour les workloads GPU et l'allocation dynamique de ressources (DRA). Plusieurs bêtas passent en stable, ce qui facilite la gestion des ressources hétérogènes en production.",
        },
        { type: "h2", text: "eBPF pour l'observabilité" },
        {
          type: "p",
          text: "eBPF (extended Berkeley Packet Filter) s'impose comme la technologie de choix pour observer le trafic réseau et les appels système sans instrumentation manuelle. Des outils comme Cilium et Tetragon continuent de gagner du terrain.",
        },
        { type: "ul", items: [
          "DRA (Dynamic Resource Allocation) progresse vers la stabilité dans K8s 1.33",
          "Cilium 1.17 améliore les performances de routage eBPF",
          "Nouveaux profils de sécurité Seccomp par défaut plus stricts",
        ]},
        { type: "p", text: "Restez à jour : testez ces fonctionnalités sur un cluster de staging avant tout déploiement en production." },
      ],
      sources: [
        { label: "Kubernetes 1.33 Release Notes", url: "https://kubernetes.io/blog/2026/01/kubernetes-1-33/" },
        { label: "eBPF Foundation", url: "https://ebpf.io/" },
      ],
    },
    {
      id: "devops-news-semaine-cicd",
      image: coverGitlab,
      title: "Nouvelles de la semaine : GitHub Actions et GitLab CI",
      excerpt:
        "GitHub Actions introduit des runners ARM64 natifs, tandis que GitLab CI renforce ses fonctionnalités de sécurité et de cache.",
      category: "News",
      author: profile.name,
      date: "2026-01-14",
      readTime: "5 min",
      slug: "devops-news-semaine-cicd",
      content: [
        {
          type: "p",
          text: "Les deux principales plateformes CI/CD du marché annoncent des mises à jour notables cette semaine, avec un accent sur la performance et la sécurité.",
        },
        { type: "h2", text: "GitHub Actions" },
        {
          type: "p",
          text: "GitHub déploie des runners hébergés ARM64 natifs, permettant de build et tester vos applications sur des architectures Apple Silicon et Graviton sans émulation.",
        },
        { type: "h2", text: "GitLab CI" },
        {
          type: "p",
          text: "GitLab renforce son intégration de sécurité (SAST, DAST) directement dans les pipelines, avec un cache amélioré pour réduire les temps de build.",
        },
        { type: "ul", items: [
          "Runners GitHub Actions ARM64 disponibles pour tous les plans",
          "GitLab CI : nouveau cache compartimenté par branche",
          "Détection de secrets poussée en temps réel dans les merge requests",
        ]},
        { type: "quote", text: "Une CI rapide et sécurisée est le fondement d'un déploiement continu fiable." },
      ],
      sources: [
        { label: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions" },
        { label: "GitLab CI/CD Documentation", url: "https://docs.gitlab.com/ee/ci/" },
      ],
    },
    {
      id: "devops-news-semaine-observability",
      image: coverOtel,
      title: "Nouvelles de la semaine : OpenTelemetry et observabilité",
      excerpt:
        "OpenTelemetry progresse vers la stabilité pour le zero-code instrumentation, et de nouveaux backends s'alignent sur le standard.",
      category: "News",
      author: profile.name,
      date: "2026-01-12",
      readTime: "7 min",
      slug: "devops-news-semaine-observability",
      content: [
        {
          type: "p",
          text: "L'observabilité continue sa mutation avec OpenTelemetry, qui simplifie l'instrumentation sans modification de code, et de nouveaux backends qui adoptent le standard.",
        },
        { type: "h2", text: "Zero-code instrumentation" },
        {
          type: "p",
          text: "OpenTelemetry propose désormais l'instrumentation automatique pour plusieurs langages sans ligne de code supplémentaire, réduisant la barrière d'entrée pour l'observabilité.",
        },
        { type: "h2", text: "eBPF et traces distribuées" },
        {
          type: "p",
          text: "L'association eBPF + OpenTelemetry permet de collecter des traces distribuées directement au niveau du noyau, avec un impact minimal sur les performances.",
        },
        { type: "ul", items: [
          "OpenTelemetry Zero-code : support étendu pour Java, Python et Node.js",
          "Nouveaux backends compatibles OTel : Grafana Tempo, Honeycomb, Datadog",
          "Réduction de l'overhead de traçage grâce à eBPF",
        ]},
        { type: "p", text: "Si vous ne l'avez pas encore fait, commencez par instrumenter un service critique avec OpenTelemetry pour mesurer le gain en visibilité." },
      ],
      sources: [
        { label: "OpenTelemetry Zero-code Instrumentation", url: "https://opentelemetry.io/docs/zero-code/" },
        { label: "OpenTelemetry Collector", url: "https://opentelemetry.io/docs/collector/" },
      ],
    },
    {
      id: "devops-astuce-debug-reseau-k8s",
      image: coverNginx,
      title: "Astuce DevOps : déboguer le réseau Kubernetes avec kubectl debug",
      excerpt:
        "Utiliser `kubectl debug` pour lancer un conteneur éphémère dans un pod existant et diagnostiquer les problèmes de connectivité réseau.",
      category: "Astuce",
      author: profile.name,
      date: "2026-01-08",
      readTime: "4 min",
      slug: "devops-astuce-debug-reseau-k8s",
      content: [
        {
          type: "p",
          text: "Quand un pod ne peut pas joindre un service ou une base de données, le diagnostic réseau dans Kubernetes peut être fastidieux. `kubectl debug` offre une méthode rapide pour inspecter le réseau sans modifier le pod cible.",
        },
        { type: "h2", text: "L'astuce" },
        {
          type: "code",
          language: "bash",
          code: "# Lancer un conteneur de débogage dans le namespace du pod\nkubectl debug -it mon-pod --image=nicolaka/netshoot --share-processes --target=mon-conteneur\n\n# Dans le conteneur de débogage, tester la connectivité\ndig mon-service.mon-namespace.svc.cluster.local\ncurl -v http://mon-service:8080\nnc -zv base-de-donnees 5432",
        },
        { type: "h2", text: "Pourquoi c'est utile" },
        {
          type: "ul", items: [
            "Aucune modification du pod de production n'est nécessaire",
            "nicolaka/netshoot inclut dig, curl, nc, tcpdump, et bien plus",
            "Le conteneur est éphémère : il disparaît une fois le débogage terminé",
          ]},
        { type: "quote", text: "Toujours nettoyer les ressources de débogage après usage pour éviter d'encombrer le cluster." },
      ],
      sources: [
        { label: "Kubernetes Docs — Debug Running Pods", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/" },
      ],
    },
    {
      id: "devops-news-semaine-iac-opentofu",
      image: coverGitOps,
      title: "Nouvelles de la semaine : OpenTofu, Terraform et Pulumi",
      excerpt:
        "OpenTofu 1.9 stabilise le chiffrement d'état, Terraform évolue vers de nouveaux providers, et Pulumi renforce son support Python.",
      category: "News",
      author: profile.name,
      date: "2026-01-05",
      readTime: "6 min",
      slug: "devops-news-semaine-iac-opentofu",
      content: [
        {
          type: "p",
          text: "L'Infrastructure as Code reste au cœur des pratiques DevOps. Cette semaine, OpenTofu, Terraform et Pulumi annoncent des avancées significatives.",
        },
        { type: "h2", text: "OpenTofu 1.9" },
        {
          type: "p",
          text: "OpenTofu, le fork ouvert de Terraform, stabilise le chiffrement d'état et améliore les performances de planification sur de gros états.",
        },
        { type: "h2", text: "Terraform et Pulumi" },
        {
          type: "p",
          text: "Terraform introduit de nouveaux providers cloud, tandis que Pulumi renforce son SDK Python pour l'IaC côté data et ML.",
        },
        { type: "ul", items: [
          "OpenTofu 1.9 : state encryption stable et plan plus rapide",
          "Nouveaux providers Terraform pour Azure AI et AWS Bedrock",
          "Pulumi Python SDK : meilleur support pour les workloads ML",
        ]},
        { type: "p", text: "Quel que soit votre outil IaC, revue de code et tests d'état doivent faire partie de votre pipeline CI/CD." },
      ],
      sources: [
        { label: "OpenTofu Documentation", url: "https://opentofu.org/docs/" },
        { label: "Terraform Registry", url: "https://registry.terraform.io/" },
        { label: "Pulumi Documentation", url: "https://www.pulumi.com/docs/" },
      ],
    },
    {
      id: "decouverte-mdocs",
      image: coverNginx,
      title: "Découverte de Mdocs pour documenter mes projets",
      excerpt:
        "Mini-doc personnelle sur Mdocs, un outil que je viens de découvrir pour rédiger la documentation de mes projets de façon simple et structurée.",
      category: "Découverte",
      author: profile.name,
      date: "2026-01-20",
      readTime: "5 min",
      slug: "decouverte-mdocs",
      content: [
        {
          type: "p",
          text: "Je viens de découvrir Mdocs, un outil léger pour générer de la documentation à partir de fichiers Markdown. Voici mon retour d'expérience personnel, sans référence à une documentation externe.",
        },
        { type: "h2", text: "Pourquoi Mdocs" },
        {
          type: "p",
          text: "J'avais besoin d'un moyen simple de documenter mes projets sans installer une usine à gaz. Mdocs permet de transformer des fichiers Markdown en un site de documentation statique, facile à héberger.",
        },
        { type: "h2", text: "Comment je l'utilise" },
        {
          type: "ul", items: [
            "Écrire la documentation en Markdown dans un dossier /docs",
            "Lancer Mdocs pour générer le site HTML",
            "Déployer le résultat sur n'importe quel hébergement statique",
          ]},
        { type: "h2", text: "Ce que j'en retiens" },
        {
          type: "p",
          text: "C'est un outil rapide à prendre en main, idéal pour les petits et moyens projets qui veulent une documentation propre sans complexité.",
        },
      ],
      sources: [],
    },
    {
      id: "cicd-github-registry-watchover",
      image: coverGitlab,
      title: "CI/CD maison : Registry GitHub, token et agent watchover avec rollback",
      excerpt:
        "Comment j'utilise le registry GitHub avec un github_token pour enregistrer des images, et un agent watchover sur le serveur pour pull l'image et gérer le rollback.",
      category: "CI/CD",
      author: profile.name,
      date: "2026-01-18",
      readTime: "7 min",
      slug: "cicd-github-registry-watchover",
      content: [
        {
          type: "p",
          text: "J'ai récemment mis en place un flux CI/CD personnel utilisant le registry de GitHub pour stocker mes images Docker, et un agent watchover sur le serveur pour récupérer et déployer ces images, avec possibilité de rollback.",
        },
        { type: "h2", text: "Enregistrement d'image avec github_token" },
        {
          type: "p",
          text: "Le registry GitHub permet de pousser des images Docker authentifiées via un Personal Access Token (github_token). Voici le flux que j'utilise :",
        },
        { type: "code", language: "bash", code: "# Se connecter au registry GitHub\necho $GITHUB_TOKEN | docker login ghcr.io -u $GITHUB_USERNAME --password-stdin\n\n# Construire et taguer l'image\ndocker build -t ghcr.io/monutilisateur/monapp:latest .\n\ndocker push ghcr.io/monutilisateur/monapp:latest" },
        { type: "h2", text: "Agent watchover sur le serveur" },
        {
          type: "p",
          text: "Sur le serveur de production, un agent watchover surveille le registry et pull automatiquement la nouvelle image lorsqu'elle est disponible. Il peut aussi effectuer un rollback vers la version précédente en cas de problème.",
        },
        { type: "ul", items: [
          "Watchover surveille les nouveaux tags sur ghcr.io",
          "Pull automatique de l'image sur le serveur",
          "Redémarrage du conteneur avec la nouvelle version",
          "Rollback possible vers la version précédente en un clic",
        ]},
        { type: "h2", text: "Avantages de ce flux" },
        {
          type: "p",
          text: "Simple à mettre en place, sans infrastructure lourde, et adapté aux projets personnels ou aux petites équipes.",
        },
      ],
      sources: [],
    },
    {
      id: "jenkins-pipelines-bonnes-pratiques",
      image: coverDocker,
      title: "Jenkins : créer ses pipelines et bonnes pratiques",
      excerpt:
        "Comment exécuter des pipelines dans Jenkins, structurer les étapes et appliquer quelques bonnes pratiques d'intégration continue découvertes récemment.",
      category: "CI/CD",
      author: profile.name,
      date: "2026-01-15",
      readTime: "8 min",
      slug: "jenkins-pipelines-bonnes-pratiques",
      content: [
        {
          type: "p",
          text: "Je viens de découvrir Jenkins et la création de pipelines CI/CD. Voici comment je structure mes pipelines et quelles bonnes pratiques j'applique.",
        },
        { type: "h2", text: "Structure d'un pipeline Jenkins" },
        {
          type: "code", language: "groovy", code: "pipeline {\n    agent any\n\n    stages {\n        stage('Build') {\n            steps {\n                sh 'docker build -t monapp:latest .'\n            }\n        }\n        stage('Test') {\n            steps {\n                sh 'docker run monapp:latest npm test'\n            }\n        }\n        stage('Deploy') {\n            steps {\n                sh './deploy.sh'\n            }\n        }\n    }\n\n    post {\n        failure {\n            mail to: 'team@example.com', subject: 'Pipeline Échoué'\n        }\n    }\n}" },
        { type: "h2", text: "Étapes clés à suivre" },
        {
          type: "ol", items: [
            "Déclarer l'agent (où s'exécute le pipeline)",
            "Définir les stages (Build, Test, Deploy...)",
            "Ajouter des steps concrets dans chaque stage",
            "Configurer les actions post-pipeline (notifications, nettoyage)",
          ]},
        { type: "h2", text: "Bonnes pratiques" },
        {
          type: "ul", items: [
            "Un stage = une responsabilité",
            "Toujours gérer les échecs (post { failure { ... } })",
            "Ne pas mettre de secrets en dur dans le Jenkinsfile",
            "Utiliser des paramètres pour rendre le pipeline réutilisable",
          ]},
      ],
      sources: [],
    },
  ],
  en: [
    {
      id: "devops-essential-tools-2026",
      image: coverDocker,
      title: "10 Essential DevOps Tools in 2026",
      excerpt:
        "A selection of tools that make every DevOps engineer's daily life easier: CI/CD, containers, observability, IaC, and debugging.",
      category: "Tools",
      author: profile.name,
      date: "2026-01-10",
      readTime: "8 min",
      slug: "devops-essential-tools-2026",
      content: [
        {
          type: "p",
          text: "The DevOps role evolves quickly, but some tools remain essential. Here is a selection of 10 tools that deserve a place in your toolbox in 2026.",
        },
        { type: "h2", text: "1. Docker & containerd" },
        {
          type: "p",
          text: "The undisputed standard for packaging and running applications consistently from a workstation to production.",
        },
        { type: "h2", text: "2. Kubernetes" },
        {
          type: "p",
          text: "The reference container orchestrator for managing your workloads at scale.",
        },
        { type: "h2", text: "3. GitHub Actions / GitLab CI" },
        {
          type: "p",
          text: "To automate your build, test, and deployment pipelines directly from your Git repository.",
        },
        { type: "h2", text: "4. Terraform / OpenTofu" },
        {
          type: "p",
          text: "Infrastructure as Code to provision your infrastructure declaratively and in a versioned manner.",
        },
        { type: "h2", text: "5. Prometheus & Grafana" },
        {
          type: "p",
          text: "The classic duo to collect and visualize metrics of your systems and applications.",
        },
        { type: "h2", text: "6. OpenTelemetry" },
        {
          type: "p",
          text: "The open standard for instrumentation, collection, and export of telemetry data (traces, metrics, logs).",
        },
        { type: "h2", text: "7. Ansible" },
        {
          type: "p",
          text: "For configuration management and agentless automation on your servers.",
        },
        { type: "h2", text: "8. Helm" },
        {
          type: "p",
          text: "The Kubernetes package manager to deploy and manage your applications on a cluster.",
        },
        { type: "h2", text: "9. kubectl" },
        {
          type: "p",
          text: "The essential command-line tool to interact with your Kubernetes clusters on a daily basis.",
        },
        { type: "h2", text: "10. jq" },
        {
          type: "p",
          text: "A lightweight and powerful utility to manipulate and filter JSON from the terminal.",
        },
        { type: "quote", text: "The best tools are those that save you time without adding complexity." },
      ],
    },
    {
      id: "devops-weekly-news-k8s-ebpf",
      image: coverK8s,
      title: "Weekly News: Kubernetes 1.33 and eBPF",
      excerpt:
        "Kubernetes 1.33 arrives with new scheduling features, and eBPF continues to establish itself for real-time network observability.",
      category: "News",
      author: profile.name,
      date: "2026-01-17",
      readTime: "6 min",
      slug: "devops-weekly-news-k8s-ebpf",
      content: [
        {
          type: "p",
          text: "This week in the Kubernetes and cloud native ecosystem, two topics stand out: the upcoming release of Kubernetes 1.33 and eBPF advancements for observability.",
        },
        { type: "h2", text: "Kubernetes 1.33" },
        {
          type: "p",
          text: "Kubernetes version 1.33 introduces scheduler improvements, particularly for GPU workloads and dynamic resource allocation (DRA). Several betas move to stable, making heterogeneous infrastructure management easier in production.",
        },
        { type: "h2", text: "eBPF for Observability" },
        {
          type: "p",
          text: "eBPF (extended Berkeley Packet Filter) is establishing itself as the technology of choice for observing network traffic and system calls without manual instrumentation. Tools like Cilium and Tetragon continue to gain ground.",
        },
        { type: "ul", items: [
          "DRA (Dynamic Resource Allocation) moves toward stability in K8s 1.33",
          "Cilium 1.17 improves eBPF routing performance",
          "New default Seccomp security profiles, stricter by default",
        ]},
        { type: "p", text: "Stay up to date: test these features on a staging cluster before any production rollout." },
      ],
      sources: [
        { label: "Kubernetes 1.33 Release Notes", url: "https://kubernetes.io/blog/2026/01/kubernetes-1-33/" },
        { label: "eBPF Foundation", url: "https://ebpf.io/" },
      ],
    },
    {
      id: "devops-weekly-news-cicd",
      image: coverGitlab,
      title: "Weekly News: GitHub Actions and GitLab CI",
      excerpt:
        "GitHub Actions introduces native ARM64 runners, while GitLab CI strengthens security and caching features.",
      category: "News",
      author: profile.name,
      date: "2026-01-14",
      readTime: "5 min",
      slug: "devops-weekly-news-cicd",
      content: [
        {
          type: "p",
          text: "The two main CI/CD platforms on the market announce notable updates this week, with a focus on performance and security.",
        },
        { type: "h2", text: "GitHub Actions" },
        {
          type: "p",
          text: "GitHub deploys native ARM64 hosted runners, allowing you to build and test your applications on Apple Silicon and Graviton architectures without emulation.",
        },
        { type: "h2", text: "GitLab CI" },
        {
          type: "p",
          text: "GitLab strengthens security integration (SAST, DAST) directly in pipelines, with improved caching to reduce build times.",
        },
        { type: "ul", items: [
          "GitHub Actions ARM64 runners available for all plans",
          "GitLab CI: new branch-scoped cache",
          "Secret detection pushed in real time within merge requests",
        ]},
        { type: "quote", text: "A fast and secure CI is the foundation of reliable continuous deployment." },
      ],
      sources: [
        { label: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions" },
        { label: "GitLab CI/CD Documentation", url: "https://docs.gitlab.com/ee/ci/" },
      ],
    },
    {
      id: "devops-weekly-news-observability",
      image: coverOtel,
      title: "Weekly News: OpenTelemetry and Observability",
      excerpt:
        "OpenTelemetry progresses toward stability for zero-code instrumentation, and new backends align with the standard.",
      category: "News",
      author: profile.name,
      date: "2026-01-12",
      readTime: "7 min",
      slug: "devops-weekly-news-observability",
      content: [
        {
          type: "p",
          text: "Observability continues its transformation with OpenTelemetry, which simplifies instrumentation without code changes, and new backends adopting the standard.",
        },
        { type: "h2", text: "Zero-code Instrumentation" },
        {
          type: "p",
          text: "OpenTelemetry now offers automatic instrumentation for several languages without additional code, lowering the barrier to entry for observability.",
        },
        { type: "h2", text: "eBPF and Distributed Tracing" },
        {
          type: "p",
          text: "The combination of eBPF + OpenTelemetry allows collecting distributed traces directly at the kernel level, with minimal performance impact.",
        },
        { type: "ul", items: [
          "OpenTelemetry Zero-code: extended support for Java, Python, and Node.js",
          "New OTel-compatible backends: Grafana Tempo, Honeycomb, Datadog",
          "Reduced tracing overhead thanks to eBPF",
        ]},
        { type: "p", text: "If you haven't already, start by instrumenting a critical service with OpenTelemetry to measure the visibility gain." },
      ],
      sources: [
        { label: "OpenTelemetry Zero-code Instrumentation", url: "https://opentelemetry.io/docs/zero-code/" },
        { label: "OpenTelemetry Collector", url: "https://opentelemetry.io/docs/collector/" },
      ],
    },
    {
      id: "devops-tip-debug-network-k8s",
      image: coverNginx,
      title: "DevOps Tip: Debug Kubernetes Networking with kubectl debug",
      excerpt:
        "Use `kubectl debug` to launch an ephemeral container in an existing pod and diagnose connectivity issues.",
      category: "Tip",
      author: profile.name,
      date: "2026-01-08",
      readTime: "4 min",
      slug: "devops-tip-debug-network-k8s",
      content: [
        {
          type: "p",
          text: "When a pod cannot reach a service or database, network diagnostics in Kubernetes can be tedious. `kubectl debug` offers a quick method to inspect the network without modifying the target pod.",
        },
        { type: "h2", text: "The Trick" },
        {
          type: "code",
          language: "bash",
          code: "# Launch a debug container in the pod's namespace\nkubectl debug -it my-pod --image=nicolaka/netshoot --share-processes --target=my-container\n\n# Inside the debug container, test connectivity\ndig my-service.my-namespace.svc.cluster.local\ncurl -v http://my-service:8080\nnc -zv database 5432",
        },
        { type: "h2", text: "Why It's Useful" },
        {
          type: "ul", items: [
            "No modification of the production pod is required",
            "nicolaka/netshoot includes dig, curl, nc, tcpdump, and more",
            "The container is ephemeral: it disappears once debugging is done",
          ]},
        { type: "quote", text: "Always clean up debugging resources after use to avoid cluttering the cluster." },
      ],
      sources: [
        { label: "Kubernetes Docs — Debug Running Pods", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/" },
      ],
    },
    {
      id: "devops-weekly-news-iac-opentofu",
      image: coverGitOps,
      title: "Weekly News: OpenTofu, Terraform and Pulumi",
      excerpt:
        "OpenTofu 1.9 stabilizes state encryption, Terraform evolves with new providers, and Pulumi strengthens Python support.",
      category: "News",
      author: profile.name,
      date: "2026-01-05",
      readTime: "6 min",
      slug: "devops-weekly-news-iac-opentofu",
      content: [
        {
          type: "p",
          text: "Infrastructure as Code remains at the heart of DevOps practices. This week, OpenTofu, Terraform, and Pulumi announce significant advancements.",
        },
        { type: "h2", text: "OpenTofu 1.9" },
        {
          type: "p",
          text: "OpenTofu, the open source fork of Terraform, stabilizes state encryption and improves planning performance on large states.",
        },
        { type: "h2", text: "Terraform and Pulumi" },
        {
          type: "p",
          text: "Terraform introduces new cloud providers, while Pulumi strengthens its Python SDK for data and ML workloads.",
        },
        { type: "ul", items: [
          "OpenTofu 1.9: stable state encryption and faster plan",
          "New Terraform providers for Azure AI and AWS Bedrock",
          "Pulumi Python SDK: improved support for ML workloads",
        ]},
        { type: "p", text: "Whatever your IaC tool, code reviews and state tests should be part of your CI/CD pipeline." },
      ],
      sources: [
        { label: "OpenTofu Documentation", url: "https://opentofu.org/docs/" },
        { label: "Terraform Registry", url: "https://registry.terraform.io/" },
        { label: "Pulumi Documentation", url: "https://www.pulumi.com/docs/" },
      ],
    },
    {
      id: "discovery-mdocs",
      image: coverNginx,
      title: "Discovering Mdocs for Project Documentation",
      excerpt:
        "Personal mini-doc about Mdocs, a tool I recently discovered to document my projects in a simple and structured way.",
      category: "Discovery",
      author: profile.name,
      date: "2026-01-20",
      readTime: "5 min",
      slug: "discovery-mdocs",
      content: [
        {
          type: "p",
          text: "I recently discovered Mdocs, a lightweight tool to generate documentation from Markdown files. Here is my personal feedback, without referencing external documentation.",
        },
        { type: "h2", text: "Why Mdocs" },
        {
          type: "p",
          text: "I needed a simple way to document my projects without setting up a heavy solution. Mdocs transforms Markdown files into a static documentation site, easy to host anywhere.",
        },
        { type: "h2", text: "How I Use It" },
        {
          type: "ul", items: [
            "Write documentation in Markdown inside a /docs folder",
            "Run Mdocs to generate the static HTML site",
            "Deploy the result on any static hosting",
          ]},
        { type: "h2", text: "What I Learned" },
        {
          type: "p",
          text: "It's quick to pick up, ideal for small and medium projects that want clean documentation without complexity.",
        },
      ],
      sources: [],
    },
    {
      id: "cicd-github-registry-watchover",
      image: coverGitlab,
      title: "DIY CI/CD: GitHub Registry, token and watchover agent with rollback",
      excerpt:
        "How I use the GitHub Container Registry with a github_token to push images, and a watchover agent on the server to pull images and handle rollback.",
      category: "CI/CD",
      author: profile.name,
      date: "2026-01-18",
      readTime: "7 min",
      slug: "cicd-github-registry-watchover",
      content: [
        {
          type: "p",
          text: "I recently set up a personal CI/CD flow using GitHub Container Registry to store Docker images, and a watchover agent on the server to pull and deploy these images, with rollback capability.",
        },
        { type: "h2", text: "Pushing Images with github_token" },
        {
          type: "p",
          text: "GitHub Container Registry allows pushing Docker images authenticated via a Personal Access Token (github_token). Here is the flow I use:",
        },
        { type: "code", language: "bash", code: "# Log in to GitHub Container Registry\necho $GITHUB_TOKEN | docker login ghcr.io -u $GITHUB_USERNAME --password-stdin\n\n# Build and tag the image\ndocker build -t ghcr.io/myuser/myapp:latest .\n\ndocker push ghcr.io/myuser/myapp:latest" },
        { type: "h2", text: "Watchover Agent on the Server" },
        {
          type: "p",
          text: "On the production server, a watchover agent monitors the registry and automatically pulls the new image when available. It can also rollback to the previous version if something goes wrong.",
        },
        { type: "ul", items: [
          "Watchover watches for new tags on ghcr.io",
          "Automatic image pull on the server",
          "Container restart with the new version",
          "One-click rollback to the previous version",
        ]},
        { type: "h2", text: "Benefits of This Flow" },
        {
          type: "p",
          text: "Simple to set up, no heavy infrastructure, suitable for personal projects or small teams.",
        },
      ],
      sources: [],
    },
    {
      id: "jenkins-pipelines-best-practices",
      image: coverDocker,
      title: "Jenkins: Creating Pipelines and Best Practices",
      excerpt:
        "How to run pipelines in Jenkins, structure stages, and apply some CI/CD best practices I recently discovered.",
      category: "CI/CD",
      author: profile.name,
      date: "2026-01-15",
      readTime: "8 min",
      slug: "jenkins-pipelines-best-practices",
      content: [
        {
          type: "p",
          text: "I recently discovered Jenkins and pipeline creation. Here is how I structure my pipelines and the best practices I apply.",
        },
        { type: "h2", text: "Jenkins Pipeline Structure" },
        {
          type: "code", language: "groovy", code: "pipeline {\n    agent any\n\n    stages {\n        stage('Build') {\n            steps {\n                sh 'docker build -t myapp:latest .'\n            }\n        }\n        stage('Test') {\n            steps {\n                sh 'docker run myapp:latest npm test'\n            }\n        }\n        stage('Deploy') {\n            steps {\n                sh './deploy.sh'\n            }\n        }\n    }\n\n    post {\n        failure {\n            mail to: 'team@example.com', subject: 'Pipeline Failed'\n        }\n    }\n}" },
        { type: "h2", text: "Key Steps to Follow" },
        {
          type: "ol", items: [
            "Declare the agent (where the pipeline runs)",
            "Define stages (Build, Test, Deploy...)",
            "Add concrete steps in each stage",
            "Configure post-pipeline actions (notifications, cleanup)",
          ]},
        { type: "h2", text: "Best Practices" },
        {
          type: "ul", items: [
            "One stage = one responsibility",
            "Always handle failures (post { failure { ... } })",
            "Never hardcode secrets in the Jenkinsfile",
            "Use parameters to make the pipeline reusable",
          ]},
      ],
      sources: [],
    },
  ],
};

const postSources: Record<string, BlogSource[]> = {
  "devops-news-semaine-k8s-ebpf": [
    { label: "Kubernetes 1.33 Release Notes", url: "https://kubernetes.io/blog/2026/01/kubernetes-1-33/" },
    { label: "eBPF Foundation", url: "https://ebpf.io/" },
  ],
  "devops-news-semaine-cicd": [
    { label: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions" },
    { label: "GitLab CI/CD Documentation", url: "https://docs.gitlab.com/ee/ci/" },
  ],
  "devops-news-semaine-observability": [
    { label: "OpenTelemetry Zero-code Instrumentation", url: "https://opentelemetry.io/docs/zero-code/" },
    { label: "OpenTelemetry Collector", url: "https://opentelemetry.io/docs/collector/" },
  ],
  "devops-astuce-debug-reseau-k8s": [
    { label: "Kubernetes Docs — Debug Running Pods", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/" },
  ],
  "devops-news-semaine-iac-opentofu": [
    { label: "OpenTofu Documentation", url: "https://opentofu.org/docs/" },
    { label: "Terraform Registry", url: "https://registry.terraform.io/" },
    { label: "Pulumi Documentation", url: "https://www.pulumi.com/docs/" },
  ],
  "devops-weekly-news-k8s-ebpf": [
    { label: "Kubernetes 1.33 Release Notes", url: "https://kubernetes.io/blog/2026/01/kubernetes-1-33/" },
    { label: "eBPF Foundation", url: "https://ebpf.io/" },
  ],
  "devops-weekly-news-cicd": [
    { label: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions" },
    { label: "GitLab CI/CD Documentation", url: "https://docs.gitlab.com/ee/ci/" },
  ],
  "devops-weekly-news-observability": [
    { label: "OpenTelemetry Zero-code Instrumentation", url: "https://opentelemetry.io/docs/zero-code/" },
    { label: "OpenTelemetry Collector", url: "https://opentelemetry.io/docs/collector/" },
  ],
  "devops-tip-debug-network-k8s": [
    { label: "Kubernetes Docs — Debug Running Pods", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/" },
  ],
  "devops-weekly-news-iac-opentofu": [
    { label: "OpenTofu Documentation", url: "https://opentofu.org/docs/" },
    { label: "Terraform Registry", url: "https://registry.terraform.io/" },
    { label: "Pulumi Documentation", url: "https://www.pulumi.com/docs/" },
  ],
};

export const getBlogPosts = (locale: Locale): BlogPost[] =>
  blogPosts[locale].map((post) => ({
    ...post,
    sources: postSources[post.id] ?? [],
  }));
