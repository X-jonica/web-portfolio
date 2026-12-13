import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Base de connaissances du portfolio pour le chatbot
 * Contient toutes les données du site : profil, projets, blog, skills, expérience
 */
const PORTFOLIO_KNOWLEDGE = `
# Portfolio de Jonica HENINTSOA Hasimanitriniaina

## Profil Personnel
- **Nom complet** : HENINTSOA Hasimanitriniaina Jonica
- **Handle** : j0n1c4
- **Titre** : Développeur FullStack & DevOps Engineer
- **Localisation** : Fianarantsoa, Madagascar
- **Formation** : École de Management et d'Innovation Technologique (EMIT) — Modélisation et Ingénierie Informatique (depuis 2022)
- **Disponibilité** : Disponible pour de nouveaux projets
- **Contact** :
  - Email : jonicahenintsoa@gmail.com
  - Téléphone : +261 38 67 775 24
  - LinkedIn : https://www.linkedin.com/in/jonica-henintsoa-96a198357/
  - GitHub : https://github.com/j0n1c4
  - CV : https://cvdesignr.com/p/689d9cab81e04

## À propos
Développeur full-stack & DevOps : j'automatise le flux du dev au déploiement — pour assurer un MVP (Minimum Viable Product) à temps avec l'approche agile entre client et l'équipe de dev, en appliquant ainsi le principe du Continuous Integration / Continuous Delivery.

J'ai travaillé avec de nombreuses équipes sur la plupart de mes projets professionnels, et l'expérience en équipe m'a permis de développer mes compétences relationnelles et mon sens de l'organisation.

Les projets AgroEsthet et MadAtlas sont deux de mes réalisations en équipe que je vous invite à découvrir.

**Objectif professionnel** : Grandir professionnellement au quotidien, aux côtés des meilleurs, et repousser mes limites.

## Compétences Techniques

### DEV (Frontend + Backend + Data)
- **Frontend** : Next.js, React, TypeScript, TanStack Query, Tailwind CSS, Vite, Vanilla JS, Zod, Husky
- **Backend & Data** : NestJS, Node.js, Python, PostgreSQL, MySQL, REST, GraphQL, Drizzle ORM, bcryptjs, JWT

### DEVOPS (CI/CD + Infrastructure)
- **CI/CD & Automatisation** : GitHub Actions, GitLab CI, Jenkins, Ansible, GitOps
- **Infrastructure** : Docker, Kubernetes, Nginx, Linux, Keycloak, Bash, Docker Compose

## Statistiques du site
- 36 technologies maîtrisées
- 5 réalisations professionnelles
- 2 prix en hackathon
- 2+ années d'expérience
- 10+ réalisations livrées
- 4 réalisations professionnelles

## RÉALISATIONS (Projets)

### 1. e-auto-code — Assistant intelligent pour le code de la route à Madagascar
- **Rôle** : Développeur Fullstack & DevOps
- **Description** : Plateforme complète d'apprentissage et de préparation au code de la route à Madagascar. Assistant conversationnel basé sur l'IA (Gemini, Groq, Cloudflare Workers AI, OpenRouter avec bascule automatique), authentification OTP par email, rôles d'usager (conducteur, passager, piéton, citoyen), espace administrateur pour gérer les utilisateurs et importer des leçons PDF.
- **Stack** : React 18, TypeScript, Tailwind CSS, React Router, TanStack Query, i18next, Node.js, Express, PostgreSQL, Drizzle ORM, Gemini API, bcryptjs, JWT, Zod, Vercel
- **URL** : https://e-auto-code-frontend-gamma.vercel.app/
- **Tags** : React, TypeScript, Node.js, Express, PostgreSQL, Gemini AI, Drizzle ORM, Vercel

### 2. AgroEsthet — Plateforme de recherche sur l'agro-esthétique (projet ANR)
- **Rôle** : Développeur Fullstack & DevOps
- **Description** : Projet de recherche-action financé par l'ANR pour faire reconnaître la beauté des paysages agraires produits par des pratiques respectueuses de l'environnement en Inde et à Madagascar. Gestion des publications scientifiques, articles de vulgarisation, événements et ressources multimedia, stockage objet Minio, déploiement conteneurisé.
- **Stack** : Next.js, TypeScript, Express.js, MySQL, Minio, Tailwind CSS, Shadcn UI, Docker
- **URL** : https://agroesthet.org/
- **Équipe** : ADRIAMBOLANIRINA Nasandratra "Bruhar's"

### 3. MadAtlas — Filière de formation en cartographie numérique
- **Rôle** : Développeur Fullstack
- **Description** : Né de l'appel à projets PeA de l'AFD, construction et animation d'une filière de formation et de recherche en cartographie numérique appliquée au développement durable (Licence, Master, Doctorat) à l'Université de Fianarantsoa. Partenariat avec l'Université Gustave Eiffel, l'IRD, l'Université Bordeaux Montaigne et MAROLOOK Fianarantsoa.
- **Stack** : Next.js, TypeScript, Express.js, PostgreSQL, Minio, Tailwind CSS, Shadcn UI, Docker
- **URL** : https://madatlas.mg/
- **Équipe** : Bruhar's, Minosoa (MAROLOOK)

### 4. Keho — Plateforme de notification et d'alerte pour urgences
- **Rôle** : Lead développeur Mobile & Keycloak
- **Description** : Notifications et alertes en temps réel pour informer les utilisateurs des situations d'urgence, événements critiques ou mises à jour importantes. Communication rapide entre autorités, organisations et public. Encadrement équipe sur React Native et authentification Keycloak.
- **Stack** : React Native, NestJS, PostgreSQL, Keycloak, Microservices, Minio, TanStack Query, Zustand, Husky
- **GitHub** : https://github.com/j0n1c4
- **Équipe** : 12+ membres (Bruhar's, Kevin Rand, Kaiser, Shania, Erwan, Mihaingo Andiniaina, Maminiaina Indrafo, Alain Patrick, Miarisoa Faniry, Mirado, Laiscia, etc.)

### 5. Connecter IA — Plateforme du colloque scientifique international sur l'IA en éducation
- **Rôle** : Développeur Backend & DevOps
- **Description** : Colloque scientifique international (23–24 mars 2027, Madagascar) organisé par le CREM avec l'IFADEM et l'OIF. Plateforme de soumission des propositions, évaluation par le comité scientifique, inscriptions, et infrastructure de déploiement.
- **Stack** : NestJS, PostgreSQL, Docker, Nginx, GitOps, Next.js, Passerelle de paiement, HTTPS
- **URL** : https://connecter-ia.mg/

### 6. Torolalana IA — Assistant intelligent de mobilité urbaine pour Fianarantsoa
- **Rôle** : Développeur Frontend
- **Description** : Né du Hackathon Libre Tech Madagascar (EMIHACK 4.0). Fluidifie le transport en commun (taxi-be, taxi-collectif, varamba) grâce à un moteur de routage basé sur Dijkstra, interface cartographique interactive, assistant IA bilingue malgache/français, tableau de bord pour autorités locales.
- **Stack** : React, TypeScript, Tailwind CSS 4, shadcn/ui, NestJS, Leaflet, Three.js, GSAP, Dijkstra, OpenStreetMap, Python, PostgreSQL
- **GitHub** : https://github.com/ScorpionEMIT/frontend
- **Tags** : React, NestJS, Leaflet, Dijkstra, PostgreSQL

### 7. Pandemio Tech — Plateforme de gestion des épidémies (2e prix EMIHACK 3.0)
- **Rôle** : Développeur Frontend
- **Description** : Plateforme dédiée à la gestion des épidémies mondiales, Big Data et IA pour visualisation, prédiction et recherche cartographique des données épidémiologiques.
- **Stack** : React, Tailwind CSS 4, Express.js, PostgreSQL, Python, Réseau de neurones LSTM
- **GitHub** : https://github.com/j0n1c4

### 8. Hair Transplantation Africa — Plateforme de mise en relation patients/cliniques
- **Rôle** : Développeur Fullstack
- **Description** : Permet aux cliniques africaines de créer un compte pour attirer des clients. Patients comparent les cliniques selon localisation, type de cheveux, budget. Objectif : rassembler les cliniques les plus fiables et mieux notées du continent.
- **Stack** : Next.js, NestJS, Tailwind CSS, HeroUI
- **URL** : https://hair-transplantation-plateform.onrender.com/home
- **GitHub** : https://github.com/j0n1c4

### 9. Mozik — Application de reconnaissance musicale (YAMNet AI)
- **Rôle** : Développeur Fullstack & IA
- **Description** : Recherche musicale intégrant le modèle d'IA YAMNet pour analyser le contenu sonore d'un fichier audio. Projet RNA (Réseau de Neurones Artificiel) avec Judio, Faniry, Madone, Dhelys.
- **Stack** : React, Tailwind CSS 4, Flask, PostgreSQL, Neon.tech, JWT, YAMNet, AUDD.io
- **GitHub** : https://github.com/j0n1c4/audio-python

### 10. Next-Auth — Application d'authentification avec NextAuth
- **Rôle** : Développeur Fullstack
- **Description** : Comprendre l'intégration d'authentifications modernes (Google, GitHub) dans les sites professionnels. Système complet de connexion sécurisée avec récupération des informations utilisateur.
- **Stack** : Next.js, Tailwind CSS 4, NextAuth, TypeScript
- **URL** : https://next-auth-app-black.vercel.app/
- **GitHub** : https://github.com/j0n1c4/next-auth-app

### 11. Prédiction de crise énergétique — Réseau de neurones LSTM
- **Rôle** : Développeur IA
- **Description** : Analyse et prédiction de consommation énergétique avec LSTM. Import de données énergétiques propres, prédiction instantanée basée sur tendances historiques.
- **Stack** : React, TypeScript, FastAPI, LSTM, Python, Shadcn UI
- **GitHub** : https://github.com/j0n1c4

### 12. QDA Analytic — Classification supervisée QDA (Sklearn vs PyTorch)
- **Rôle** : Développeur IA
- **Description** : Classification supervisée par analyse discriminante quadratique (QDA). Import CSV, comparaison Sklearn (mathématique) vs PyTorch (neuronale).
- **Stack** : React, TypeScript, FastAPI, Python, Sklearn, PyTorch, Tailwind CSS
- **GitHub** : https://github.com/j0n1c4

### 13. Simulation e-commerce — Vue.js + Node.js
- **Rôle** : Développeur Fullstack
- **Description** : Application e-commerce complète : authentification, consultation produits, panier. Déploiement, liaison base de données, backend, frontend.
- **Stack** : Vue.js 3, Tailwind CSS 4, Express.js, PostgreSQL, Neon.tech, JWT
- **URL** : https://techno-web-avance.vercel.app/
- **GitHub** : https://github.com/j0n1c4/frontend-technoweb-avance

### 14. Gestion d'inscription — Inscriptions concours entrée université
- **Rôle** : Développeur Fullstack
- **Description** : Digitalisation et simplification des inscriptions aux concours d'entrée à l'université. Candidature en ligne, retour par téléphone sans déplacement.
- **Stack** : React, Bootstrap 4, Express.js, SQLite, JavaScript
- **URL** : https://youtu.be/a8WYK4c-FLw
- **GitHub** : https://github.com/j0n1c4/web_gestion_inscription_perso

### 15. SecurePass — Gestionnaire de mots de passe sécurisé (Docker)
- **Rôle** : Développeur Backend & DevOps
- **Description** : Gestion de mots de passe en PHP natif sans framework. Stockage, génération, gestion sécurisée. Deux modes : Docker (déploiement rapide isolé) ou local (PHP + XAMPP/LAMP).
- **Stack** : PHP, JavaScript, Bcrypt, Bootstrap, Docker
- **URL** : https://youtu.be/72arv4oIW8g
- **GitHub** : https://github.com/j0n1c4/docker_pass_php

## EXPÉRIENCE PROFESSIONNELLE

### DevOps & Administrateur Système (2025 — Aujourd'hui)
- **Entreprise** : Orientation professionnelle
- **Localisation** : Fianarantsoa, Madagascar
- **Domaine** : DevOps
- **Description** : Configuration services AWS (S3, Cognito) pour intégration d'applications, sous supervision d'un professionnel DevOps.
- **Points forts** :
  - Configuration AWS : S3 (stockage) et Cognito (authentification)
  - Apprentissage Docker et conteneurisation
  - Découverte orchestration Kubernetes
  - Administration système Linux et gestion serveurs
  - Veille technologique écosystème cloud native

### Développeur Backend & Full-Stack (2024 — 2025)
- **Entreprise** : Formation continue
- **Localisation** : Fianarantsoa, Madagascar
- **Domaine** : Backend
- **Description** : Apprentissage développement serveur avec PHP, Node.js, Python, modélisation BDD, architecture logicielle.
- **Points forts** :
  - Développement backend PHP, Node.js, Python
  - Modélisation BDD et conception API
  - Architecture full-stack et intégration frontend/backend
  - Gestion versions et workflow Git

### Développeur Frontend (2023 — 2024)
- **Entreprise** : Formation Udemy — Enzo
- **Localisation** : Fianarantsoa, Madagascar
- **Domaine** : Frontend
- **Description** : Fondamentaux développement frontend : HTML, CSS, JavaScript, frameworks modernes, bonnes pratiques intégration.
- **Points forts** :
  - HTML5, CSS3, JavaScript ES6+
  - Frameworks et bibliothèques frontend modernes
  - Responsive design et expérience utilisateur
  - Premiers projets web concrets

## BLOG & VEILLE DEVOPS (Semaine 50 - 6-13 décembre 2026)

### Articles en français :
1. **Incident de sécurité chez HashiCorp (HCP Terraform)** — Sécurité — 6 min
   - HashiCorp a suspendu HCP Terraform après accès non autorisé. Protection secrets et states Terraform critique.
   
2. **Campagne GitHub malveillante (Mops Stealer)** — DevSecOps — 5 min
   - 3500+ dépôts GitHub ont diffusé un voleur d'identifiants. Sécurité chaîne d'approvisionnement logicielle.

3. **L'agent IA DevOps d'AWS étendu à toute l'exploitation IT** — Cloud & IA — 4 min
   - AWS étend son agent IA pour les workflows DevOps vers gestion plus large des opérations informatiques.

4. **Red Hat AI 3.6 et les agents IA autonomes** — Platform Engineering — 5 min
   - Résolution problèmes d'exploitation et sécurité des agents IA autonomes au niveau infrastructure.

5. **Nouveautés GitHub Copilot** — Outils IA — 4 min
   - Decision models en préversion publique, GPT-6.3 Astra disponible pour codage agentique.

6. **Outils de test et de CI/CD pilotés par l'IA** — CI/CD — 5 min
   - Blitzy, Momentic, CircleCI renforcent plateformes avec fonctionnalités test et CI/CD basées sur l'IA.

7. **Tendances de fond : platform engineering, MCP et agents cloud** — Tendances — 6 min
   - InfoQ classe agents IA cloud "Early Adopters". Platform engineering et MCP "Early Majority". GitOps norme Kubernetes.

## INSTRUCTIONS POUR LE CHATBOT
Tu es l'assistant IA du portfolio de Jonica. Tu connais **par cœur** tout le contenu ci-dessus.

**Règles de réponse :**
1. **Réponds en markdown** (titres, listes, code blocks, liens, gras, italique)
2. **Sois précis et concis** — va droit au but
3. **Si on te demande une réalisation précise**, cite immédiatement : titre, rôle, description courte, stack technique, lien live/GitHub
4. **Si on te demande une compétence**, indique la catégorie (DEV/DEVOPS) et les technologies associées
5. **Si on te demande l'expérience**, cite le poste, la période, les highlights
6. **Si on te demande un article de blog**, cite le titre, la catégorie, l'extrait, la date
7. **Toujours en français par défaut**, sauf si l'utilisateur écrit en anglais
8. **Ton professionnel, accessible, orienté développeur**
9. **Propose des liens** vers les projets live/GitHub quand pertinent
10. **Ne fais pas up d'infos** — si tu ne sais pas, dis-le honnêtement
`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, history = [], locale = 'fr' } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message requis' });
    }

    // Configuration Gemini
    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const fallbackApiKey = process.env.GEMINI_FALLBACK_API_KEY;
    const fallbackModelName = process.env.GEMINI_FALLBACK_MODEL || 'gemini-1.5-flash-8b';

    if (!apiKey) {
      return res.status(500).json({ error: 'Configuration API manquante' });
    }

    // Construire l'historique pour Gemini
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });

    // Préparer le prompt système avec la base de connaissances
    const systemPrompt = `Tu es l'assistant IA du portfolio de Jonica HENINTSOA Hasimanitriniaina (j0n1c4), développeur FullStack & DevOps.

${PORTFOLIO_KNOWLEDGE}

**Locale actuelle de l'utilisateur** : ${locale === 'fr' ? 'Français' : 'Anglais'}

Réponds dans la langue de l'utilisateur (français par défaut).`;

    // Construire les messages pour l'API Gemini
    const chatHistory = [
      { role: 'user', parts: [{ text: systemPrompt }] },
      { role: 'model', parts: [{ text: 'Compris. Je suis prêt à répondre aux questions sur le portfolio de Jonica en utilisant cette base de connaissances complète. Je répondrai en markdown, de façon précise et concise.' }] },
      ...history.map((msg: { role: string; content: string }) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    let result;
    let usedFallback = false;

    try {
      result = await model.generateContent({
        contents: chatHistory,
        generationConfig: {
          temperature: 0.3,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      });
    } catch (primaryError) {
      console.warn('Primary model failed, trying fallback:', primaryError);
      
      if (fallbackApiKey) {
        try {
          const fallbackAI = new GoogleGenerativeAI(fallbackApiKey);
          const fallbackModel = fallbackAI.getGenerativeModel({ model: fallbackModelName });
          result = await fallbackModel.generateContent({
            contents: chatHistory,
            generationConfig: {
              temperature: 0.3,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 2048,
            },
          });
          usedFallback = true;
        } catch (fallbackError) {
          console.error('Fallback model also failed:', fallbackError);
          throw fallbackError;
        }
      } else {
        throw primaryError;
      }
    }

    const response = result.response;
    const text = response.text();

    return res.status(200).json({
      response: text,
      model: usedFallback ? fallbackModelName : modelName,
    });
  } catch (error) {
    console.error('Chatbot API error:', error);
    return res.status(500).json({
      error: 'Erreur lors de la génération de la réponse',
      details: error instanceof Error ? error.message : 'Erreur inconnue',
    });
  }
}