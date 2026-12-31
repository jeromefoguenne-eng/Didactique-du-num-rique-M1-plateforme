---
title: "Cyber-Enquête : Sauve le réseau de l'école ! — Wiki des travaux étudiants"
layout: page
sidebar: false
---

<script setup>
const project = {
  title: 'Cyber-Enquête : Sauve le réseau de l\'école !',
  subtitle: 'Jeu coopératif d\'éducation aux médias et au numérique pour toute la classe : cybersécurité, protection des données personnelles et désinformation.',
  authors: 'Stéphanie Mülverstedt, Maude Pierre & Audrey Van Ceulebroeck',
  year: '2026-2027',
  categoryIcon: '🔐',
  categoryLabel: 'Jeu de société',
  cover: '/wiki/cyber-enquete/cover.jpg',
  tags: ['FMTTN', 'Cybersécurité', 'Données personnelles', 'Fake news', 'P6-S1', 'Coopératif', 'PowerPoint interactif', 'Impression 3D', 'VectorCraft'],
  meta: [
    { icon: '🎓', label: 'Public cible', value: '11 à 14 ans (fin P6 / S1)' },
    { icon: '⏱️', label: 'Durée', value: '50 min (30-40 min de jeu)' },
    { icon: '👥', label: 'Joueurs', value: '1 ou plus (classe entière)' },
    { icon: '🤝', label: 'Approche', value: 'Course coopérative contre la montre' }
  ],
  heroActions: [
    {
      label: '📖 Guide de conception complet (21 p. PDF) ↗',
      url: '/wiki/cyber-enquete/guide-conception.pdf'
    },
    {
      label: '🖥️ PowerPoint interactif (iCloud Drive) ↗',
      url: 'https://www.icloud.com/iclouddrive/05dT18Z5jPe0h3kifPcqIPO1w'
    },
    {
      label: '🎬 Vidéo immersive (iCloud Drive) ↗',
      url: 'https://www.icloud.com/iclouddrive/0a4ir2UokYyr0jo_cYoRaUt0A'
    }
  ],
  overview: 'Alerte : le réseau informatique de l\'école a été piraté ! Un hacker menace de publier toutes les données personnelles des élèves s\'ils ne relèvent pas ses défis avant la 9e heure de cours du vendredi. Tout le monde joue simultanément depuis sa place grâce au PowerPoint interactif projeté au tableau, avec un seul pion commun sur le plateau : le hacker qui progresse inexorablement au fil de la semaine.',
  goal: 'Double mission : chaque joueur (ou binôme/groupe) doit sécuriser ses données en complétant sa barre de téléchargement de 10 cases avant que le hacker n\'atteigne la 9e heure du vendredi.',
  winCondition: 'Victoire collective lorsque tous les joueurs ont complété leur barre (ceux qui ont terminé peuvent aider un camarade). Si le hacker atteint la dernière case, la mission est échouée mais chacun conserve sa réussite individuelle.',
  themes: [
    {
      icon: '⚠️',
      title: 'Cybermenaces',
      subtitle: 'Cartes vertes • Reconnaître',
      color: '#16a34a',
      description: 'Phishing et faux messages, usurpations d\'identité, vols de données, cyberarnaques et tentatives de manipulation.'
    },
    {
      icon: '🔒',
      title: 'Sécurité numérique',
      subtitle: 'Cartes violettes • Bons réflexes',
      color: '#7c3aed',
      description: 'Mots de passe, Wi-Fi public, QR codes, mises à jour, protection des données personnelles, codes SMS et géolocalisation.'
    },
    {
      icon: '📰',
      title: 'Fake news',
      subtitle: 'Cartes oranges • Vérifier avant de partager',
      color: '#ea580c',
      description: 'Reconnaître les fausses informations, évaluer la fiabilité des sources, confronter les informations et prendre du recul avant de partager.'
    },
    {
      icon: '💥',
      title: 'Cartes Surprise',
      subtitle: 'Cartes rouges • Aléas & suspense',
      color: '#dc2626',
      description: 'Bonnes nouvelles (Pare-feu activé, Antivirus efficace, Professeur absent : le hacker recule) ou mauvaises nouvelles (Batterie à plat, Heure de colle, Panne de réseau, Attaque/Virus : le hacker avance).'
    }
  ],
  objectives: [
    'Adopter une gestion responsable de son identité numérique, de ses traces et de ses données personnelles (FMTTN Volet Numérique — Sécurité).',
    'Adopter un comportement responsable face aux risques numériques, notamment les cyberattaques et le cyberharcèlement.',
    'Identifier les informations relevant de la vie privée, reconnaître les risques et proposer des actions adaptées.',
    'Comprendre les fake news et les moyens de les repérer (référence circulaire 9694 du 26 mars 2026).',
    'Développer une pensée critique et complexe en justifiant ses choix lors des mises en commun collectives.'
  ],
  material: [
    '1 plateau de jeu représentant une semaine de cours (lundi → vendredi 9e heure), imprimé/plastifié en A3 et préparé dans VectorCraft pour découpeuse laser',
    '1 pion « hacker » modélisé en 3D (.stl via ChatGPT → Gemini + explorations Tinkercad)',
    '1 dé personnalisé à 6 faces (deux « 1 », deux « 2 », un « 3 », une face « Surprise ★ »)',
    'Cartes Cyber-Enquête (QCM, vrai/faux, associations, intrus, remise en ordre, réponses ouvertes) avec corrections',
    '8 cartes Surprise illustrées (bonnes et mauvaises nouvelles)',
    'PowerPoint interactif projeté au tableau (menu, cartes, corrections, boutons de navigation)',
    'Barres de téléchargement de 10 cases (version papier ou plastifiée) et crayons/marqueurs effaçables',
    '1 vidéo immersive d\'introduction (réalisée avec ChatGPT, ElevenLabs et iMovie)'
  ],
  rules: [
    {
      title: '1. Lancer le dé unique',
      text: 'Un élève qui n\'a pas encore lancé le dé effectue le lancer (pas de sens de jeu prédéfini). Deux issues : 1/2/3 = avancer le hacker et choisir une carte Cyber-Enquête ; ★ = tirer une carte Surprise.'
    },
    {
      title: '2. Réflexion & réponse simultanée',
      text: 'La carte Cyber-Enquête est projetée via le PowerPoint interactif. Tous les élèves (en solo, binôme ou petits groupes de 3-4) réfléchissent et notent leur réponse individuellement.'
    },
    {
      title: '3. Justification & validation',
      text: 'L\'enseignant anime la mise en commun et affiche la correction avec la règle « À retenir ». Bonne réponse : +1 case coloriée sur sa barre de téléchargement. Mauvaise réponse : 0 case (mais aucune élimination).'
    },
    {
      title: '4. Entraide & fin de partie',
      text: 'Un joueur qui a complété ses 10 cases continue de participer en aidant un camarade de son choix. La partie se termine dès que toutes les barres sont complètes (victoire) ou que le hacker atteint vendredi 9e heure.'
    }
  ],
  specialCardsTitle: 'Cartes Surprise (événements imprévus)',
  specialCards: [
    {
      icon: '🧱',
      name: 'Pare-feu activé',
      effect: 'Bonne nouvelle : le hacker recule de 2 cases.'
    },
    {
      icon: '🛡️',
      name: 'Antivirus efficace / Professeur absent',
      effect: 'Bonnes nouvelles : le hacker recule d\'1 case.'
    },
    {
      icon: '🔋',
      name: 'Batterie à plat / Heure de colle / Panne de réseau',
      effect: 'Mauvaises nouvelles : le hacker avance d\'1 case.'
    },
    {
      icon: '🦠',
      name: 'Attaque du hacker / Virus informatique',
      effect: 'Mauvaises nouvelles : le hacker avance de 2 cases.'
    }
  ],
  scenario: [
    {
      duration: '5 min',
      phase: 'Mise en situation & amorce immersive',
      description: 'Diffusion de la vidéo immersive simulant le piratage de l\'ordinateur de la classe, présentation de la mission et explication synthétique des règles.',
      teacher: 'Lance le scénario narratif et distribue les barres de téléchargement (papier ou plastifiées).'
    },
    {
      duration: '30-40 min',
      phase: 'Le jeu (expérimenté dans 2 classes de S1)',
      description: 'Enchaînement des tours (dé, hacker, cartes Cyber-Enquête ou Surprise), réponses simultanées, justification des choix, confrontation des raisonnements et corrections projetées.',
      teacher: 'Anime le PowerPoint interactif, guide les échanges et valorise l\'erreur comme occasion d\'apprendre.'
    },
    {
      duration: '5-10 min',
      phase: 'Bilan oral collectif',
      description: 'Retour réflexif sans imposer de synthèse écrite : « Qu\'avez-vous appris ? », « Quelles erreurs éviter à l\'avenir ? », « Quels réflexes adopter au quotidien ? »',
      teacher: 'Privilégie la verbalisation et le transfert dans les usages quotidiens (smartphone, réseaux sociaux, Internet).'
    }
  ],
  interactiveTitle: 'Supports numériques & liens externes (iCloud Drive)',
  interactiveNote: 'Le PowerPoint interactif et la vidéo immersive d\'introduction sont hébergés sur iCloud Drive (liens extraits du guide PDF).',
  interactiveLinks: [
    {
      icon: '🖥️',
      title: 'PowerPoint interactif',
      subtitle: 'Menu, plateau, cartes Cyber-Enquête, Surprise & corrections',
      url: 'https://www.icloud.com/iclouddrive/05dT18Z5jPe0h3kifPcqIPO1w'
    },
    {
      icon: '🎬',
      title: 'Vidéo immersive d\'introduction',
      subtitle: 'Scénario du piratage (ChatGPT, ElevenLabs & iMovie)',
      url: 'https://www.icloud.com/iclouddrive/0a4ir2UokYyr0jo_cYoRaUt0A'
    }
  ],
  gallery: [
    {
      src: '/wiki/cyber-enquete/cover.jpg',
      caption: 'Couverture & plateau hebdomadaire — Cyber-Enquête'
    },
    {
      src: '/wiki/cyber-enquete/supports.jpg',
      caption: 'Aperçu du PowerPoint interactif et des supports'
    },
    {
      src: '/wiki/cyber-enquete/cartes-cyber-enquete.jpg',
      caption: 'Les 3 thématiques et exemple de carte recto/verso projetée'
    },
    {
      src: '/wiki/cyber-enquete/cartes-surprise.jpg',
      caption: 'Les 8 cartes Surprise (bonnes et mauvaises nouvelles)'
    },
    {
      src: '/wiki/cyber-enquete/photo-hacker.jpg',
      caption: 'Photographie mise en scène (surcadrage, contraste rouge/noir)'
    },
    {
      src: '/wiki/cyber-enquete/plateau-laser.jpg',
      caption: 'Plateau A3 plastifié & préparation vectorielle dans VectorCraft'
    },
    {
      src: '/wiki/cyber-enquete/modelisation-3d.jpg',
      caption: 'Pion hacker & dé personnalisé en 3D (ChatGPT → Gemini + Tinkercad)'
    }
  ],
  resourceGroups: [
    {
      icon: '📘',
      title: 'Guide de conception complet',
      description: 'Le document PDF illustré de 21 pages retraçant toute la démarche (règles, FMTTN, photo, IA, VectorCraft, 3D, tests en classe).',
      items: [
        { label: 'Guide de conception — Cyber-Enquête (21 pages)', badge: 'PDF', icon: '📄', url: '/wiki/cyber-enquete/guide-conception.pdf' }
      ]
    },
    {
      icon: '☁️',
      title: 'Supports numériques interactifs',
      description: 'Ressources externes partagées par le groupe sur iCloud Drive.',
      items: [
        { label: 'PowerPoint interactif (cartes, corrections, menu)', badge: 'iCloud', icon: '🖥️', url: 'https://www.icloud.com/iclouddrive/05dT18Z5jPe0h3kifPcqIPO1w' },
        { label: 'Vidéo immersive (amorce du piratage)', badge: 'iCloud', icon: '🎬', url: 'https://www.icloud.com/iclouddrive/0a4ir2UokYyr0jo_cYoRaUt0A' }
      ]
    }
  ]
}
</script>

<WikiProjectPage :project="project" />
