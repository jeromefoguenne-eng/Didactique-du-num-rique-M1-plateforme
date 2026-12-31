---
title: "Olé Pattes — Wiki des travaux étudiants"
layout: page
sidebar: false
---

<script setup>
const project = {
  title: 'Olé Pattes',
  subtitle: 'Jeu de révision dynamique de fin d\'année couvrant les 4 domaines du référentiel FMTTN de 1re secondaire en 8 manches rythmées.',
  authors: 'Emma Di Mascia, Amélie Sarlet, Victor Weishaupt & Daphné Depuis',
  year: '2026-2027',
  categoryIcon: '🐾',
  categoryLabel: 'Jeu de société',
  cover: '/wiki/ole-pattes/plateau-v1.png',
  tags: ['FMTTN', 'CSEM', 'Révision S1', 'Hardware & Software', 'Sécurité', 'Algorithmes', 'Impression 3D', 'Découpeuse laser'],
  meta: [
    { icon: '🎓', label: 'Public cible', value: '1re secondaire (S1)' },
    { icon: '⏱️', label: 'Durée', value: '200 min (révision + jeu)' },
    { icon: '👥', label: 'Équipes', value: '4 à 5 élèves par équipe' },
    { icon: '🃏', label: 'Matériel', value: '232 cartes & 8 manches' }
  ],
  heroActions: [
    {
      label: '📄 Dossier complet & fiche prépa FMTTN (DOCX)',
      url: '/wiki/ole-pattes/dossier-ole-pattes.docx'
    }
  ],
  overview: '« Olé Pattes » est un jeu de société de révision de fin d\'année pensé pour mobiliser de manière dynamique et collaborative l\'ensemble des notions de numérique de 1re secondaire. Les équipes de 4 à 5 élèves s\'affrontent sur 8 manches (1 minute chrono chacune) réparties dans les 4 grands domaines du référentiel FMTTN : dessiner, deviner en 3 mots-clés, repérer les erreurs dans des messages suspects, choisir le bon logiciel, expliquer avec le bon vocabulaire, devinettes, « oui/non/à condition que… » et suivi d\'algorithmes.',
  goal: 'Remporter un maximum de cartes et de pions « pattes » en 1 minute par manche pour accumuler le plus de points à la fin de la partie.',
  winCondition: 'L\'équipe qui gagne le plus de cartes sur une manche remporte le pion. En cas d\'égalité sur une manche, « quitte ou double » : le pion est remis en jeu sur la manche suivante ! En cas d\'égalité finale, l\'équipe ayant remporté le plus de manches gagne.',
  themes: [
    {
      icon: '🔴',
      title: 'Informations & données',
      subtitle: 'Manches 1 (Dessiner) & 5 (Expliquer)',
      color: '#dc2626',
      description: 'Hardware vs software, périphériques, mémoire vive/morte, stockage interne/externe : faire deviner en dessinant ou expliquer avec le vocabulaire précis.'
    },
    {
      icon: '🟢',
      title: 'Communication & collaboration',
      subtitle: 'Manches 2 (3 mots-clés) & 6 (Qui suis-je ?)',
      color: '#16a34a',
      description: 'Messagerie instantanée, courriel (expéditeur, objet, spam, pièce jointe…), réseaux socionumériques et nétiquette.'
    },
    {
      icon: '🌸',
      title: 'Sécurité',
      subtitle: 'Manches 3 (Jeu des erreurs) & 7 (Oui/Non/À condition)',
      color: '#db2777',
      description: 'Repérer les indices de messages suspects/phishing et décider si un contenu peut être publié en ligne (vie privée, droit à l\'image).'
    },
    {
      icon: '🔵',
      title: 'Création de contenus',
      subtitle: 'Manches 4 (Bon logiciel) & 8 (Cerveau du code)',
      color: '#2563eb',
      description: 'Choisir le logiciel le plus adapté à une intention (avec vol de carte possible par l\'équipe adverse) et suivre un petit algorithme écrit en français.'
    }
  ],
  objectives: [
    'Distinguer hardware/software, mémoire vive/morte, stockage interne/externe et utiliser le terme périphérique.',
    'Utiliser adéquatement le vocabulaire du software (extension, favori) et du réseau (connexion, routeur, réseau, adresse IP).',
    'Expliciter les spécificités de différents réseaux socionumériques et citer des apps de messagerie instantanée / courriel.',
    'Maîtriser le vocabulaire du courriel et de la communication numérique (expéditeur, destinataire, objet, pièce jointe, spam, chat…).',
    'Associer les apprentissages aux activités quotidiennes, adopter une posture ergonomique et identifier les dangers/risques.'
  ],
  material: [
    '1 plateau de jeu (V1 illustrée, V2 épurée et version découpeuse laser)',
    '8 pions « pattes de chat » modélisés en 3D (1, 2 ou 3 empreintes)',
    '232 cartes de jeu réparties dans les 4 domaines / 8 manches',
    'Cartes générées avec l\'IA (mots & situations de choix de logiciel)',
    '1 grille 4×4 (pour la manche « Cerveau du code »)',
    '1 tableau pour dessiner + 1 marqueur',
    'Livret des règles recto-verso illustré'
  ],
  rules: [
    {
      title: '1. Manches 1, 2 et 5 (faire deviner)',
      text: 'L\'équipe choisit ceux qui devinent et celui qui fait deviner. En 1 minute chrono, placer la carte sur le front et faire deviner le mot en dessinant (manche 1), en 3 mots-clés (manche 2) ou en expliquant avec le vocabulaire précis (manche 5).'
    },
    {
      title: '2. Manches 3, 4, 6, 7 et 8 (jeu collectif)',
      text: 'Toute l\'équipe joue simultanément pendant 1 minute pour remporter un maximum de cartes et doit justifier chaque réponse (indices de phishing, choix de logiciel, publication sous conditions, case d\'arrivée d\'un algorithme).'
    },
    {
      title: '3. Défi / vol de carte (manche 4)',
      text: 'L\'équipe adverse peut récupérer la carte si elle propose un logiciel encore plus pertinent et justifie correctement son choix.'
    },
    {
      title: '4. Quitte ou double',
      text: 'En cas d\'égalité sur une manche, le pion est remis en jeu sur la manche suivante, qui vaut alors 2 pions d\'un coup !'
    }
  ],
  scenario: [
    {
      duration: '50 min',
      phase: 'Phase 1 — Amorce & activation des connaissances',
      description: 'Questions ouvertes collectives pour faire émerger les souvenirs des notions vues durant l\'année dans les 4 domaines du référentiel.',
      teacher: 'Guide la réflexion et note les idées principales au tableau sans tout donner d\'avance.'
    },
    {
      duration: '50 min',
      phase: 'Phase 2 — Révision active des 4 domaines',
      description: 'Rappel structuré (Informations & données, Communication & collaboration, Sécurité, Création de contenus) avec exemples, exercices et prise de notes.',
      teacher: 'Médiateur et accompagnateur : reformule, corrige les confusions et vérifie la compréhension.'
    },
    {
      duration: '50 min',
      phase: 'Phase 3 — Synthèse, structuration & lancement du jeu',
      description: 'Synthèse collective des notions essentielles sur la fiche récapitulative avant de lancer les parties d\'« Olé Pattes ».',
      teacher: 'Organise les savoirs et fait le lien explicite entre les révisions et les 8 manches du jeu.'
    }
  ],
  gallery: [
    {
      src: '/wiki/ole-pattes/plateau-v1.png',
      caption: 'Plateau de jeu V1 — Les 8 manches et les 4 thèmes'
    },
    {
      src: '/wiki/ole-pattes/plateau-v2.png',
      caption: 'Plateau de jeu V2 (version épurée)'
    },
    {
      src: '/wiki/ole-pattes/plateau-laser.png',
      caption: 'Fichier de découpe laser du plateau'
    },
    {
      src: '/wiki/ole-pattes/pions-3d.png',
      caption: 'Pions « pattes de chat » modélisés en 3D (1, 2 et 3 points)'
    },
    {
      src: '/wiki/ole-pattes/regles-1.png',
      caption: 'Règles du jeu — Comment jouer et gagner'
    },
    {
      src: '/wiki/ole-pattes/regles-2.png',
      caption: 'Règles du jeu — Détail des 8 manches'
    },
    {
      src: '/wiki/ole-pattes/cartes-ia.png',
      caption: 'Exemples de cartes générées avec l\'IA (recto/verso)'
    },
    {
      src: '/wiki/ole-pattes/photo-pattes.png',
      caption: 'Photo d\'illustration de la boîte de jeu'
    }
  ],
  resourceGroups: [
    {
      icon: '📄',
      title: 'Dossier complet téléchargeable',
      description: 'Contient la fiche de préparation pédagogique FMTTN complète, les règles, les plateaux V1/V2/laser, les pions 3D et les exemples de cartes.',
      items: [
        { label: 'Olé Pattes — Dossier complet & fiche prépa FMTTN', badge: 'DOCX', icon: '📘', url: '/wiki/ole-pattes/dossier-ole-pattes.docx' }
      ]
    }
  ]
}
</script>

<WikiProjectPage :project="project" />
