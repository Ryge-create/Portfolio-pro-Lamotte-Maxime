export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  context: string;
  problem: string;
  method: string[];
  deliverables: string[];
  recommendations: string[];
  skills: string[];
};

export const projects: Project[] = [
  {
    slug: "digitalisation-suivi-clients",
    shortTitle: "Digitalisation du suivi des demandes clients",
    title: "Cas Business Analyst — Digitalisation du suivi des demandes clients",
    description:
      "Analyse d'un processus de suivi client, identification des irritants, définition des besoins utilisateurs, processus cible, user stories, KPI et recommandations opérationnelles.",
    tags: ["Business Analysis", "Processus", "KPI", "Amélioration continue", "AMOA"],
    context:
      "Une équipe support traite quotidiennement un volume important de demandes clients réparties entre plusieurs canaux (mail, téléphone, formulaire). Le suivi est éclaté entre fichiers Excel et boîtes mail partagées, ce qui génère des doublons, des retards et un manque de visibilité sur la performance.",
    problem:
      "Comment fiabiliser le suivi des demandes clients, réduire les délais de traitement et donner à l'équipe et au management une vision claire de la performance opérationnelle ?",
    method: [
      "Cartographie du processus existant (AS-IS) et identification des irritants",
      "Entretiens utilisateurs et collecte des besoins métier",
      "Définition du processus cible (TO-BE) et règles de gestion",
      "Rédaction des user stories et critères d'acceptation",
      "Définition des KPI de suivi et maquette de tableau de bord",
    ],
    deliverables: [
      "Cartographie AS-IS / TO-BE",
      "Backlog de user stories priorisé",
      "Référentiel de KPI (délai moyen, taux de résolution, satisfaction)",
      "Note de recommandations opérationnelles",
    ],
    recommendations: [
      "Centraliser le suivi dans un outil unique pour supprimer les doublons",
      "Mettre en place un SLA par typologie de demande",
      "Déployer un dashboard hebdomadaire de pilotage pour le manager",
      "Industrialiser les réponses récurrentes via des modèles",
    ],
    skills: [
      "Analyse des besoins",
      "Modélisation de processus",
      "Rédaction de user stories",
      "Définition de KPI",
      "AMOA",
    ],
  },
  {
    slug: "dashboard-power-bi-performance",
    shortTitle: "Dashboard Power BI — Performance commerciale",
    title: "Dashboard Power BI — Pilotage de la performance commerciale",
    description:
      "Création d'un tableau de bord de suivi de performance commerciale à partir d'un dataset, avec indicateurs clés, visualisations, analyse des résultats et recommandations business.",
    tags: ["Power BI", "Reporting", "KPI", "Data Analysis", "Performance"],
    context:
      "À partir d'un jeu de données commercial (ventes, produits, zones, commerciaux), l'objectif était de fournir à une direction commerciale un outil de pilotage clair, lisible et actionnable.",
    problem:
      "Comment transformer un dataset brut en un tableau de bord opérationnel qui permette à la direction de suivre la performance, identifier les écarts et prioriser les actions ?",
    method: [
      "Nettoyage et structuration des données dans Power Query",
      "Modélisation du modèle de données (table de faits, dimensions)",
      "Définition des KPI clés (CA, marge, taux de transformation, évolution)",
      "Conception de visuels lisibles orientés décision",
      "Analyse des écarts et formulation de recommandations",
    ],
    deliverables: [
      "Rapport Power BI multi-pages (vue direction, vue zone, vue produit)",
      "Documentation des indicateurs et règles de calcul",
      "Synthèse d'analyse et plan d'action commercial",
    ],
    recommendations: [
      "Recentrer l'effort commercial sur les segments à forte marge",
      "Mettre en place une revue mensuelle structurée sur le dashboard",
      "Identifier les zones sous-performantes pour un plan d'action ciblé",
    ],
    skills: [
      "Power BI",
      "Power Query",
      "Modélisation de données",
      "Définition de KPI",
      "Analyse business",
    ],
  },
  {
    slug: "benchmark-recommandations",
    shortTitle: "Benchmark & recommandations concurrentielles",
    title: "Benchmark & recommandations — Analyse concurrentielle",
    description:
      "Benchmark concurrentiel, analyse du positionnement, identification des opportunités et priorisation des recommandations via une matrice impact / effort.",
    tags: ["Benchmark", "Stratégie", "Analyse marché", "Recommandations", "Performance"],
    context:
      "Dans un marché concurrentiel en évolution rapide, une entreprise souhaitait clarifier son positionnement face à ses principaux concurrents et identifier les leviers prioritaires d'amélioration.",
    problem:
      "Quels sont les axes différenciants à renforcer et les opportunités à saisir pour gagner en compétitivité, à effort maîtrisé ?",
    method: [
      "Sélection d'un panel de concurrents représentatifs",
      "Grille d'analyse multi-critères (offre, prix, expérience, communication, digital)",
      "Synthèse comparative et identification des écarts",
      "Priorisation via matrice impact / effort",
    ],
    deliverables: [
      "Grille de benchmark détaillée",
      "Synthèse de positionnement",
      "Matrice impact / effort des opportunités",
      "Plan d'action priorisé",
    ],
    recommendations: [
      "Renforcer 2 axes différenciants à fort impact / faible effort",
      "Lancer un test sur une opportunité digitale identifiée",
      "Mettre en place une veille concurrentielle trimestrielle",
    ],
    skills: [
      "Benchmark concurrentiel",
      "Analyse stratégique",
      "Priorisation",
      "Recommandations opérationnelles",
    ],
  },
];

