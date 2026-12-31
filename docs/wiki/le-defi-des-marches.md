---
title: "Le Défi des Marches — Wiki des travaux étudiants"
layout: page
sidebar: false
---

<script setup>
const project = {
  title: 'Le Défi des Marches',
  subtitle: 'Jouer pour réinvestir et consolider ses connaissances sur l\'IA, la sécurité numérique, la création de contenu et la culture Internet.',
  authors: 'Jordan Casamento, Mathis Rodès, Justin Wasterlain & Thien-Phuong Truong',
  year: '2026-2027',
  categoryIcon: '🪜',
  categoryLabel: 'Jeu de société',
  cover: '/wiki/le-defi-des-marches/cover.jpg',
  tags: ['FMTTN', 'Sécurité numérique', 'IA ou pas ?', 'Mèmes & culture Internet', 'S1-S2', 'Stratégie', 'Évaluation formative'],
  meta: [
    { icon: '🎓', label: 'Public cible', value: 'S1 (adaptable S2)' },
    { icon: '⏱️', label: 'Durée', value: '50 min (jeu 20 min)' },
    { icon: '👥', label: 'Joueurs', value: '2 à 6 joueurs' },
    { icon: '🎯', label: 'Rôle', value: 'Réinvestissement' }
  ],
  heroActions: [
    {
      label: '📖 Livret de règles & cartes (50 p. PDF) ↗',
      url: '/wiki/le-defi-des-marches/livret-regles.pdf'
    },
    {
      label: '📂 Dossier complet OneDrive ↗',
      url: 'https://1drv.ms/f/c/9751c6dd72fa5b50/IgC74tAOGEUQSoG4canBjVrEAeMaXwncwvjEsThdn34GJ0o?e=ASDHqh'
    },
    {
      label: '📄 Préparation de leçon (DOCX)',
      url: '/wiki/le-defi-des-marches/preparation-lecon.docx'
    }
  ],
  overview: 'Activité de fin de séquence conçue pour réinvestir de manière ludique et peu stressante les savoirs numériques. Les élèves gravissent un plateau de marches en répondant à 4 types de cartes (vrai/faux à 1 jeton jusqu\'aux questions ouvertes à 4 jetons), tout en gérant stratégiquement leurs jetons pour monter ou faire reculer leurs adversaires.',
  goal: 'Atteindre la case Arrivée (ou être le joueur le plus avancé à la fin du minuteur de 20 minutes) en accumulant et en dépensant judicieusement ses jetons.',
  winCondition: 'Variante « partie rapide » (50 min) : monter coûte 2 jetons, faire reculer coûte 4 jetons. Si personne n\'a atteint l\'Arrivée au signal de fin, le joueur le plus avancé gagne (départage au nombre de jetons).',
  themes: [
    {
      icon: '🔒',
      title: 'Sécurité & mots de passe',
      subtitle: 'Critères de robustesse',
      color: '#2563eb',
      description: 'Choisir le mot de passe le plus sûr (12+ caractères, majuscules/minuscules/chiffres/symboles, aucune donnée personnelle, unique par compte).'
    },
    {
      icon: '🔍',
      title: 'IA ou pas ?',
      subtitle: 'Esprit critique face aux images',
      color: '#7c3aed',
      description: 'Déterminer si une image a été générée par IA en s\'appuyant sur des indices observables (mains, texte déformé, arrière-plan, reflets, texture trop lisse).'
    },
    {
      icon: '🎬',
      title: 'Création de contenu',
      subtitle: 'Outils & droits d\'auteur',
      color: '#16a34a',
      description: 'Identifier les outils numériques de montage, dessin, retouche photo et son, tout en respectant les droits des créateurs.'
    },
    {
      icon: '😄',
      title: 'Mèmes & culture Internet',
      subtitle: 'Droit à l\'image & respect',
      color: '#ea580c',
      description: 'Comprendre la réutilisation des images dans les mèmes, demander l\'accord avant de publier et éviter tout humour blessant ou cyberharcèlement.'
    }
  ],
  objectives: [
    'Sécurité (S1) — C19 : réagir de manière responsable face aux risques de cyberattaque, de cyberharcèlement et de cyberdépendance.',
    'Sécurité (S1) — C22 : gérer son identité numérique, ses traces et ses données personnelles de manière responsable.',
    'Communication & collaboration (S1) — C13 : interagir avec des outils adéquats, respecter une nétiquette et les droits de propriété / droit à l\'image.',
    'Informations & données (S2) — C10 : évaluer la fiabilité d\'une source (en lien avec les cartes « IA ou pas ? »).',
    'Attendus transversaux : coopérer, respecter les règles et son rôle, argumenter et justifier une réponse, gérer ses ressources.'
  ],
  material: [
    '1 plateau de jeu par groupe de 4 à 5 élèves',
    '1 dé personnalisé (faces 1 à 4, « BOUUH ! » et « EXTRA ! »)',
    '4 paquets de cartes (niveaux de 1 à 4 jetons : vrai/faux → question ouverte)',
    'Jetons (2 distribués par joueur au départ) et pions',
    '1 livret de règles imprimé par groupe',
    '2 images projetées pour l\'accroche (1 réelle + 1 générée par IA)',
    'Minuteur visible au TBI (20 min de partie)',
    'Annexes photocopiées : grille d\'observation, fiche de synthèse élève & tickets de sortie'
  ],
  rules: [
    {
      title: '1. Rôles fixes & lecteur tournant',
      text: 'Chaque groupe désigne un gardien du temps (30 s par réponse) et un banquier (gère les jetons). Le lecteur de carte change à chaque tour : c\'est le voisin de droite du joueur actif.'
    },
    {
      title: '2. Dé personnalisé',
      text: 'Lancer le dé (1-4 pour le niveau/paquet de la carte, BOUUH ! pénalité, EXTRA ! permet à l\'élève de choisir le niveau de carte qui lui convient).'
    },
    {
      title: '3. Répondre & gagner des jetons',
      text: 'Les cartes vont du vrai/faux (1 jeton) à la question ouverte plus complexe (4 jetons). La carte est toujours lue à voix haute (différenciation intégrée).'
    },
    {
      title: '4. Actions stratégiques',
      text: 'Dépenser ses jetons pour monter sur les marches (2 jetons en variante rapide) ou faire reculer un adversaire (4 jetons). Contestations réglées par le livret puis vote du groupe.'
    }
  ],
  scenario: [
    {
      duration: '5 min',
      phase: '1. Accroche (collectif)',
      description: 'Projection de deux images côte à côte (1 réelle, 1 générée par IA). Vote à main levée et justification orale à partir d\'indices observables sans donner la réponse tout de suite.',
      teacher: 'Lance la curiosité et recueille les premières hypothèses.'
    },
    {
      duration: '8 min',
      phase: '2. Présentation du jeu (collectif)',
      description: 'Présentation du but, du matériel, du dé (1-4, BOUUH !, EXTRA !) et des actions. Tour de démonstration devant la classe avec un élève.',
      teacher: 'Vérifie la compréhension des règles par questionnement.'
    },
    {
      duration: '2 min',
      phase: '3. Mise en place (groupes)',
      description: 'Formation des groupes hétérogènes de 4 à 5 élèves, attribution des rôles (gardien du temps, banquier) et distribution de 2 jetons par joueur.',
      teacher: 'Lance le minuteur de 20 minutes.'
    },
    {
      duration: '20 min',
      phase: '4. Partie (groupes)',
      description: 'Les élèves jouent, lisent les cartes, débattent, vérifient les réponses et font des choix stratégiques (économiser ou dépenser leurs jetons).',
      teacher: 'Circule avec la grille d\'observation (annexe 1) et note les cartes qui posent problème.'
    },
    {
      duration: '3 min',
      phase: '5. Fin de partie (groupes)',
      description: 'Désignation du gagnant dans chaque îlot et rangement du matériel.',
      teacher: 'Donne le signal d\'arrêt pour préserver le temps de structuration.'
    },
    {
      duration: '10 min',
      phase: '6. Structuration (collectif)',
      description: 'Révélation des images de l\'accroche, reprise de 2-3 cartes difficiles et construction de la fiche de synthèse élève (annexe 2).',
      teacher: 'Formalise les critères (IA, mots de passe, création de contenu, mèmes).'
    },
    {
      duration: '2 min',
      phase: '7. Clôture (individuel)',
      description: 'Chaque élève complète un ticket de sortie (annexe 3) : une chose apprise, une question qui reste et ressenti sur la difficulté.',
      teacher: 'Récupère les tickets pour ajuster la séance suivante.'
    }
  ],
  gallery: [
    {
      src: '/wiki/le-defi-des-marches/cover.jpg',
      caption: 'Couverture du livret de règles — Le Défi des Marches'
    },
    {
      src: '/wiki/le-defi-des-marches/livret-bienvenue.jpg',
      caption: 'Bienvenue dans le défi — But du jeu et matériel'
    },
    {
      src: '/wiki/le-defi-des-marches/livret-de.jpg',
      caption: 'Mise en place & faces du dé spécial (1-4, BOUUH !, EXTRA !)'
    },
    {
      src: '/wiki/le-defi-des-marches/livret-cartes.jpg',
      caption: 'Les 4 niveaux et les 4 familles de cartes'
    },
    {
      src: '/wiki/le-defi-des-marches/livret-tour.jpg',
      caption: 'Déroulement d\'un tour et actions stratégiques'
    },
    {
      src: '/wiki/le-defi-des-marches/livret-aide-memoire.jpg',
      caption: 'Aide-mémoire complet (dos du livret)'
    }
  ],
  resourceGroups: [
    {
      icon: '📂',
      title: 'Livret, préparation & dossier OneDrive',
      description: 'Accès au livret de règles illustré (50 pages avec corrigé des 46 questions), au document Word et au dossier OneDrive.',
      items: [
        { label: 'Livret de règles & corrigé complet (50 pages)', badge: 'PDF', icon: '📖', url: '/wiki/le-defi-des-marches/livret-regles.pdf' },
        { label: 'Préparation de leçon & 3 annexes (grille, synthèse, tickets)', badge: 'DOCX', icon: '📄', url: '/wiki/le-defi-des-marches/preparation-lecon.docx' },
        { label: 'Le Défi des Marches — Dossier OneDrive', badge: 'OneDrive', icon: '📁', url: 'https://1drv.ms/f/c/9751c6dd72fa5b50/IgC74tAOGEUQSoG4canBjVrEAeMaXwncwvjEsThdn34GJ0o?e=ASDHqh' }
      ]
    }
  ]
}
</script>

<WikiProjectPage :project="project" />
