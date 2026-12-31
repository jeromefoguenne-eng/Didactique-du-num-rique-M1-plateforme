---
title: "Cluedo : Cyberharcèlement — Wiki des travaux étudiants"
layout: page
sidebar: false
---

<script setup>
const project = {
  title: 'Cluedo : Cyberharcèlement',
  subtitle: 'Mener l\'enquête pour comprendre les formes de cyberharcèlement, identifier les plateformes concernées et apprendre à agir.',
  authors: 'Juliette Renard, Florence D\'Archambeau, Michael Jamar, Olivier Henrion & Vincianne Schoonbroodt',
  year: '2026-2027',
  categoryIcon: '🕵️',
  categoryLabel: 'Jeu de société',
  cover: '/wiki/cluedo-cyberharcelement/pion.jpg',
  tags: ['FMTTN', 'Éducation aux médias', 'Cyberharcèlement', 'S1-S2', 'Forme 3', 'Impression 3D', 'Démarche d\'investigation'],
  meta: [
    { icon: '🎓', label: 'Public cible', value: 'S1-S2 & spécialisé Forme 3' },
    { icon: '⏱️', label: 'Durée', value: '2 × 50 min (partie 20-30 min)' },
    { icon: '👥', label: 'Joueurs', value: '3 à 6 enquêteurs' },
    { icon: '🔍', label: 'Approche', value: 'Investigation & coopération' }
  ],
  heroActions: [
    {
      label: '📂 Dossier complet SharePoint ↗',
      url: 'https://hech-my.sharepoint.com/:f:/g/personal/e2606973_student_hech_be/IgDwUvY9DTICRYBR39Qoib-nAUCEpTkNPOFxOy7_FZ-s8aM?e=bV9U2Z'
    },
    {
      label: '📖 Règles du jeu (PDF) ↗',
      url: 'https://hech-my.sharepoint.com/:b:/g/personal/e2606973_student_hech_be/IQAjdOB4-q2hRpMurApP2oCCAeq6fc2WsDwWhBs6ZdlYMR8?e=Sb2hix'
    },
    {
      label: '📄 Document complet (Google Docs) ↗',
      url: 'https://docs.google.com/document/d/1ORGLZOTl1nCfeHa0wva9JnpMi8TwMv4Y/edit'
    }
  ],
  overview: 'Adaptation pédagogique du célèbre Cluedo consacrée au cyberharcèlement. Un élève est victime de comportements malveillants à l\'école et sur les réseaux sociaux : les joueurs incarnent des enquêteurs chargés de découvrir QUI est responsable (6 suspects fictifs sous pseudos), COMMENT il a agi (6 moyens de harcèlement) et OÙ les faits se sont déroulés (8 lieux physiques ou plateformes numériques).',
  goal: 'Découvrir secrètement les 3 cartes cachées dans l\'enveloppe « Dossier confidentiel » : le suspect, le moyen de harcèlement et le lieu ou la plateforme.',
  winCondition: 'Le premier enquêteur qui formule une accusation exacte (« J\'ACCUSE ! ») remporte la partie. En cas d\'erreur, il reste en jeu comme témoin et continue de montrer ses cartes.',
  themes: [
    {
      icon: '🎭',
      title: '6 formes de cyberharcèlement',
      subtitle: 'Les moyens (jetons 3D)',
      color: '#dc2626',
      description: 'Insultes, menaces, diffusion de rumeurs, usurpation d\'identité, création d\'un groupe contre une personne et montage humiliant (y compris par IA).'
    },
    {
      icon: '📱',
      title: '8 lieux d\'enquête',
      subtitle: 'École & plateformes numériques',
      color: '#2563eb',
      description: 'Cour de récréation, Classe, Instagram, TikTok, Snapchat, SMS, Discord et Roblox — pour montrer que le harcèlement suit la victime 24 h/24.'
    },
    {
      icon: '🕵️',
      title: '6 suspects sous pseudos',
      subtitle: 'Personnages fictifs (pions 3D)',
      color: '#7c3aed',
      description: '@PixelDu67 (bleu), @EchOoo (vert), @XxNovaxX (noir), @OroyorO (mauve), @EclipseSolaire (jaune) et @Flash2007 (rouge) — aucun élève de la classe n\'est visé.'
    },
    {
      icon: '🛡️',
      title: 'Citoyenneté & réaction',
      subtitle: 'Posture victime / témoin',
      color: '#16a34a',
      description: 'Ne pas participer ni partager, conserver les preuves (captures d\'écran), bloquer/signaler les comptes et en parler à un adulte de confiance.'
    }
  ],
  objectives: [
    'Utiliser adéquatement en contexte les termes liés au profil et à la protection de la vie privée (FMTTN Volet 2 — Savoir).',
    'Proposer et mettre en place des actions pertinentes face au cyberharcèlement, à la cyberattaque ou à la cybermanipulation (Savoir-faire).',
    'Réagir de manière responsable face aux risques numériques (Compétence).',
    'Expliciter des spécificités de différents réseaux socionumériques (Communication & collaboration).',
    'Analyser des indices, éliminer des hypothèses de façon logique et justifier oralement ses déductions.'
  ],
  video: {
    title: 'Vidéo de présentation du jeu',
    embedUrl: 'https://www.youtube.com/embed/e3ZK-jdnZfA?rel=0',
    url: 'https://www.youtube.com/watch?v=e3ZK-jdnZfA',
    linkLabel: 'Ouvrir la vidéo sur YouTube ↗',
    note: 'Présentation vidéo du jeu Cluedo : Cyberharcèlement réalisée par l\'équipe (Enquête Cyberharcèlement 4).'
  },
  material: [
    '1 plateau de jeu avec 8 lieux, couloirs et passages secrets (Roblox ↔ Discord, Instagram ↔ TikTok)',
    '6 pions suspects imprimés en 3D (fichiers .3mf et .stl fournis)',
    '6 jetons « moyens de harcèlement » imprimés en 3D (6 couleurs)',
    '20 cartes d\'enquête (6 suspects, 6 moyens, 8 lieux)',
    '1 enveloppe « Dossier confidentiel »',
    'Fiches d\'enquêteur effaçables et marqueurs effaçables',
    '2 dés classiques',
    'Supports d\'aménagements raisonnables (adaptés Forme 3)'
  ],
  rules: [
    {
      title: '1. Mise en place',
      text: 'Une carte de chaque catégorie (Suspect, Moyen, Lieu) est glissée secrètement dans le « Dossier confidentiel ». Les 17 cartes restantes sont distribuées face cachée entre les joueurs, qui les cochent sur leur fiche d\'enquêteur.'
    },
    {
      title: '2. Se déplacer',
      text: 'Lancer les deux dés pour rejoindre un lieu par sa porte, emprunter un passage secret (Roblox ↔ Discord, Instagram ↔ TikTok), ou profiter d\'un double 1 / double 6 pour aller dans le lieu de son choix.'
    },
    {
      title: '3. Formuler une hypothèse & interroger',
      text: 'Dans un lieu, annoncer « Je soupçonne [Suspect] d\'avoir commis [Moyen] sur [Lieu] ». Le premier joueur à gauche possédant l\'une des 3 cartes doit la montrer discrètement.'
    },
    {
      title: '4. Noter & accuser',
      text: 'Éliminer progressivement les cartes sur la fiche d\'enquêteur. Dès qu\'un joueur pense avoir la solution, il annonce « J\'ACCUSE ! » et vérifie secrètement l\'enveloppe (une seule accusation autorisée par joueur).'
    }
  ],
  specialCardsTitle: 'Aménagements raisonnables & différenciation (Forme 3)',
  specialCards: [
    {
      icon: '🧩',
      name: 'Pictogrammes & visuels',
      effect: 'Cartes illustrées et aide-mémoire des lieux et moyens affiché au tableau pour lever les difficultés de lecture ou de vocabulaire.'
    },
    {
      icon: '📋',
      name: 'Fiche simplifiée',
      effect: 'Étapes du tour de jeu guidées et phrase modèle à compléter pour formuler une hypothèse en confiance.'
    },
    {
      icon: '👥',
      name: 'Rôles en groupe',
      effect: 'Répartition explicite (lecteur, enquêteur, secrétaire, observateur) et fiches d\'enquêteur effaçables pour soutenir la mémorisation.'
    },
    {
      icon: '🖨️',
      name: 'Prolongement 3D',
      effect: 'Possibilité de faire concevoir puis imprimer de nouveaux pions en 3D par les élèves (niveau « Créer » de Bloom).'
    }
  ],
  scenario: [
    {
      duration: '10 min',
      phase: 'Phase 1 — Amorce & problématisation',
      description: 'Situation fictive de messages insultants, rumeurs et photo humiliante. Distinction entre simple dispute et harcèlement (répétition, intention, déséquilibre de force) et identification des rôles (harceleur, victime, témoins).',
      teacher: 'Fonction diagnostique : repère le vocabulaire et les représentations initiales avant de lancer l\'enquête.'
    },
    {
      duration: '70 min',
      phase: 'Phase 2 — Découverte & partie de Cluedo',
      description: 'Présentation interactive des 8 lieux, des 6 suspects sous pseudos et des 6 moyens (15 min), puis modélisation d\'un tour et parties en groupes de 3 à 6 élèves avec fiches d\'enquêteur.',
      teacher: 'Accompagne sans donner les réponses, relance la justification des hypothèses et observe via la grille critériée (évaluation formative & par les pairs).'
    },
    {
      duration: '30 min',
      phase: 'Phase 3 — Institutionnalisation & synthèse',
      description: 'Comparaison harcèlement / cyberharcèlement (audience, anonymat, traces, 24 h/24, rôle des témoins), trace écrite des 4 réflexes de protection et auto-évaluation sur mini-fiche.',
      teacher: 'Structure les savoirs et compare son observation à l\'auto-évaluation de chaque élève (co-évaluation).'
    }
  ],
  gallery: [
    {
      src: '/wiki/cluedo-cyberharcelement/pion.jpg',
      caption: 'Pion 3D « smartphone » imprimé par le groupe pour le plateau Cluedo'
    }
  ],
  resourceGroups: [
    {
      icon: '📁',
      title: 'Dossier complet & présentation',
      description: 'Accès global au dossier partagé SharePoint, au document Google Docs et à la présentation orale.',
      items: [
        { label: 'Dossier complet SharePoint (tous les fichiers)', badge: 'Dossier', icon: '📂', url: 'https://hech-my.sharepoint.com/:f:/g/personal/e2606973_student_hech_be/IgDwUvY9DTICRYBR39Qoib-nAUCEpTkNPOFxOy7_FZ-s8aM?e=bV9U2Z' },
        { label: 'Document de préparation complet (FMTTN + Ex 9)', badge: 'Google Docs', icon: '📝', url: 'https://docs.google.com/document/d/1ORGLZOTl1nCfeHa0wva9JnpMi8TwMv4Y/edit' },
        { label: 'Présentation orale — Mener l\'enquête en classe', badge: 'PDF', url: 'https://hech-my.sharepoint.com/:b:/g/personal/e2606973_student_hech_be/IQAYIsl4-sEvRqt7I7UA_Sy1AbGfvU-cxUOsgqwq_PhcSko?e=rDAo2X' },
        { label: 'Vidéo de présentation (YouTube)', badge: 'Vidéo', icon: '🎬', url: 'https://www.youtube.com/watch?v=e3ZK-jdnZfA' }
      ]
    },
    {
      icon: '🃏',
      title: 'Plateau, règles & supports imprimables',
      description: 'Tout le matériel nécessaire pour imprimer et animer une partie en classe.',
      items: [
        { label: 'CLUEDO Plateau de jeu.png', badge: 'PNG', icon: '🗺️', url: 'https://hech-my.sharepoint.com/:i:/g/personal/e2606973_student_hech_be/IQBkkb-3aRPgQ6xnqiG82EVuAftYp9l6HxbaKIr_e_kHGrU?e=1sbgvW' },
        { label: 'CLUEDO Les règles.pdf', badge: 'PDF', url: 'https://hech-my.sharepoint.com/:b:/g/personal/e2606973_student_hech_be/IQAjdOB4-q2hRpMurApP2oCCAeq6fc2WsDwWhBs6ZdlYMR8?e=Sb2hix' },
        { label: 'CLUEDO Cartes_A4_recto_verso.pdf', badge: 'PDF', url: 'https://hech-my.sharepoint.com/:b:/g/personal/e2606973_student_hech_be/IQBQMbOHDAc-QLIlro3pqStjAQio-llVaVqbJSQndJCTfMk?e=vSb8Lb' },
        { label: 'CLUEDO Fiches_enquete_A4_recto_verso.pdf', badge: 'PDF', url: 'https://hech-my.sharepoint.com/:b:/g/personal/e2606973_student_hech_be/IQBbCHCjD7GXRbAsCTNDCBZFAUiXOFhPHH7YFopmGhF_8yo?e=nG3CyK' }
      ]
    },
    {
      icon: '🧊',
      title: 'Modélisations 3D (pions & jetons)',
      description: 'Fichiers prêts à imprimer en 3D pour les 6 suspects et les 6 moyens de harcèlement.',
      items: [
        { label: 'Pions_Cluedo_6_couleurs (3).3mf', badge: '3MF', icon: '♟️', url: 'https://hech-my.sharepoint.com/:u:/g/personal/e2606973_student_hech_be/IQCrtAkimZ2DTJZOVxI0D0zfAcWd-oSjVGQwzZhao_yGm-o?e=vUGad3' },
        { label: 'CLUEDO Les pions 3D N26021-0078.stlvivi.stl', badge: 'STL', icon: '♟️', url: 'https://hech-my.sharepoint.com/:u:/g/personal/e2606973_student_hech_be/IQBiHvqrs3CERqlPvrrsx33bAeW_x4PtTuPEzXv209XONno?e=prX0a4' },
        { label: 'CLUEDO Jetons_harcelements_6_couleurs (2).3mf', badge: '3MF', icon: '🪙', url: 'https://hech-my.sharepoint.com/:u:/g/personal/e2606973_student_hech_be/IQDLgOnpN0qtTbQCE95XvIPzAXHPhoMMeiRhiqsFtjlwZOc?e=QCDCfv' }
      ]
    },
    {
      icon: '♿',
      title: 'Aménagements raisonnables',
      description: 'Photos des adaptations prévues pour l\'inclusion et la Forme 3.',
      items: [
        { label: 'Aménagement raisonnable CLUEDO.jpg', badge: 'JPG', icon: '🖼️', url: 'https://hech-my.sharepoint.com/:i:/g/personal/e2606973_student_hech_be/IQDo2Gu5pKVlSJm1SzchzGQaAe-Wjv0SZjNxoHz0_JGlGX4?e=47EhiA' },
        { label: 'Aménagement raisonnable CLUEDO 2.jpg', badge: 'JPG', icon: '🖼️', url: 'https://hech-my.sharepoint.com/:i:/g/personal/e2606973_student_hech_be/IQDYB-4s7gmEQpAUT4c782mqAYS3652PfzPFHj1WOwyrpjU?e=Wn3JaI' }
      ]
    }
  ]
}
</script>

<WikiProjectPage :project="project" />
