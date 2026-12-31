<script setup>
import { ref, computed, onMounted } from 'vue'
import { withBase } from 'vitepress'

const STORAGE_KEY_WIKI = 'hech_didac_wiki_projects'

// =========================================================================
// PROJETS PUBLIÉS OFFICIELLEMENT (visibles par tous les visiteurs)
// À compléter au fur et à mesure avec les travaux transmis par l'enseignant
// =========================================================================
const OFFICIAL_WIKI_PROJECTS = [
  {
    id: 'foyers-influenceurs',
    title: 'Le Foyer des Influenceurs',
    authors: 'Dalia Smaali, Chloé Steckx, Sara Cheng & Amadou Bamba Traoré',
    year: '2026-2027',
    category: 'jeu',
    summary: 'Jeu de plateau ludo-éducatif pour S1 (50 min) autour des réseaux sociaux : algorithme, fake news, vie privée et collaboration. Inclut livret de règles, fiche prépa FMTTN, 4 défis Kahoot, vidéo introductive, fichiers découpeuse laser et modélisations 3D.',
    tags: ['FMTTN', 'CSEM', 'Réseaux sociaux', 'FabLab', 'Kahoot'],
    image: '/wiki/foyers-influenceurs/logo.png',
    link: '/wiki/foyers-influenceurs',
    linkLabel: 'Ouvrir la fiche du projet →'
  },
  {
    id: 'cluedo-cyberharcelement',
    title: 'Cluedo : Cyberharcèlement',
    authors: 'Juliette Renard, Florence D\'Archambeau, Michael Jamar, Olivier Henrion & Vincianne Schoonbroodt',
    year: '2026-2027',
    category: 'jeu',
    summary: 'Enquête Cluedo adaptée au cyberharcèlement pour S1-S2 et Forme 3 (2×50 min) : 6 suspects fictifs, 6 moyens de harcèlement, 8 lieux/plateformes, pions & jetons 3D (.3mf/.stl), aménagements raisonnables et vidéo YouTube.',
    tags: ['FMTTN', 'Cyberharcèlement', 'Investigation', 'Impression 3D', 'Forme 3'],
    image: '/wiki/cluedo-cyberharcelement/pion.jpg',
    link: '/wiki/cluedo-cyberharcelement',
    linkLabel: 'Ouvrir la fiche du projet →'
  },
  {
    id: 'cyber-enquete',
    title: 'Cyber-Enquête : Sauve le réseau de l\'école !',
    authors: 'Stéphanie Mülverstedt, Maude Pierre & Audrey Van Ceulebroeck',
    year: '2026-2027',
    category: 'jeu',
    summary: 'Jeu coopératif pour classe entière (P6-S1, 50 min) : course contre la montre face à un hacker autour des cybermenaces, de la sécurité numérique et des fake news. Inclut guide PDF 21 pages, PowerPoint interactif, vidéo immersive, VectorCraft et 3D.',
    tags: ['FMTTN', 'Cybersécurité', 'Coopératif', 'PowerPoint interactif', '3D'],
    image: '/wiki/cyber-enquete/cover.jpg',
    link: '/wiki/cyber-enquete',
    linkLabel: 'Ouvrir la fiche du projet →'
  },
  {
    id: 'gans',
    title: 'GANS : Le jeu de sécurité numérique',
    authors: 'Anita Langohr, Sabrina Siragusa & Jonathan Valenzano',
    year: '2026-2027',
    category: 'jeu',
    summary: 'Jeu de l\'oie cybersécurité pour S1 (2-4 joueurs, 25-35 min) : plateau gravé à la découpeuse laser, 4 pions 3D (Tinkercad & Gemini/Meshy), 108 cartes, 88 boucliers, dossier PDF 20 pages et version web jouable en ligne.',
    tags: ['FMTTN', 'Sécurité numérique', 'Découpeuse laser', '3D', 'Version web'],
    image: '/wiki/gans/cover.jpg',
    link: '/wiki/gans',
    linkLabel: 'Ouvrir la fiche du projet →'
  },
  {
    id: 'sector-67',
    title: 'Sector 67 : IA Centrale',
    authors: 'Mariëlle Van Dijk & Gérard Vromen',
    year: '2026-2027',
    category: 'jeu',
    summary: 'Escape Game hybride pour S3 autour de l\'IA et de l\'esprit critique face aux algorithmes : plateau physique, jetons Pénalité 3D, Genially interactif, 3 mini-jeux (câblage, cadenas, radio), IA factice et fiche prépa FMTTN.',
    tags: ['FMTTN', 'Intelligence artificielle', 'Escape Game', 'Genially', '3D'],
    image: '/wiki/sector-67/logo.jpg',
    link: '/wiki/sector-67',
    linkLabel: 'Ouvrir la fiche du projet →'
  },
  {
    id: 'le-defi-des-marches',
    title: 'Le Défi des Marches',
    authors: 'Jordan Casamento, Mathis Rodès, Justin Wasterlain & Thien-Phuong Truong',
    year: '2026-2027',
    category: 'jeu',
    summary: 'Jeu de réinvestissement pour S1 (50 min, variante rapide 20 min) autour des mots de passe, des images générées par IA, de la création de contenu et des mèmes. Inclut fiche de prépa complète, grille d\'observation, fiche de synthèse et tickets de sortie.',
    tags: ['FMTTN', 'IA ou pas ?', 'Sécurité numérique', 'Mèmes', 'Stratégie'],
    image: '/wiki/le-defi-des-marches/cover.jpg',
    link: '/wiki/le-defi-des-marches',
    linkLabel: 'Ouvrir la fiche du projet →'
  },
  {
    id: 'ole-pattes',
    title: 'Olé Pattes',
    authors: 'Emma Di Mascia, Amélie Sarlet, Victor Weishaupt & Daphné Depuis',
    year: '2026-2027',
    category: 'jeu',
    summary: 'Jeu de révision de fin d\'année pour S1 couvrant les 4 domaines FMTTN en 8 manches chrono (232 cartes, dessin, 3 mots-clés, phishing, choix de logiciels, algorithmes). Inclut plateaux V1/V2/laser, pions 3D et fiche prépa complète.',
    tags: ['FMTTN', 'Révision S1', 'Hardware', 'Sécurité', 'Algorithmes'],
    image: '/wiki/ole-pattes/plateau-v1.png',
    link: '/wiki/ole-pattes',
    linkLabel: 'Ouvrir la fiche du projet →'
  }
]

