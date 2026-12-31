---
title: "GANS : Le jeu de sécurité numérique — Wiki des travaux étudiants"
layout: page
sidebar: false
---

<script setup>
const project = {
  title: 'GANS : Le jeu de sécurité numérique',
  subtitle: 'Déjoue les pièges du net sans y laisser tes plumes ! Un jeu de l\'oie moderne sur la cybersécurité, avec plateau gravé au laser, pions 3D et version numérique jouable en ligne.',
  authors: 'Anita Langohr, Sabrina Siragusa & Jonathan Valenzano',
  year: '2026-2027',
  categoryIcon: '🪿',
  categoryLabel: 'Jeu de société',
  cover: '/wiki/gans/cover.jpg',
  tags: ['FMTTN', 'CSEM', 'Sécurité numérique', 'S1', 'Découpeuse laser', 'Impression 3D', 'Tinkercad', 'Meshy', 'Version en ligne'],
  meta: [
    { icon: '🎓', label: 'Public cible', value: '1re secondaire (S1)' },
    { icon: '⏱️', label: 'Durée', value: '25 à 35 min (séance 50 min)' },
    { icon: '👥', label: 'Joueurs', value: '2 à 4 joueurs' },
    { icon: '🌐', label: 'Bonus', value: 'Version web jouable' }
  ],
  heroActions: [
    {
      label: '🎮 Jouer à GANS en ligne ↗',
      url: 'https://jonathanvalenzano-crypto.github.io/GANS/'
    },
    {
      label: '📂 Dossier complet SharePoint ↗',
      url: 'https://hech-my.sharepoint.com/:f:/g/personal/e2606905_student_hech_be/IgDossUkCy7dSrnCD3idLD6QAVH1DhD3K4o7qquoWB1QyoQ?e=SZ728G'
    },
    {
      label: '📖 Dossier final complet (20 p. PDF) ↗',
      url: '/wiki/gans/dossier-gans.pdf'
    }
  ],
  overview: 'Une oie pirate malveillante a piraté les serveurs de l\'école ! Inspiré du jeu de l\'oie, GANS invite les élèves de 1re secondaire à traverser le local informatique de la case « Entrée du local » jusqu\'aux « Serveurs » en répondant à des QCM sur la sécurité numérique et en gérant leurs jetons « Bouclier » face aux cartes « Mystère ».',
  goal: 'Atteindre le premier la case « Serveurs » à la fin du parcours (avec le compte exact au dé, sinon on avance puis recule du surplus), tout en accumulant des jetons « Bouclier » grâce aux bonnes réponses.',
  winCondition: 'Victoire du premier joueur qui atteint la case « Serveurs », quel que soit son nombre de jetons « Bouclier ». Personne n\'est éliminé et tout le monde participe jusqu\'à la fin.',
  themes: [
    {
      icon: '🔐',
      title: 'Gestion des données & authentification',
      subtitle: 'Cartes Question',
      color: '#2563eb',
      description: 'Mots de passe robustes, authentification, protection des données personnelles et vie privée.'
    },
    {
      icon: '🌐',
      title: 'Navigation sécurisée',
      subtitle: 'Cartes Question',
      color: '#16a34a',
      description: 'Repérer les liens suspects, comprendre les connexions/réseaux et adopter les bons réflexes sur le web.'
    },
    {
      icon: '💬',
      title: 'Réseaux sociaux & cyberharcèlement',
      subtitle: 'Cartes Question',
      color: '#7c3aed',
      description: 'Respect en ligne, droits à l\'image, signalement et comportements citoyens sur les réseaux socionumériques.'
    },
    {
      icon: '❓',
      title: 'Cartes « Mystère »',
      subtitle: 'Hasard & stratégie',
      color: '#ea580c',
      description: 'Récompensent une bonne action ou sanctionnent une mauvaise (avancer, reculer, donner ou perdre des boucliers, rejouer).'
    }
  ],
  objectives: [
    'Utiliser adéquatement en contexte le vocabulaire spécifique à la production, la collaboration, le partage et l\'interaction de médias (courriel, spam, messagerie instantanée…).',
    'Expliciter des spécificités de différents réseaux socionumériques.',
    'Utiliser adéquatement le vocabulaire spécifique au réseau (connexion, routeur, réseau, adresse IP).',
    'Utiliser adéquatement les notions d\'éthique numérique (vie privée, droit à l\'oubli, droit de retrait, liberté d\'expression, modération, licence open source).',
    'Adopter une posture citoyenne, respectueuse et bienveillante en ligne (CSEM).'
  ],
  material: [
    '1 plateau A3 horizontal (conçu sur Canva, vectorisé et gravé à la découpeuse laser du FabLab HECh)',
    '4 pions 3D (Clé USB bleue & Écran vert via Gemini + Meshy ; Cadenas rouge & Nuage blanc via Tinkercad)',
    '1 dé à 6 faces',
    '108 cartes (4 catégories de cartes « Question » QCM + cartes « Mystère »)',
    '88 jetons « Bouclier » et 1 sac en tissu',
    'Logo « oie pirate » créé avec Recraft puis retouché/décliné sur Canva',
    'Version numérique jouable en ligne hébergée sur GitHub Pages'
  ],
  rules: [
    {
      title: '1. Lancer le dé & avancer',
      text: 'Le joueur actif lance le dé et avance son pion sur le parcours. Plusieurs pions peuvent cohabiter sur une même case sans blocage.'
    },
    {
      title: '2. Carte « Question » (voisin de gauche = lecteur)',
      text: 'Le lecteur lit la question et les propositions A, B, C, D en cachant la réponse. Bonne réponse : +1 jeton « Bouclier » et le pion reste sur sa case. Mauvaise réponse : recul d\'1 case.'
    },
    {
      title: '3. Carte « Mystère » & jetons « Bouclier »',
      text: 'Le lecteur lit l\'action à voix haute (avancer, reculer, donner ou perdre un bouclier, tour supplémentaire). Les boucliers peuvent être dépensés pour réduire ou annuler un recul.'
    },
    {
      title: '4. Arrivée exacte sur « Serveurs »',
      text: 'Le résultat du dé doit correspondre exactement au nombre de cases restantes pour atteindre « Serveurs » ; sinon, le pion avance jusqu\'à la case puis recule du surplus.'
    }
  ],
  scenario: [
    {
      duration: '8 min',
      phase: 'Phase 1 — Amorce & problématisation (défi lancé)',
      description: 'Découverte du plateau « GANS », des pions et des jetons « Bouclier ». Explication du but du jeu (Serveurs), du rôle du lecteur et des règles de déplacement.',
      teacher: 'Explique brièvement les règles sans tout dévoiler et lance le défi numérique.'
    },
    {
      duration: '32 min',
      phase: 'Phase 2 — Recherche & programmation active',
      description: 'Parties en petits groupes (2, 3 ou 4 joueurs) : lancers de dé, questions QCM, gestion des boucliers et réactions aux cartes « Mystère ».',
      teacher: 'Circule entre les groupes, régule le rythme et aide à clarifier les désaccords éventuels.'
    },
    {
      duration: '10 min',
      phase: 'Phase 3 — Institutionnalisation & synthèse réflexive',
      description: 'Partage des pièges rencontrés pendant la partie, confrontation des points de vue et dégagement des bons réflexes (vie privée, réseaux, sécurité).',
      teacher: 'Anime la mise en commun, corrige/nuance les idées reçues et formalise les repères clés.'
    }
  ],
  interactiveTitle: 'Version numérique jouable',
  interactiveNote: 'Le groupe a également développé et publié une version interactive de GANS jouable directement dans le navigateur.',
  interactiveLinks: [
    {
      icon: '🎮',
      title: 'Ouvrir le jeu « GANS » en ligne',
      subtitle: 'jonathanvalenzano-crypto.github.io/GANS/',
      url: 'https://jonathanvalenzano-crypto.github.io/GANS/'
    }
  ],
  gallery: [
    {
      src: '/wiki/gans/plateau-bois.jpg',
      caption: 'Plateau « GANS » gravé à la découpeuse laser du FabLab HECh'
    },
    {
      src: '/wiki/gans/pions-imprimes.jpg',
      caption: 'Les 4 pions 3D imprimés : Clé USB, Écran, Nuage & Cadenas'
    },
    {
      src: '/wiki/gans/photo-surcadrage.jpg',
      caption: 'Photo — Surcadrage : le cadenas rouge et le dé'
    },
    {
      src: '/wiki/gans/photo-tiers.jpg',
      caption: 'Photo — Règle des tiers : le pion clé USB'
    },
    {
      src: '/wiki/gans/photo-instant.jpg',
      caption: 'Photo — Instant prégnant : le dé en suspension'
    },
    {
      src: '/wiki/gans/logo-creation.jpg',
      caption: 'Création du logo « oie pirate » (Recraft & déclinaisons Canva)'
    },
    {
      src: '/wiki/gans/cartes-gans.jpg',
      caption: 'Modèles et déclinaison des cartes sur Canva (générées via Gemini)'
    },
    {
      src: '/wiki/gans/pions-conception.jpg',
      caption: 'Conception hybride des pions : Gemini + Meshy vs Tinkercad'
    }
  ],
  resourceGroups: [
    {
      icon: '📘',
      title: 'Dossier complet & liens partagés',
      description: 'Accès au rapport PDF de 20 pages (règles, photo, logo, cartes, plateau laser, 3D, tests, leçon FMTTN), au SharePoint et à la version web.',
      items: [
        { label: 'Dossier final GANS (20 pages)', badge: 'PDF', icon: '📄', url: '/wiki/gans/dossier-gans.pdf' },
        { label: 'Dossier complet SharePoint (tous les fichiers)', badge: 'Dossier', icon: '📂', url: 'https://hech-my.sharepoint.com/:f:/g/personal/e2606905_student_hech_be/IgDossUkCy7dSrnCD3idLD6QAVH1DhD3K4o7qquoWB1QyoQ?e=SZ728G' },
        { label: 'Jeu « GANS » — Version numérique en ligne', badge: 'Web', icon: '🎮', url: 'https://jonathanvalenzano-crypto.github.io/GANS/' }
      ]
    }
  ]
}
</script>

<WikiProjectPage :project="project" />
