---
title: Le Foyer des Influenceurs — Wiki des travaux étudiants
layout: page
sidebar: false
---

<script setup>
const project = {
  title: 'Le Foyer des Influenceurs',
  subtitle: '« Derrière l\'écran » : s\'approprier les clés des réseaux sociaux par le jeu de plateau, les défis Kahoot et le prototypage FabLab.',
  authors: 'Dalia Smaali, Chloé Steckx, Sara Cheng & Amadou Bamba Traoré',
  year: '2026-2027',
  categoryIcon: '🎲',
  categoryLabel: 'Jeu de société',
  logo: '/wiki/foyers-influenceurs/logo.png',
  cover: '/wiki/foyers-influenceurs/illustration.jpg',
  tags: ['FMTTN', 'CSEM', 'Éducation aux médias', 'Réseaux sociaux', 'S1', 'Découpeuse laser', 'Impression 3D', 'Kahoot'],
  meta: [
    { icon: '🎓', label: 'Public cible', value: '1re secondaire (S1)' },
    { icon: '⏱️', label: 'Durée', value: '50 minutes' },
    { icon: '👥', label: 'Équipes', value: '4 équipes autour d\'un îlot' },
    { icon: '🎮', label: 'Approche', value: 'Ludopédagogie active' }
  ],
  heroActions: [
    {
      label: '📂 Ouvrir le dossier Google Drive ↗',
      url: 'https://drive.google.com/drive/folders/1PBDA7GJJqgZzGdtXtgKaymq4In7JjnHD'
    },
    {
      label: '📖 Livret de règles (PDF) ↗',
      url: 'https://drive.google.com/file/d/1CvkEMGG9RKKiqycv-PRD_zQLDfKWeElO/view'
    },
    {
      label: '📋 Fiche prépa FMTTN (PDF) ↗',
      url: 'https://drive.google.com/file/d/1IjEwDqkXmhlTOfKmuUC04pFCHTq8yYKt/view'
    }
  ],
  overview: 'Dans Le Foyer des Influenceurs, 4 équipes incarnent des groupes d\'influenceurs aux spécialités différentes (Publication, Tendance, Collaboration et Bad Buzz). Leur mission : sauver des influenceurs manipulés par un mystérieux gouvernement qui cherche à contrôler les réseaux sociaux. En parcourant le plateau, les élèves répondent à des QCM et à des mises en situation concrètes sur les usages du numérique, puis s\'affrontent en fin de tour sur un défi collectif Kahoot.',
  goal: 'Sauver 3 des 4 influenceurs en récoltant 5 jetons « Crédibilité » de la couleur correspondante sur chacune de leurs cartes Influenceur.',
  winCondition: 'Victoire immédiate dès qu\'une équipe a sauvé 3 influenceurs — ou fin de partie lorsque les pioches de questions de 2 couleurs sont épuisées (départage au nombre d\'influenceurs sauvés puis au nombre de jetons).',
  themes: [
    {
      icon: '🔵',
      title: 'Algorithme',
      subtitle: 'Cartes bleues • Tendance',
      color: '#2563eb',
      description: 'Compréhension des logiques algorithmiques, des bulles de filtres et des pièges d\'engagement sur les réseaux sociaux.',
      link: 'https://drive.google.com/file/d/19fsj0IN6VNcREtFQkM97ZDsaPBLfnUp7/view',
      linkLabel: 'Cartes bleues (PDF) ↗'
    },
    {
      icon: '🟠',
      title: 'Fake news',
      subtitle: 'Cartes oranges • Publication',
      color: '#ea580c',
      description: 'Évaluation critique de l\'information, fact-checking, distinction faits/opinions/publicités et détection des contenus trompeurs.',
      link: 'https://drive.google.com/file/d/1EbLCWHX8tQ2C4DwvTYoUuAXhQoTt5D5d/view',
      linkLabel: 'Cartes oranges (PDF) ↗'
    },
    {
      icon: '🟣',
      title: 'Vie privée',
      subtitle: 'Cartes roses • Bad Buzz',
      color: '#db2777',
      description: 'Protection des données personnelles, confidentialité, anonymat, prévention du phishing et du cyberharcèlement.',
      link: 'https://drive.google.com/file/d/14Q9yXQQoVvakcn2Lj2uVfuJgp28nhK0t/view',
      linkLabel: 'Cartes roses (PDF) ↗'
    },
    {
      icon: '🟢',
      title: 'Collaboration',
      subtitle: 'Cartes vertes • Collaboration',
      color: '#16a34a',
      description: 'Nétiquette, droits de propriété, usage éthique des technologies et impact environnemental du numérique et de l\'IA.',
      link: 'https://drive.google.com/drive/folders/17AhOsEiRhUvB84wezvlBLqPypLkELpIW',
      linkLabel: 'Dossier cartes vertes ↗'
    }
  ],
  objectives: [
    'Respecter, dans un environnement numérique d\'interaction et de communication, une nétiquette définie.',
    'Respecter les droits de propriété et les licences dans des situations de communication.',
    'Préserver la confidentialité ou l\'anonymat lors du partage de contenus.',
    'Interagir et communiquer de manière orale et écrite en sélectionnant des outils numériques adéquats.',
    'Utiliser adéquatement en contexte le vocabulaire spécifique à la protection des personnes (profil, protection de la vie privée).'
  ],
  video: {
    title: 'Vidéo introductive du jeu',
    embedUrl: 'https://drive.google.com/file/d/1Ayg8ac7ndiSvDLzODFwnD_qyXH2tSd-G/preview',
    url: 'https://drive.google.com/file/d/1Ayg8ac7ndiSvDLzODFwnD_qyXH2tSd-G/view',
    note: 'Amorce narrative projetée aux élèves avant le début de la partie.'
  },
  material: [
    '1 plateau de jeu (disponible en PDF, SVG vectorisé et LightBurn .lbrn2)',
    '80 cartes « Question » (20 par influenceur : 10 faciles QCM + 10 difficiles mises en situation)',
    '80 jetons « Crédibilité » (20 par couleur, modélisés en 3D)',
    '16 cartes « Influenceur » (4 de chaque couleur par équipe)',
    '4 cartes « Avantage » stratégiques',
    '4 pions (modélisés en 3D)',
    '1 dé classique + 1 dé « flammes » (1 ou 2 flammes)',
    '1 livret de règles illustré',
    '4 défis collectifs Kahoot projetés via QR codes'
  ],
  rules: [
    {
      title: '1. Déplacement & dé « flammes »',
      text: 'À son tour, l\'équipe lance le dé classique et avance dans le sens des aiguilles d\'une montre. Sur une case de couleur, elle lance ensuite le dé « flammes » : 1 flamme = question facile (QCM, +1 jeton), 2 flammes = question difficile (mise en situation, +2 jetons).'
    },
    {
      title: '2. Cases spéciales',
      text: 'Tête d\'influenceur (jetons doublés), Perte (-1 jeton de son choix), Vol (tenter de dérober un influenceur sauvé via une question difficile) et Prison (case menottes : passer le prochain tour).'
    },
    {
      title: '3. Porte-parole tournant',
      text: 'Un joueur de l\'équipe à droite lit la question à voix haute. L\'équipe en jeu débat puis désigne un porte-parole différent à chaque tour pour annoncer la réponse.'
    },
    {
      title: '4. Défi Kahoot de fin de tour',
      text: 'Lorsque les 4 équipes ont joué, le maître du jeu projette un Kahoot (5 questions). L\'équipe gagnante remporte une carte « Avantage » pour le tour suivant ; l\'équipe perdante perd 2 jetons « Crédibilité ».'
    }
  ],
  specialCardsTitle: 'Les 4 cartes « Avantage »',
  specialCards: [
    {
      icon: '🎣',
      name: 'Phishing express',
      effect: 'Récupérer les jetons « Crédibilité » qu\'une autre équipe est sur le point de gagner (à jouer avant sa réponse).'
    },
    {
      icon: '🛡️',
      name: 'Antivirus',
      effect: 'Contrer un vol et annuler immédiatement son effet.'
    },
    {
      icon: '🧱',
      name: 'Firewall actif',
      effect: 'Bloquer une équipe adverse et l\'empêcher de jouer lors de son prochain tour.'
    },
    {
      icon: '🔄',
      name: 'Redirection dynamique',
      effect: 'Défausser la carte « Question » piochée et en tirer une nouvelle.'
    }
  ],
  scenario: [
    {
      duration: '10 min',
      phase: 'Phase 1 — Amorce & situation déclenchante',
      description: 'Découverte du plateau, des 4 profils d\'influenceurs, des pions et des dés. Échange oral sur l\'univers des réseaux sociaux et explication synthétique des règles.',
      teacher: 'Maître du jeu et guide bienveillant : pose le décor narratif et active les représentations initiales.'
    },
    {
      duration: '30 min',
      phase: 'Phase 2 — Expérimentation active par le jeu',
      description: 'Les 4 équipes avancent sur le plateau, débattent autour des questions (QCM et mises en situation), gèrent leurs cartes « Avantage » et relèvent un défi Kahoot à la fin de chaque tour.',
      teacher: 'Régulateur, arbitre et personne-ressource : relance les réflexions et apporte un étayage méthodologique ciblé.'
    },
    {
      duration: '10 min',
      phase: 'Phase 3 — Synthèse & structuration',
      description: 'Clôture de la partie et retour réflexif collectif sur les pièges rencontrés (fact-checking, bulles de filtres, vie privée, empreinte carbone).',
      teacher: 'Formalisateur : institutionnalise les savoirs et les relie explicitement aux attendus du référentiel FMTTN.'
    }
  ],
  interactiveTitle: 'Les 4 défis Kahoot de fin de tour',
  interactiveNote: 'Utilisés à la fin de chaque tour de table pour réviser collectivement les notions rencontrées et attribuer les cartes « Avantage ».',
  interactiveLinks: [
    {
      icon: '🎯',
      title: 'Kahoot n°1 — Fin de tour 1',
      subtitle: 'Lancer le défi interactif',
      url: 'https://play.kahoot.it/v2/?quizId=7beecad2-b17b-4227-8e21-0fc43fe5379b&hostId=d8e8038d-2398-4638-b371-50887a31a62f'
    },
    {
      icon: '🎯',
      title: 'Kahoot n°2 — Fin de tour 2',
      subtitle: 'Lancer le défi interactif',
      url: 'https://play.kahoot.it/v2/?quizId=6760267a-a4bc-4e7a-b215-9a31e4842485&hostId=d8e8038d-2398-4638-b371-50887a31a62f'
    },
    {
      icon: '🎯',
      title: 'Kahoot n°3 — Fin de tour 3',
      subtitle: 'Lancer le défi interactif',
      url: 'https://play.kahoot.it/v2/?quizId=a65fadd0-e11d-4a1d-8ae8-0ee37e0eacff&hostId=d8e8038d-2398-4638-b371-50887a31a62f'
    },
    {
      icon: '🎯',
      title: 'Kahoot n°4 — Fin de tour 4',
      subtitle: 'Lancer le défi interactif',
      url: 'https://play.kahoot.it/v2/?quizId=ecd48e3c-6e5d-43cd-9885-068647ff25c2&hostId=d8e8038d-2398-4638-b371-50887a31a62f'
    }
  ],
  gallery: [
    {
      src: '/wiki/foyers-influenceurs/logo.png',
      caption: 'Logo officiel — Le Foyer des Influenceurs'
    },
    {
      src: '/wiki/foyers-influenceurs/illustration.jpg',
      caption: 'Photo d\'illustration du projet'
    },
    {
      src: '/wiki/foyers-influenceurs/illustration-fond-vert.png',
      caption: 'Photo d\'illustration modifiée (fond vert)'
    }
  ],
  resourceGroups: [
    {
      icon: '📚',
      title: 'Documents pédagogiques & règles',
      description: 'Supports de préparation, livret de règles et récapitulatif des Kahoot.',
      items: [
        { label: 'Livret de règles.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/1CvkEMGG9RKKiqycv-PRD_zQLDfKWeElO/view' },
        { label: 'Fiche prépa FMTTN (PDF)', badge: 'PDF', url: 'https://drive.google.com/file/d/1IjEwDqkXmhlTOfKmuUC04pFCHTq8yYKt/view' },
        { label: 'Fiche prépa FMTTN (Word)', badge: 'DOCX', url: 'https://drive.google.com/file/d/1mKQEXMCvmYm4VkdoYDduR-vuvpF907hJ/view' },
        { label: 'Exercice 9 — Règles du jeu.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/1QZHg9aivOlrjIumSBGjlrz-3hZSk33e3/view' },
        { label: 'Kahoots — foyers d\'influenceurs.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/1PjuzGW3l41U836TBXO5Xpbrl-qx2hcze/view' }
      ]
    },
    {
      icon: '🃏',
      title: 'Plateau & cartes du jeu',
      description: 'L\'ensemble des éléments imprimables pour animer une partie en classe.',
      items: [
        { label: 'Plateau.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/1qd9dyLK5xDWK4uuKWuUOZNw4wF1ZjGHy/view' },
        { label: 'Cartes_Influenceurs.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/1KN5LS4uH1rWhm7uTH3eJupq0UWQcHiV6/view' },
        { label: 'Cartes avantage.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/1Ui6b_jZe8z1WVSc4VUmadAg3-RgBYF5g/view' },
        { label: 'Cartes bleues — Algorithme.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/19fsj0IN6VNcREtFQkM97ZDsaPBLfnUp7/view' },
        { label: 'Cartes oranges — Fake news.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/1EbLCWHX8tQ2C4DwvTYoUuAXhQoTt5D5d/view' },
        { label: 'Cartes roses — Vie privée.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/14Q9yXQQoVvakcn2Lj2uVfuJgp28nhK0t/view' },
        { label: 'Cartes vertes — Collaboration (dossier)', badge: 'Dossier', icon: '📁', url: 'https://drive.google.com/drive/folders/17AhOsEiRhUvB84wezvlBLqPypLkELpIW' }
      ]
    },
    {
      icon: '🛠️',
      title: 'FabLab : découpeuse laser & 3D',
      description: 'Fichiers sources vectoriels, LightBurn et modélisations 3D des pions et jetons.',
      items: [
        { label: 'Plateau (découpeuse laser).lbrn2', badge: 'LightBurn', icon: '🔥', url: 'https://drive.google.com/file/d/1iQ9N2K9uAR8EBXaFZOU0jv7cz00tzyR9/view' },
        { label: 'Plateau vectorisé.svg', badge: 'SVG', icon: '📐', url: 'https://drive.google.com/file/d/1UvkNksI4sJ3go0PuhfS4929i7dbFhim3/view' },
        { label: 'Jetons 3D (dossier)', badge: '3D', icon: '🧊', url: 'https://drive.google.com/drive/folders/1cqrFE8rYIMpX-OwpNl2ihvHIqTqm25UE' },
        { label: 'Pions 3D (dossier)', badge: '3D', icon: '♟️', url: 'https://drive.google.com/drive/folders/1cnX0A_9gQCNoPwnjV9mFQO9Acvp-zRgd' }
      ]
    },
    {
      icon: '🎲',
      title: 'Dés personnalisés',
      description: 'Visuels et gabarit imprimable des deux dés utilisés dans le jeu.',
      items: [
        { label: 'Dés.pdf', badge: 'PDF', url: 'https://drive.google.com/file/d/17YSsTVPI1W6nP7laOevzaWXn7axGpjO0/view' },
        { label: 'Dé classique.png', badge: 'PNG', icon: '🖼️', url: 'https://drive.google.com/file/d/1v-cEJvaqL5H6SrNjmPJ21plS-sJI9-fR/view' },
        { label: 'Dé flammes.png', badge: 'PNG', icon: '🔥', url: 'https://drive.google.com/file/d/13FwdMcJL3QrpJ1140ALsm_y-J7sdkGTn/view' }
      ]
    },
    {
      icon: '📸',
      title: 'Activité de composition photographique',
      description: 'Clichés illustrant les notions de cadrage et de composition travaillées en cours.',
      items: [
        { label: 'Instant prégnant.JPG', badge: 'Photo', icon: '🖼️', url: 'https://drive.google.com/file/d/14zq3Zqt32G2b9rGlUOPjTOveUqLgrysd/view' },
        { label: 'Jeu sur le regard.jpeg', badge: 'Photo', icon: '🖼️', url: 'https://drive.google.com/file/d/1Uwg85Op3l_Gk2xmBKytBZ4ZpAOgwsGjh/view' },
        { label: 'Opposition.JPG', badge: 'Photo', icon: '🖼️', url: 'https://drive.google.com/file/d/1_T1ixKSqSHHHnq9wpA0tUJqNMYD045aV/view' },
        { label: 'Règle des tiers.png', badge: 'Photo', icon: '🖼️', url: 'https://drive.google.com/file/d/1eF_Y2vnpPmtrPvVR_YpFWKP_voPrJOjB/view' },
        { label: 'Surcadrage.jpg', badge: 'Photo', icon: '🖼️', url: 'https://drive.google.com/file/d/1Mj2wW2QlFHWFVpUED9TfIFnn7mGC1k7L/view' }
      ]
    }
  ]
}
</script>

<WikiProjectPage :project="project" />