const categories = [
  { id: 'all', label: 'Tous les travaux', icon: '📚' },
  { id: 'jeu', label: 'Jeux de société', icon: '🎲' },
  { id: 'video', label: 'Vidéos & Médias', icon: '🎬' },
  { id: 'atelier', label: 'Ateliers numériques', icon: '💻' },
  { id: 'fablab', label: 'FabLab (Laser & 3D)', icon: '🖨️' }
]

const activeCategory = ref('all')
const searchQuery = ref('')
const showSubmitForm = ref(false)
const localProjects = ref([])
const submitFeedback = ref('')

const form = ref({
  title: '',
  authors: '',
  year: '2026-2027',
  category: 'jeu',
  summary: '',
  tags: '',
  link: '',
  image: ''
})

onMounted(() => {
  if (typeof window === 'undefined') return
  try {
    const raw = localStorage.getItem(STORAGE_KEY_WIKI)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) localProjects.value = parsed
    }
  } catch (e) {}
})

const allProjects = computed(() => {
  return [...OFFICIAL_WIKI_PROJECTS, ...localProjects.value]
})

const filteredProjects = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return allProjects.value.filter(p => {
    const matchCat = activeCategory.value === 'all' || p.category === activeCategory.value
    if (!matchCat) return false
    if (!q) return true
    const haystack = [
      p.title,
      p.authors,
      p.summary,
      p.year,
      ...(Array.isArray(p.tags) ? p.tags : [])
    ].join(' ').toLowerCase()
    return haystack.includes(q)
  })
})

function getCategoryMeta(catId) {
  return categories.find(c => c.id === catId) || { label: 'Projet', icon: '📄' }
}

function resolveProjectUrl(url) {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return withBase(url)
}

function isExternalUrl(url) {
  return !!url && (url.startsWith('http://') || url.startsWith('https://'))
}

function handleAddProject() {
  if (!form.value.title.trim() || !form.value.summary.trim()) {
    submitFeedback.value = 'Veuillez renseigner au minimum un titre et une description.'
    return
  }
  const newProj = {
    id: `local-${Date.now()}`,
    title: form.value.title.trim(),
    authors: form.value.authors.trim() || 'Équipe étudiante M1',
    year: form.value.year.trim() || '2026-2027',
    category: form.value.category,
    summary: form.value.summary.trim(),
    tags: form.value.tags
      .split(',')
      .map(t => t.trim())
      .filter(Boolean),
    link: form.value.link.trim(),
    linkLabel: 'Voir le travail ↗',
    image: form.value.image.trim(),
    isLocal: true
  }
  localProjects.value.unshift(newProj)
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY_WIKI, JSON.stringify(localProjects.value))
    } catch (e) {}
  }
  form.value = {
    title: '',
    authors: '',
    year: '2026-2027',
    category: 'jeu',
    summary: '',
    tags: '',
    link: '',
    image: ''
  }
  submitFeedback.value = '✓ Projet ajouté en aperçu local ! Pour une publication définitive pour toute la classe, transmettez-le à l\'enseignant.'
  setTimeout(() => { submitFeedback.value = '' }, 5000)
}

