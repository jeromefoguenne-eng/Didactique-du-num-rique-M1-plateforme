<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
})

const lightboxImage = ref(null)

function resolveAsset(src) {
  if (!src) return ''
  if (src.startsWith('http://') || src.startsWith('https://')) return src
  return withBase(src)
}

function openLightbox(img) {
  lightboxImage.value = img
}

function closeLightbox() {
  lightboxImage.value = null
}
</script>

<template>
  <div class="wpp-container">
    <!-- FIL D'ARIANE -->
    <nav class="wpp-breadcrumb" aria-label="Navigation Wiki">
      <a :href="withBase('/wiki-travaux')" class="wpp-back-link">
        ← Retour au Wiki des travaux étudiants
      </a>
      <span class="wpp-crumb-sep">/</span>
      <span class="wpp-crumb-current">{{ project.title }}</span>
    </nav>

    <!-- BANNIÈRE HERO STANDARDISÉE -->
    <header class="wpp-hero">
      <div class="wpp-hero-content">
        <div class="wpp-hero-badges">
          <span class="wpp-badge-cat">{{ project.categoryIcon }} {{ project.categoryLabel }}</span>
          <span class="wpp-badge-year">{{ project.year }}</span>
        </div>
        <h1>{{ project.title }}</h1>
        <p v-if="project.subtitle" class="wpp-subtitle">{{ project.subtitle }}</p>
        <div class="wpp-authors">
          <span>👤</span> <strong>Auteurs :</strong> {{ project.authors }}
        </div>

        <div v-if="project.meta && project.meta.length" class="wpp-meta-grid">
          <div v-for="item in project.meta" :key="item.label" class="wpp-meta-chip">
            <span class="wpp-meta-icon">{{ item.icon }}</span>
            <div>
              <div class="wpp-meta-label">{{ item.label }}</div>
              <div class="wpp-meta-val">{{ item.value }}</div>
            </div>
          </div>
        </div>

        <div v-if="project.heroActions && project.heroActions.length" class="wpp-hero-actions">
          <a
            v-for="(act, idx) in project.heroActions"
            :key="act.label"
            :href="resolveAsset(act.url)"
            target="_blank"
            rel="noopener noreferrer"
            :class="idx === 0 ? 'wpp-btn-primary' : 'wpp-btn-secondary'"
          >
            {{ act.label }}
          </a>
        </div>
      </div>

      <div v-if="project.logo || project.cover" class="wpp-hero-media">
        <img
          v-if="project.logo"
          :src="resolveAsset(project.logo)"
          :alt="`Logo ${project.title}`"
          class="wpp-hero-logo"
          @click="openLightbox({ src: project.logo, caption: `Logo — ${project.title}` })"
        />
        <img
          v-else-if="project.cover"
          :src="resolveAsset(project.cover)"
          :alt="project.title"
          class="wpp-hero-cover"
          @click="openLightbox({ src: project.cover, caption: project.title })"
        />
      </div>
    </header>

    <!-- MOTS-CLÉS -->
    <div v-if="project.tags && project.tags.length" class="wpp-tags-bar">
      <span v-for="tag in project.tags" :key="tag" class="wpp-tag">#{{ tag }}</span>
    </div>

    <!-- 1. PRÉSENTATION & BUT DU JEU -->
    <section v-if="project.overview || project.goal" class="wpp-section">
      <div class="wpp-section-head">
        <h2>🎯 Présentation &amp; objectif du projet</h2>
      </div>
      <div class="wpp-two-col">
        <div v-if="project.overview" class="wpp-card">
          <h3>Pitch &amp; concept</h3>
          <p class="wpp-prose">{{ project.overview }}</p>
        </div>
        <div v-if="project.goal" class="wpp-card wpp-card-accent">
          <h3>🏆 But du jeu / Défi</h3>
          <p class="wpp-prose">{{ project.goal }}</p>
          <p v-if="project.winCondition" class="wpp-win-note">{{ project.winCondition }}</p>
        </div>
      </div>
    </section>

    <!-- 2. THÉMATIQUES & ANCRAGE PÉDAGOGIQUE -->
    <section v-if="project.themes && project.themes.length" class="wpp-section">
      <div class="wpp-section-head">
        <h2>🧠 Thématiques &amp; ancrage pédagogique (FMTTN / CSEM)</h2>
      </div>
      <div class="wpp-themes-grid">
        <div
          v-for="theme in project.themes"
          :key="theme.title"
          class="wpp-theme-card"
          :style="theme.color ? { borderTopColor: theme.color } : {}"
        >
          <div class="wpp-theme-head">
            <span class="wpp-theme-icon">{{ theme.icon }}</span>
            <h3>{{ theme.title }}</h3>
          </div>
          <p v-if="theme.subtitle" class="wpp-theme-sub">{{ theme.subtitle }}</p>
          <p class="wpp-theme-desc">{{ theme.description }}</p>
          <a
            v-if="theme.link"
            :href="theme.link"
            target="_blank"
            rel="noopener noreferrer"
            class="wpp-inline-link"
          >
            {{ theme.linkLabel || 'Voir les cartes ↗' }}
          </a>
        </div>
      </div>

      <div v-if="project.objectives && project.objectives.length" class="wpp-card wpp-objectives-box">
        <h3>📋 Attendus &amp; compétences travaillées</h3>
        <ul class="wpp-list">
          <li v-for="obj in project.objectives" :key="obj">{{ obj }}</li>
        </ul>
      </div>
    </section>

    <!-- 3. VIDÉO INTRODUCTIVE -->
    <section v-if="project.video" class="wpp-section">
      <div class="wpp-section-head">
        <h2>🎬 {{ project.video.title || 'Vidéo de présentation' }}</h2>
      </div>
      <div class="wpp-video-card">
        <div class="wpp-video-frame-wrap">
          <iframe
            :src="project.video.embedUrl"
            :title="project.video.title || 'Vidéo de présentation'"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
        <div v-if="project.video.url" class="wpp-video-footer">
          <span v-if="project.video.note" class="wpp-muted">{{ project.video.note }}</span>
          <a :href="project.video.url" target="_blank" rel="noopener noreferrer" class="wpp-inline-link">
            {{ project.video.linkLabel || (project.video.url.includes('youtu') ? 'Ouvrir la vidéo sur YouTube ↗' : 'Ouvrir la vidéo sur Google Drive ↗') }}
          </a>
        </div>
      </div>
    </section>

    <!-- 4. MATÉRIEL & MÉCANIQUES DE JEU -->
    <section v-if="(project.material && project.material.length) || (project.rules && project.rules.length)" class="wpp-section">
      <div class="wpp-section-head">
        <h2>🎲 Matériel &amp; fonctionnement du jeu</h2>
      </div>
      <div class="wpp-two-col">
        <div v-if="project.material && project.material.length" class="wpp-card">
          <h3>📦 Contenu de la boîte</h3>
          <ul class="wpp-list wpp-material-list">
            <li v-for="item in project.material" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div v-if="project.rules && project.rules.length" class="wpp-card">
          <h3>⚙️ Déroulement d'un tour &amp; mécaniques</h3>
          <div v-for="rule in project.rules" :key="rule.title" class="wpp-rule-block">
            <strong>{{ rule.title }}</strong>
            <p>{{ rule.text }}</p>
          </div>
        </div>
      </div>

      <div v-if="project.specialCards && project.specialCards.length" class="wpp-card wpp-special-box">
        <h3>⚡ {{ project.specialCardsTitle || 'Cartes spéciales / Avantages' }}</h3>
        <div class="wpp-special-grid">
          <div v-for="sc in project.specialCards" :key="sc.name" class="wpp-special-item">
            <span class="wpp-special-icon">{{ sc.icon }}</span>
            <div>
              <strong>{{ sc.name }}</strong>
              <p>{{ sc.effect }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. SCÉNARIO DIDACTIQUE (SI PRÉSENT) -->
    <section v-if="project.scenario && project.scenario.length" class="wpp-section">
      <div class="wpp-section-head">
        <h2>⏱️ Scénario didactique en classe</h2>
      </div>
      <div class="wpp-timeline">
        <div v-for="step in project.scenario" :key="step.phase" class="wpp-timeline-item">
          <div class="wpp-timeline-badge">{{ step.duration }}</div>
          <div class="wpp-timeline-body">
            <h3>{{ step.phase }}</h3>
            <p>{{ step.description }}</p>
            <div v-if="step.teacher" class="wpp-timeline-meta">
              <strong>Posture de l'enseignant :</strong> {{ step.teacher }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. ACTIVITÉS NUMÉRIQUES / KAHOOT -->
    <section v-if="project.interactiveLinks && project.interactiveLinks.length" class="wpp-section">
      <div class="wpp-section-head">
        <h2>📱 {{ project.interactiveTitle || 'Défis interactifs associés' }}</h2>
        <p v-if="project.interactiveNote" class="wpp-section-desc">{{ project.interactiveNote }}</p>
      </div>
      <div class="wpp-links-grid">
        <a
          v-for="item in project.interactiveLinks"
          :key="item.url"
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
          class="wpp-interactive-card"
        >
          <span class="wpp-ic-icon">{{ item.icon || '🎮' }}</span>
          <div class="wpp-ic-body">
            <strong>{{ item.title }}</strong>
            <span v-if="item.subtitle">{{ item.subtitle }}</span>
          </div>
          <span class="wpp-ic-arrow">↗</span>
        </a>
      </div>
    </section>

    <!-- 7. GALERIE VISUELLE -->
    <section v-if="project.gallery && project.gallery.length" class="wpp-section">
      <div class="wpp-section-head">
        <h2>🖼️ Galerie &amp; aperçus visuels</h2>
      </div>
      <div class="wpp-gallery-grid">
        <figure
          v-for="img in project.gallery"
          :key="img.src"
          class="wpp-gallery-item"
          @click="openLightbox(img)"
        >
          <img :src="resolveAsset(img.src)" :alt="img.caption || project.title" loading="lazy" />
          <figcaption v-if="img.caption">{{ img.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- 8. RESSOURCES & FICHIERS DU PROJET (DRIVE / FABLAB) -->
    <section v-if="project.resourceGroups && project.resourceGroups.length" class="wpp-section">
      <div class="wpp-section-head">
        <h2>📂 Toutes les ressources du projet</h2>
        <p class="wpp-section-desc">
          Retrouvez ci-dessous l'ensemble des documents pédagogiques, cartes, plateaux, fichiers de fabrication (découpeuse laser &amp; 3D) et médias associés.
        </p>
      </div>
      <div class="wpp-resources-grid">
        <div v-for="group in project.resourceGroups" :key="group.title" class="wpp-res-card">
          <h3>{{ group.icon }} {{ group.title }}</h3>
          <p v-if="group.description" class="wpp-res-desc">{{ group.description }}</p>
          <ul class="wpp-res-list">
            <li v-for="file in group.items" :key="file.url">
              <a :href="resolveAsset(file.url)" target="_blank" rel="noopener noreferrer" class="wpp-res-link">
                <span class="wpp-res-file-icon">{{ file.icon || '📄' }}</span>
                <span class="wpp-res-file-name">{{ file.label }}</span>
                <span v-if="file.badge" class="wpp-res-badge">{{ file.badge }}</span>
                <span class="wpp-res-ext">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- LIGHTBOX -->
    <div v-if="lightboxImage" class="wpp-lightbox" @click="closeLightbox">
      <button type="button" class="wpp-lightbox-close" @click.stop="closeLightbox" aria-label="Fermer">✕</button>
      <div class="wpp-lightbox-inner" @click.stop>
        <img :src="resolveAsset(lightboxImage.src)" :alt="lightboxImage.caption || ''" />
        <p v-if="lightboxImage.caption">{{ lightboxImage.caption }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wpp-container {
  max-width: 1120px;
  margin: 1rem auto 4rem auto;
  padding: 0 1rem;
}

.wpp-breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.88rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.wpp-back-link {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 600;
}

.wpp-back-link:hover {
  text-decoration: underline;
}

.wpp-crumb-sep {
  color: var(--vp-c-text-3);
}

.wpp-crumb-current {
  color: var(--vp-c-text-2);
}

.wpp-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(220px, 0.8fr);
  gap: 1.5rem;
  align-items: center;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(16, 185, 129, 0.08) 100%);
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  padding: 2rem;
  margin-bottom: 1rem;
  overflow: hidden;
}

.wpp-hero-content {
  min-width: 0;
}

.wpp-hero-badges {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}

.wpp-badge-cat,
.wpp-badge-year {
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
}

.wpp-badge-cat {
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.wpp-badge-year {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.wpp-hero h1 {
  margin: 0 0 0.5rem 0;
  font-size: 2.1rem;
  font-weight: 800;
  line-height: 1.2;
}

.wpp-subtitle {
  margin: 0 0 0.85rem 0;
  font-size: 1.02rem;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}

.wpp-authors {
  font-size: 0.9rem;
  color: var(--vp-c-text-1);
  margin-bottom: 1rem;
}

.wpp-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.65rem;
  margin-bottom: 1.25rem;
}

.wpp-meta-chip {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 0.55rem 0.75rem;
  min-width: 0;
}

.wpp-meta-chip > div {
  min-width: 0;
  flex: 1;
}

.wpp-meta-icon {
  font-size: 1.2rem;
  flex-shrink: 0;
  line-height: 1.2;
}

.wpp-meta-label {
  font-size: 0.7rem;
  color: var(--vp-c-text-2);
  text-transform: uppercase;
  letter-spacing: 0.03em;
  overflow-wrap: anywhere;
}

.wpp-meta-val {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.3;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.wpp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.wpp-btn-primary,
.wpp-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.55rem 1.05rem;
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
}

.wpp-btn-primary {
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.wpp-btn-secondary {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}

.wpp-hero-media {
  display: flex;
  align-items: center;
  justify-content: center;
}

.wpp-hero-logo {
  max-width: 240px;
  max-height: 240px;
  width: 100%;
  object-fit: contain;
  border-radius: 16px;
  background: var(--vp-c-bg);
  padding: 0.75rem;
  border: 1px solid var(--vp-c-divider);
  cursor: zoom-in;
}

.wpp-hero-cover {
  width: 100%;
  max-height: 260px;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid var(--vp-c-divider);
  cursor: zoom-in;
}

.wpp-tags-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.75rem;
}

.wpp-tag {
  font-size: 0.76rem;
  font-weight: 600;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.wpp-section {
  margin-bottom: 2.25rem;
}

.wpp-section-head {
  margin-bottom: 1rem;
}

.wpp-section-head h2 {
  margin: 0;
  font-size: 1.38rem;
  font-weight: 800;
  border-top: none;
  padding-top: 0;
}

.wpp-section-desc {
  margin: 0.35rem 0 0 0;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.wpp-two-col {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1rem;
}

.wpp-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  padding: 1.25rem;
  min-width: 0;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.wpp-card h3 {
  margin: 0 0 0.65rem 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.wpp-card-accent {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(59, 130, 246, 0.06) 100%);
  border-color: rgba(16, 185, 129, 0.35);
}

.wpp-prose {
  margin: 0;
  font-size: 0.93rem;
  line-height: 1.6;
}

.wpp-win-note {
  margin: 0.75rem 0 0 0;
  padding-top: 0.65rem;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.wpp-themes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 0.9rem;
  margin-bottom: 1rem;
}

.wpp-theme-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-top: 4px solid var(--vp-c-brand-1);
  border-radius: 12px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.wpp-theme-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.25rem;
}

.wpp-theme-icon {
  font-size: 1.25rem;
}

.wpp-theme-head h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
}

.wpp-theme-sub {
  margin: 0 0 0.4rem 0;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
}

.wpp-theme-desc {
  margin: 0 0 0.75rem 0;
  font-size: 0.86rem;
  line-height: 1.45;
  flex: 1;
}

.wpp-objectives-box {
  margin-top: 0.5rem;
}

.wpp-list {
  margin: 0;
  padding-left: 1.2rem;
  font-size: 0.9rem;
  line-height: 1.55;
}

.wpp-list li {
  margin-bottom: 0.3rem;
}

.wpp-material-list {
  columns: 1;
}

.wpp-rule-block {
  margin-bottom: 0.75rem;
  font-size: 0.89rem;
  line-height: 1.5;
}

.wpp-rule-block:last-child {
  margin-bottom: 0;
}

.wpp-rule-block p {
  margin: 0.15rem 0 0 0;
  color: var(--vp-c-text-2);
}

.wpp-special-box {
  margin-top: 1rem;
}

.wpp-special-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
}

.wpp-special-item {
  display: flex;
  gap: 0.6rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 0.75rem;
  font-size: 0.86rem;
}

.wpp-special-icon {
  font-size: 1.3rem;
}

.wpp-special-item p {
  margin: 0.15rem 0 0 0;
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  line-height: 1.4;
}

.wpp-video-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
}

.wpp-video-frame-wrap {
  position: relative;
  width: 100%;
  padding-top: 56.25%;
  background: #000;
}

.wpp-video-frame-wrap iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.wpp-video-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  font-size: 0.85rem;
}