export const experiences = [
  {
    role: "Business Analyst Freelance",
    company: "Lamotte Conseil",
    period: "2024 — Aujourd'hui",
    summary:
      "Analyse des besoins clients, audits marketing, études de marché, benchmarks, recommandations opérationnelles, plans d'action, supports de présentation et suivi KPI.",
  },
  {
    role: "Responsable Satisfaction Client",
    company: "SNCF",
    period: "Mission",
    summary:
      "Analyse des indicateurs de satisfaction client, reporting, suivi d'actions, coordination avec équipes internes et partenaires, amélioration continue, participation au projet événementiel Train des Feux de Carcassonne.",
  },
  {
    role: "Marketing & Communication",
    company: "Mouvbox",
    period: "Alternance",
    summary:
      "Analyse de marché, veille concurrentielle, benchmarks sectoriels, suivi de KPI, structuration d'actions digitales, supports commerciaux et recommandations opérationnelles.",
  },
  {
    role: "Chargé de Développement Digital & Acquisition",
    company: "Beleza Event",
    period: "Mission",
    summary:
      "Développement de la visibilité digitale, acquisition client, supports de communication, emailing, réseaux sociaux et coordination événementielle.",
  },
  {
    role: "Vendeur — Formation Responsable",
    company: "Grand Frais",
    period: "Expérience",
    summary:
      "Pilotage opérationnel d'un rayon, merchandising, gestion des stocks, suivi des objectifs commerciaux, satisfaction client, planification et coordination quotidienne.",
  },
];

export const education = [
  { degree: "Master E-Business", school: "L'IDEM" },
  { degree: "Bachelor Marketing Digital", school: "L'IDEM" },
  { degree: "BTS Management Commercial Opérationnel", school: "IFC Perpignan" },
  { degree: "Licence 1 Arts du Spectacle", school: "Université Paul-Valéry" },
];

export const skills = [
  {
    title: "Analyse & Business",
    items: [
      "Analyse des besoins",
      "Analyse business",
      "Études de marché",
      "Benchmark concurrentiel",
      "Recommandations opérationnelles",
      "Amélioration continue",
    ],
  },
  {
    title: "Data & Reporting",
    items: [
      "Excel",
      "Power BI",
      "KPI",
      "Reporting",
      "Tableaux de bord",
      "Pilotage de la performance",
    ],
  },
  {
    title: "Projet & Transformation",
    items: [
      "Gestion de projet",
      "Coordination",
      "Transformation digitale",
      "Suivi d'actions",
      "Roadmap",
      "Optimisation des processus",
    ],
  },
];

export const contact = {
  email: "lamottemaxime.66@gmail.com",
  linkedin: "https://www.linkedin.com/",
  cvUrl: "/cv-maxime-lamotte.pdf",
};