function removeLocalProject(id) {
  localProjects.value = localProjects.value.filter(p => p.id !== id)
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY_WIKI, JSON.stringify(localProjects.value))
    } catch (e) {}
  }
}
</script>

<template>
  <div class="wiki-container">
    <!-- EN-TÊTE DU WIKI -->
    <div class="wiki-hero">
      <div class="wiki-hero-badge">📚 Galerie Collaborative • Master 1 Math-Numérique (HECh)</div>
      <h1>Wiki des travaux étudiants</h1>
      <p>
        Cet espace rassemble des exemples concrets de productions réalisées dans le cadre du cours de <strong>Didactique du numérique</strong> :
        jeux de société ludo-éducatifs, capsules médias, ateliers pratiques et prototypes FabLab (découpeuse laser &amp; impression 3D).
      </p>
      <div class="wiki-hero-actions">
        <a :href="withBase('/')" class="wiki-btn-secondary">← Retour à l'accueil</a>
        <button type="button" class="wiki-btn-primary" @click="showSubmitForm = !showSubmitForm">
          {{ showSubmitForm ? '✕ Fermer le formulaire' : '➕ Proposer / Ajouter un travail' }}
        </button>
      </div>
    </div>

    <!-- FORMULAIRE D'AJOUT DE TRAVAIL -->
    <div v-if="showSubmitForm" class="wiki-form-card">
      <h3>➕ Ajouter une réalisation au Wiki</h3>
      <p class="wiki-form-note">
        Les travaux ajoutés ici s'enregistrent immédiatement en aperçu local dans ce navigateur. La publication officielle visible par tous les étudiants est centralisée par l'enseignant.
      </p>

      <div class="wiki-form-grid">
        <div class="wiki-field">
          <label>Titre du projet *</label>
          <input v-model="form.title" type="text" placeholder="Ex : Cyber-Enquête — Le jeu de plateau" />
        </div>
        <div class="wiki-field">
          <label>Auteur(s) / Groupe</label>
          <input v-model="form.authors" type="text" placeholder="Ex : Prénom Nom, Prénom Nom" />
        </div>
        <div class="wiki-field">
          <label>Catégorie</label>
          <select v-model="form.category">
            <option v-for="cat in categories.filter(c => c.id !== 'all')" :key="cat.id" :value="cat.id">
              {{ cat.icon }} {{ cat.label }}
            </option>
          </select>
        </div>
        <div class="wiki-field">
          <label>Année académique</label>
          <input v-model="form.year" type="text" placeholder="2026-2027" />
        </div>
      </div>

      <div class="wiki-field" style="margin-top: 0.75rem;">
        <label>Description du projet *</label>
        <textarea v-model="form.summary" rows="3" placeholder="Présentez l'objectif pédagogique, les mécaniques utilisées et ce que les élèves apprennent..."></textarea>
      </div>

      <div class="wiki-form-grid" style="margin-top: 0.75rem;">
        <div class="wiki-field">
          <label>Mots-clés (séparés par des virgules)</label>
          <input v-model="form.tags" type="text" placeholder="Ex : FMTTN, Éducation aux médias, FabLab" />
        </div>
        <div class="wiki-field">
          <label>Lien vers le dossier / la vidéo (optionnel)</label>
          <input v-model="form.link" type="url" placeholder="https://drive.google.com/..." />
        </div>
        <div class="wiki-field">
          <label>URL de l'image de couverture (optionnel)</label>
          <input v-model="form.image" type="url" placeholder="https://..." />
        </div>
      </div>

      <div v-if="submitFeedback" class="wiki-feedback">{{ submitFeedback }}</div>

      <div class="wiki-form-actions">
        <button type="button" class="wiki-btn-primary" @click="handleAddProject">
          💾 Enregistrer dans le Wiki
        </button>
      </div>
    </div>

    <!-- BARRE DE RECHERCHE & FILTRES -->
    <div class="wiki-toolbar">
      <div class="wiki-cats">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          :class="['wiki-cat-pill', { active: activeCategory === cat.id }]"
          @click="activeCategory = cat.id"
        >
          {{ cat.icon }} {{ cat.label }}
        </button>
      </div>
      <div class="wiki-search-wrap">
        <span>🔍</span>
        <input
          v-model="searchQuery"
          type="text"
          class="wiki-search-input"
          placeholder="Rechercher un projet, un thème, un auteur..."
        />
      </div>
    </div>

    <!-- GRILLE DES TRAVAUX -->
    <div v-if="filteredProjects.length > 0" class="wiki-grid">
      <article v-for="proj in filteredProjects" :key="proj.id" class="wiki-card">
        <a
          v-if="proj.link"
          :href="resolveProjectUrl(proj.link)"
          :target="isExternalUrl(proj.link) ? '_blank' : undefined"
          :rel="isExternalUrl(proj.link) ? 'noopener noreferrer' : undefined"
          class="wiki-card-cover-link"
        >
          <div v-if="proj.image" class="wiki-card-cover" :class="{ 'is-logo': proj.image.includes('logo') }">
            <img :src="resolveProjectUrl(proj.image)" :alt="proj.title" loading="lazy" />
          </div>
          <div v-else class="wiki-card-cover placeholder">
            <span>{{ getCategoryMeta(proj.category).icon }}</span>
          </div>
        </a>
        <template v-else>
          <div v-if="proj.image" class="wiki-card-cover" :class="{ 'is-logo': proj.image.includes('logo') }">
            <img :src="resolveProjectUrl(proj.image)" :alt="proj.title" loading="lazy" />
          </div>
          <div v-else class="wiki-card-cover placeholder">
            <span>{{ getCategoryMeta(proj.category).icon }}</span>
          </div>
        </template>

        <div class="wiki-card-body">
          <div class="wiki-card-top">
            <span class="wiki-card-cat">{{ getCategoryMeta(proj.category).icon }} {{ getCategoryMeta(proj.category).label }}</span>
            <span class="wiki-card-year">{{ proj.year }}</span>
          </div>
          <h3>{{ proj.title }}</h3>
          <div class="wiki-card-authors">👤 {{ proj.authors }}</div>
          <p class="wiki-card-desc">{{ proj.summary }}</p>
          <div v-if="proj.tags && proj.tags.length" class="wiki-card-tags">
            <span v-for="tag in proj.tags" :key="tag" class="wiki-tag">#{{ tag }}</span>
          </div>
          <div class="wiki-card-footer">
            <a
              v-if="proj.link"
              :href="resolveProjectUrl(proj.link)"
              :target="isExternalUrl(proj.link) ? '_blank' : undefined"
              :rel="isExternalUrl(proj.link) ? 'noopener noreferrer' : undefined"
              class="wiki-card-link"
            >
              {{ proj.linkLabel || 'Consulter le travail ↗' }}
            </a>
            <span v-else class="wiki-card-nolink">Aperçu de la fiche</span>
            <button
              v-if="proj.isLocal"
              type="button"
              class="wiki-btn-remove"
              @click="removeLocalProject(proj.id)"
              title="Retirer cet aperçu local"
            >
              🗑️
            </button>
          </div>
        </div>
      </article>
    </div>

    <!-- ÉTAT INITIAL (EN ATTENTE DES PREMIERS TRAVAUX) -->
    <div v-else class="wiki-empty-state">
      <div class="wiki-empty-icon">🗂️</div>
      <h3>{{ searchQuery || activeCategory !== 'all' ? 'Aucun projet ne correspond à votre filtre' : 'La galerie est prête à accueillir les premiers travaux !' }}</h3>
      <p v-if="!searchQuery && activeCategory === 'all'">
        Les réalisations sélectionnées de la promotion (jeux de société, cartes IA, supports découpeuse laser &amp; 3D, ateliers numériques) seront publiées ici prochainement pour inspirer les futurs groupes.
      </p>
      <p v-else>
        Essayez de réinitialiser les filtres pour afficher l'ensemble des catégories.
      </p>
      <div class="wiki-empty-cards">
        <div class="wec-item"><strong>🎲 Jeux de société</strong><span>Règles, plateaux laser, pions 3D &amp; cartes IA</span></div>
        <div class="wec-item"><strong>🎬 Vidéos &amp; Médias</strong><span>Capsules de sensibilisation &amp; esprit critique</span></div>
        <div class="wec-item"><strong>💻 Ateliers numériques</strong><span>Guides élèves, Escape Games &amp; grilles critériées</span></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wiki-container {
  max-width: 1160px;
  margin: 1.5rem auto 4rem auto;
  padding: 0 1rem;
}