.wpp-muted {
  color: var(--vp-c-text-2);
}

.wpp-timeline {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.wpp-timeline-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1rem 1.15rem;
}

.wpp-timeline-badge {
  flex-shrink: 0;
  min-width: 72px;
  text-align: center;
  font-size: 0.82rem;
  font-weight: 800;
  padding: 0.3rem 0.6rem;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.wpp-timeline-body h3 {
  margin: 0 0 0.3rem 0;
  font-size: 1rem;
  font-weight: 700;
}

.wpp-timeline-body p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
}

.wpp-timeline-meta {
  margin-top: 0.45rem;
  font-size: 0.83rem;
  color: var(--vp-c-text-2);
}

.wpp-links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 0.8rem;
}

.wpp-interactive-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 0.9rem 1rem;
  text-decoration: none;
  color: var(--vp-c-text-1);
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.wpp-interactive-card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-1);
}

.wpp-ic-icon {
  font-size: 1.5rem;
}

.wpp-ic-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  font-size: 0.88rem;
}

.wpp-ic-body span {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}

.wpp-ic-arrow {
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.wpp-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}

.wpp-gallery-item {
  margin: 0;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  cursor: zoom-in;
}

.wpp-gallery-item img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.wpp-gallery-item figcaption {
  padding: 0.6rem 0.85rem;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.wpp-resources-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

.wpp-res-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  padding: 1.15rem;
}

