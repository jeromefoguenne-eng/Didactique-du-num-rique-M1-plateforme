---
title: "Sector 67 : IA Centrale — Wiki des travaux étudiants"
layout: page
sidebar: false
---

<script setup>
const project = {
  title: 'Sector 67 : IA Centrale',
  subtitle: 'Escape Game hybride (plateau physique + Genially + mini-jeux IA) consacré à l\'alphabétisation aux intelligences artificielles et à l\'esprit critique face aux algorithmes.',
  authors: 'Mariëlle Van Dijk & Gérard Vromen',
  year: '2026-2027',
  categoryIcon: '🤖',
  categoryLabel: 'Escape Game',
  logo: '/wiki/sector-67/logo.jpg',
  cover: '/wiki/sector-67/plateau-digital.jpg',
  tags: ['FMTTN', 'CSEM', 'Intelligence artificielle', 'Escape Game', 'S3', 'Genially', 'Prompt engineering', 'Impression 3D'],
  meta: [
    { icon: '🎓', label: 'Public cible', value: '3e secondaire (S3)' },
    { icon: '⏱️', label: 'Durée', value: '50 min (scénario complet 70 min)' },
    { icon: '👥', label: 'Organisation', value: 'Petits groupes (classe entière)' },
    { icon: '🧩', label: 'Format', value: 'Hybride : cartes + Genially + IA' }
  ],
  heroActions: [
    {
      label: '🖥️ Lancer l\'ordinateur (Genially) ↗',
      url: 'https://view.genially.com/6aeef60aab3979d893f09256'
    },
    {
      label: '🃏 Cartes du jeu (Canva) ↗',
      url: 'https://canva.link/4ohv2b5dpi89s4l'
    },
    {
      label: '📂 Dossier Google Drive ↗',
      url: 'https://drive.google.com/drive/folders/1DemGsVKZuLX2P_jkHMwa1XURgDkRkaTJ?usp=sharing'
    }
  ],
  overview: 'Sector 67 : IA Centrale plonge les élèves dans un scénario dystopique où une intelligence artificielle centrale contrôle les systèmes. En équipe, les joueurs doivent manipuler un plateau physique (pioche, cartes défaussées, jetons Pénalité), résoudre des énigmes techniques (câblage électrique, cadenas, radio), explorer une interface Genially et interagir avec une IA factice (« Le Réveil de l\'Ancien Serveur ») en rédigeant des prompts rigoureux pour déjouer le système.',
  goal: 'Résoudre les énigmes logiques, techniques et algorithmiques pour réinitialiser « IA Centrale » tout en adoptant une posture critique face aux réponses et aux limites de l\'intelligence artificielle.',
  winCondition: 'L\'équipe valide successivement les épreuves (câblage, cadenas, radio, serveur IA) et structure un prompt sémantiquement rigoureux transformant l\'IA en tuteur pédagogique.',
  themes: [
    {
      icon: '🧠',
      title: 'Culture numérique & IA',
      subtitle: 'FMTTN Volet 1 • Savoir',
      color: '#10b981',
      description: 'Exemplifier des usages concrets de l\'intelligence artificielle (IA) et comprendre comment elle fonctionne de l\'intérieur.'
    },
    {
      icon: '🔍',
      title: 'Esprit critique & algorithmes',
      subtitle: 'FMTTN Volet 1 • Compétence',
      color: '#06b6d4',
      description: 'Interroger et analyser le potentiel d\'un algorithme (IA et objets connectés), ses risques de dépendance et ses limites éthiques.'
    },
    {
      icon: '✍️',
      title: 'Prompt engineering pédagogique',
      subtitle: 'Consigne d\'évaluation',
      color: '#6366f1',
      description: 'Rédiger un prompt structuré qui transforme l\'IA en tuteur bienveillant (interdiction de donner la solution directe, explication étape par étape).'
    },
    {
      icon: '⚡',
      title: 'Énigmes hybrides & immersives',
      subtitle: 'Câblage, cadenas & radio',
      color: '#f59e0b',
      description: 'Mini-jeux interactifs numériques intégrés au récit (Gemini, CodePen, Genially) reliés au plateau et aux cartes physiques.'
    }
  ],
  objectives: [
    'Exemplifier des usages de l\'intelligence artificielle (IA) — FMTTN Volet 1, Culture numérique.',
    'Interroger et analyser le potentiel d\'un algorithme (ex. : en matière d\'IA et d\'objets connectés [IoT]).',
    'Rédiger un prompt structuré avec un rôle clair et une contrainte pédagogique explicite.',
    'Produire/décoder des messages médiatiques interactifs et narratives (CSEM — Éducation PAR les médias).',
    'Analyser et questionner les biais, la fiabilité et les limites éthiques des systèmes automatisés.'
  ],
  material: [
    '1 plateau physique « Sector 67 » (zone pioche, défausse, espace de jeu, minuteur et emplacement Pénalité)',
    'Cartes de jeu et cartes « Pénalité » conçues sur Canva',
    'Jetons « Pénalité » (lettre P) modélisés en 3D sur Tinkercad',
    'Trophée 3D modélisé pour Bambu Lab A1 Mini (Figurine 360° Cloud)',
    'Interface interactive principale (« L\'ordinateur ») réalisée sur Genially',
    '3 mini-jeux interactifs (câblage électrique, cadenas, radio)',
    'Agent conversationnel narratif (« Le Réveil de l\'Ancien Serveur » sur Google Gemini)',
    'Présentation Canva et fiche de préparation pédagogique FMTTN (S3)'
  ],
  rules: [
    {
      title: '1. Mise en situation & groupes',
      text: 'L\'enseignant constitue les équipes, distribue le plateau physique, les cartes et les jetons « Pénalité », puis explique brièvement les consignes de l\'Escape Game.'
    },
    {
      title: '2. Exploration hybride',
      text: 'Les équipes naviguent dans l\'interface Genially (« l\'ordinateur »), piochent leurs cartes d\'indices et résolvent les mini-jeux techniques (câblage électrique, cadenas, radio).'
    },
    {
      title: '3. Interaction avec l\'IA factice',
      text: 'Pour débloquer la progression, les élèves formulent des prompts structurés auprès de « Le Réveil de l\'Ancien Serveur » (IA tuteur qui ne donne pas la réponse brute) et gèrent leurs éventuelles pénalités.'
    },
    {
      title: '4. Débriefing & institutionnalisation',
      text: 'Mise en commun collective sur le rôle des algorithmes, l\'efficacité des prompts et l\'esprit critique face aux technologies numériques.'
    }
  ],
  scenario: [
    {
      duration: '10 min',
      phase: 'Phase 1 — Amorce / Situation déclenchante',
      description: 'Lecture des règles du jeu et de la situation d\'introduction. Constitution des groupes et distribution du matériel.',
      teacher: 'Explique très brièvement les consignes et installe l\'atmosphère de l\'Escape Game.'
    },
    {
      duration: '50 min',
      phase: 'Phase 2 — Recherche & expérimentation active',
      description: 'Navigation dans Genially, résolution du câblage électrique, fouille et décodage de messages, interaction avec l\'IA centrale et analyse critique.',
      teacher: 'Maître du jeu (Game Master) : supervise la progression, gère les indices et prépare le débriefing didactique.'
    },
    {
      duration: '10 min',
      phase: 'Phase 3 — Synthèse & structuration',
      description: 'Débriefing avec les propres mots des élèves, conceptualisation (algorithmes, IA, prompts) et élaboration de la trace écrite.',
      teacher: 'Institutionnalise les savoirs, valide les constats et corrige les éventuelles fausses pistes.'
    }
  ],
  interactiveTitle: 'Applications & mini-jeux interactifs de l\'Escape Game',
  interactiveNote: 'Tous les modules numériques intégrés au scénario « Sector 67 : IA Centrale ».',
  interactiveLinks: [
    {
      icon: '🖥️',
      title: 'L\'ordinateur (interface principale)',
      subtitle: 'Genially interactif',
      url: 'https://view.genially.com/6aeef60aab3979d893f09256'
    },
    {
      icon: '🔌',
      title: 'Mini-jeu « Câblage électrique »',
      subtitle: 'Application interactive Gemini',
      url: 'https://gemini.google.com/share/0c25c5c7868a?social_preview=true&skid=5037a563-e8b4-4842-b272-2cd1df71936d'
    },
    {
      icon: '🔒',
      title: 'Mini-jeu « Cadenas »',
      subtitle: 'Application interactive Gemini',
      url: 'https://gemini.google.com/share/661acb5e4da7?social_preview=true&skid=e6013e45-e999-47d3-9668-3feef3c8d035'
    },
    {
      icon: '📻',
      title: 'Mini-jeu « Radio »',
      subtitle: 'CodePen interactif',
      url: 'https://codepen.io/editor/Marielle-Van-Dijk/pen/01a1b560-63ab-72b0-af09-d223b4ae475c?panel=false&show=preview'
    },
    {
      icon: '🤖',
      title: 'IA factice : Le Réveil de l\'Ancien Serveur',
      subtitle: 'Google Gemini',
      url: 'https://gemini.google.com/app/927af4ae2fbd7436'
    }
  ],
  gallery: [
    {
      src: '/wiki/sector-67/logo.jpg',
      caption: 'Logo officiel — Sector 67 : IA Centrale'
    },
    {
      src: '/wiki/sector-67/plateau-digital.jpg',
      caption: 'Plateau de jeu (design numérique)'
    },
    {
      src: '/wiki/sector-67/plateau-physique.jpg',
      caption: 'Prototype physique avec cartes, pioche « Pénalité » et jetons'
    },
    {
      src: '/wiki/sector-67/jeton-penalite-3d.png',
      caption: 'Jeton « Pénalité » (P) modélisé en 3D sur Tinkercad'
    },
    {
      src: '/wiki/sector-67/trophee-3d.jpg',
      caption: 'Trophée 3D modélisé (Studio 3D Bambu Lab A1 Mini)'
    },
    {
      src: '/wiki/sector-67/fiche-prepa-1.jpg',
      caption: 'Fiche de préparation FMTTN (page 1/3)'
    },
    {
      src: '/wiki/sector-67/fiche-prepa-2.jpg',
      caption: 'Fiche de préparation FMTTN — Scénario (page 2/3)'
    },
    {
      src: '/wiki/sector-67/fiche-prepa-3.jpg',
      caption: 'Fiche de préparation FMTTN — Évaluation (page 3/3)'
    }
  ],
  resourceGroups: [
    {
      icon: '🎨',
      title: 'Canva & dossier Google Drive',
      description: 'Accès aux cartes, à la présentation et au dossier contenant les fichiers du jeu (plateau, pions…).',
      items: [
        { label: 'Cartes IA & cartes du jeu (Canva)', badge: 'Canva', icon: '🃏', url: 'https://canva.link/4ohv2b5dpi89s4l' },
        { label: 'Présentation du projet (Canva)', badge: 'Canva', icon: '📽️', url: 'https://canva.link/y93ed1m2j2nno4i' },
        { label: 'Dossier Google Drive (plateau, pions, fichiers…)', badge: 'Drive', icon: '📂', url: 'https://drive.google.com/drive/folders/1DemGsVKZuLX2P_jkHMwa1XURgDkRkaTJ?usp=sharing' }
      ]
    },
    {
      icon: '🎮',
      title: 'Mini-jeux & IA intégrés',
      description: 'Liens directs vers les expériences interactives de l\'Escape Game.',
      items: [
        { label: 'L\'ordinateur — Escape Game (Genially)', badge: 'Genially', icon: '🖥️', url: 'https://view.genially.com/6aeef60aab3979d893f09256' },
        { label: 'Câblage électrique (Gemini)', badge: 'IA', icon: '🔌', url: 'https://gemini.google.com/share/0c25c5c7868a?social_preview=true&skid=5037a563-e8b4-4842-b272-2cd1df71936d' },
        { label: 'Cadenas (Gemini)', badge: 'IA', icon: '🔒', url: 'https://gemini.google.com/share/661acb5e4da7?social_preview=true&skid=e6013e45-e999-47d3-9668-3feef3c8d035' },
        { label: 'Radio (CodePen)', badge: 'Web', icon: '📻', url: 'https://codepen.io/editor/Marielle-Van-Dijk/pen/01a1b560-63ab-72b0-af09-d223b4ae475c?panel=false&show=preview' },
        { label: 'Le Réveil de l\'Ancien Serveur (IA factice Gemini)', badge: 'IA', icon: '🤖', url: 'https://gemini.google.com/app/927af4ae2fbd7436' }
      ]
    }
  ]
}
</script>

<WikiProjectPage :project="project" />