.wiki-hero {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(16, 185, 129, 0.08) 100%);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: 2rem 1.8rem;
  text-align: center;
  margin-bottom: 1.5rem;
}

.wiki-hero-badge {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 0.75rem;
}

.wiki-hero h1 {
  margin: 0 0 0.6rem 0;
  font-size: 2rem;
  font-weight: 800;
}

.wiki-hero p {
  max-width: 720px;
  margin: 0 auto 1.25rem auto;
  color: var(--vp-c-text-2);
  font-size: 0.98rem;
  line-height: 1.55;
}

.wiki-hero-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

.wiki-btn-primary,
.wiki-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.wiki-btn-primary {
  background: var(--vp-c-brand-1);
  color: #ffffff;
  border: none;
}

.wiki-btn-secondary {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}

.wiki-form-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1.4rem;
  margin-bottom: 1.5rem;
}

.wiki-form-card h3 {
  margin: 0 0 0.35rem 0;
}

.wiki-form-note {
  margin: 0 0 1rem 0;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.wiki-form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
}

.wiki-field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.wiki-field label {
  font-size: 0.82rem;
  font-weight: 600;
}

.wiki-field input,
.wiki-field select,
.wiki-field textarea {
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border-radius: 8px;
  padding: 0.5rem 0.7rem;
  font-size: 0.9rem;
}