.wpp-res-card h3 {
  margin: 0 0 0.35rem 0;
  font-size: 1.02rem;
  font-weight: 700;
}

.wpp-res-desc {
  margin: 0 0 0.75rem 0;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.wpp-res-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.wpp-res-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.65rem;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  text-decoration: none;
  color: var(--vp-c-text-1);
  font-size: 0.85rem;
  transition: border-color 0.15s ease;
  min-width: 0;
}

.wpp-res-link:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.wpp-res-file-name {
  flex: 1;
  min-width: 0;
  font-weight: 600;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.wpp-res-badge {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.1rem 0.45rem;
  border-radius: 6px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
}

.wpp-res-ext {
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.wpp-inline-link {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.wpp-inline-link:hover {
  text-decoration: underline;
}

.wpp-lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.84);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.wpp-lightbox-close {
  position: fixed;
  top: 1.2rem;
  right: 1.2rem;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  font-size: 1.2rem;
  cursor: pointer;
}

.wpp-lightbox-inner {
  max-width: 92vw;
  max-height: 90vh;
  text-align: center;
}

.wpp-lightbox-inner img {
  max-width: 100%;
  max-height: 82vh;
  border-radius: 12px;
  background: #ffffff;
}

.wpp-lightbox-inner p {
  color: #ffffff;
  margin-top: 0.6rem;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .wpp-hero {
    grid-template-columns: 1fr;
    padding: 1.35rem;
  }
  .wpp-hero h1 {
    font-size: 1.65rem;
  }
  .wpp-timeline-item {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>