.wiki-feedback {
  margin-top: 0.75rem;
  padding: 0.55rem 0.8rem;
  background: #ecfdf5;
  color: #065f46;
  border: 1px solid #a7f3d0;
  border-radius: 8px;
  font-size: 0.85rem;
}

.wiki-form-actions {
  margin-top: 1rem;
  display: flex;
  justify-content: flex-end;
}

.wiki-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.wiki-cats {
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
}

.wiki-cat-pill {
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border-radius: 999px;
  padding: 0.35rem 0.85rem;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
}

.wiki-cat-pill.active {
  background: var(--vp-c-brand-1);
  color: #ffffff;
  border-color: var(--vp-c-brand-1);
}

.wiki-search-wrap {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  padding: 0.3rem 0.8rem;
  min-width: 240px;
}

.wiki-search-input {
  border: none;
  outline: none;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 0.88rem;
  width: 100%;
}

.wiki-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
}

.wiki-card {
  display: flex;
  flex-direction: column;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.wiki-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-brand-1);
}

.wiki-card-cover {
  height: 160px;
  background: var(--vp-c-bg-alt);
  overflow: hidden;
}

.wiki-card-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wiki-card-cover.is-logo {
  background: var(--vp-c-bg);
  padding: 0.75rem;
}

.wiki-card-cover.is-logo img {
  object-fit: contain;
}

.wiki-card-cover.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
}

.wiki-card-body {
  padding: 1rem 1.1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.wiki-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.45rem;
}

.wiki-card-cat {
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.wiki-card-body h3 {
  margin: 0 0 0.25rem 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.wiki-card-authors {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.55rem;
}

.wiki-card-desc {
  margin: 0 0 0.75rem 0;
  font-size: 0.88rem;
  line-height: 1.45;
  flex: 1;
}

.wiki-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}

.wiki-tag {
  font-size: 0.72rem;
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
}

.wiki-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 0.65rem;
  border-top: 1px solid var(--vp-c-divider);
}

.wiki-card-link {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.wiki-card-nolink {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}

.wiki-btn-remove {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 0.9rem;
}

.wiki-empty-state {
  background: var(--vp-c-bg-soft);
  border: 1px dashed var(--vp-c-divider);
  border-radius: 16px;
  padding: 2.5rem 1.5rem;
  text-align: center;
}

.wiki-empty-icon {
  font-size: 2.6rem;
  margin-bottom: 0.5rem;
}

.wiki-empty-state h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
}

.wiki-empty-state p {
  max-width: 600px;
  margin: 0 auto 1.5rem auto;
  color: var(--vp-c-text-2);
  font-size: 0.92rem;
  line-height: 1.5;
}

.wiki-empty-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.85rem;
  max-width: 820px;
  margin: 0 auto;
}

.wec-item {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 0.9rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.84rem;
}

.wec-item span {
  color: var(--vp-c-text-2);
}
</style>
