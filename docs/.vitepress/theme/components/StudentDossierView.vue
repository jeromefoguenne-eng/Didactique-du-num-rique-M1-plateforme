<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { userStore, OFFICIAL_EVALUATION_ITEMS, formatDeadlineDisplay } from '../stores/userStore'
import { INITIAL_REAL_FILES } from '../stores/studentSubmissionsData'
import { withBase } from 'vitepress'

// Authentification Enseignant
const isAuthenticated = ref(false)
const enteredPin = ref('')
const loginError = ref('')
const showPin = ref(false)

// Navigation et sélection de l'étudiant
const selectedEmail = ref('')
const dossierFilter = ref('all') // 'all' | 'part1' | 'part2' | 'quiz' | 'submitted_only'
const expandedTexts = ref({})
const expandedQuizAnswers = ref({})
const activeDocPreview = ref(null) // { fileId, fileName, type: 'pdf'|'docx'|'other', dataUrl, blobUrl, extractedText, viewMode, htmlContent, loading, error }
const isAnalyzingFile = ref({})
const gradeSaveFeedbacks = ref({})

// Initialisation au montage
onMounted(() => {
  userStore.syncFromStorage()
  userStore.syncWithCloud().catch(() => {})

  // Vérifier si déjà authentifié via la session courante
  if (typeof window !== 'undefined') {
    const sessionAuth = sessionStorage.getItem('didactique_admin_auth')
    if (sessionAuth === 'true') {
      isAuthenticated.value = true
    }

    // Récupérer l'email depuis l'URL (?student=...)
    const params = new URLSearchParams(window.location.search)
    const urlEmail = params.get('student')
    if (urlEmail) {
      selectedEmail.value = decodeURIComponent(urlEmail).toLowerCase().trim()
    } else {
      // Par défaut, sélectionner le premier étudiant de la liste
      const list = userStore.users
      if (list && list.length > 0) {
        selectedEmail.value = list[0].email
      }
    }
  }
})

// Mettre à jour l'URL lorsque l'étudiant change sans recharger la page
watch(selectedEmail, (newEmail) => {
  if (typeof window !== 'undefined' && newEmail) {
    const url = new URL(window.location.href)
    url.searchParams.set('student', newEmail)
    window.history.replaceState({}, '', url.toString())
    activeDocPreview.value = null
  }
})

function checkPin() {
  loginError.value = ''
  const clean = (enteredPin.value || '').trim()
  if (userStore.verifyAdminPin(clean)) {
    isAuthenticated.value = true
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('didactique_admin_auth', 'true')
    }
    userStore.clearAdminLockout()
    enteredPin.value = ''
    return
  }
  const rem = userStore.getAdminLockoutRemaining()
  if (rem > 0) {
    loginError.value = `🔒 Accès temporairement suspendu (${rem}s). Veuillez patienter.`
    return
  }
  const att = userStore.recordAdminAttempt(false)
  if (!att.allowed) {
    loginError.value = `🔒 Sécurité : trop d'échecs consécutifs. Accès temporairement suspendu (${att.remainingLockout}s).`
  } else {
    const remainingTries = Math.max(0, 5 - att.attempts)
    loginError.value = `Mot de passe enseignant incorrect (${remainingTries} tentative${remainingTries > 1 ? 's' : ''} restante${remainingTries > 1 ? 's' : ''}).`
  }
}

const users = computed(() => {
  return [...userStore.users].sort((a, b) => (a.lastName || '').localeCompare(b.lastName || ''))
})

const currentDossier = computed(() => {
  if (!selectedEmail.value) return null
  return userStore.getStudentFullDossier(selectedEmail.value)
})

const filteredItems = computed(() => {
  if (!currentDossier.value || !currentDossier.value.items) return []
  const all = currentDossier.value.items

  switch (dossierFilter.value) {
    case 'part1':
      return all.filter(it => it.part === 1 && it.id !== 'quiz' && it.category !== 'quiz')
    case 'part2':
      return all.filter(it => it.part === 2)
    case 'quiz':
      return all.filter(it => it.id === 'quiz' || it.category === 'quiz')
    case 'submitted_only':
      return all.filter(it => it.completed || (it.quizAttempts && it.quizAttempts.length > 0))
    case 'all':
    default:
      return all
  }
})

function nextStudent() {
  const list = users.value
  if (!list.length) return
  const currentClean = (selectedEmail.value || '').toLowerCase()
  const idx = list.findIndex(u => (u.email || '').toLowerCase() === currentClean)
  if (idx >= 0 && idx < list.length - 1) {
    selectedEmail.value = list[idx + 1].email
  } else {
    selectedEmail.value = list[0].email
  }
}

function prevStudent() {
  const list = users.value
  if (!list.length) return
  const currentClean = (selectedEmail.value || '').toLowerCase()
  const idx = list.findIndex(u => (u.email || '').toLowerCase() === currentClean)
  if (idx > 0) {
    selectedEmail.value = list[idx - 1].email
  } else {
    selectedEmail.value = list[list.length - 1].email
  }
}

function toggleTextExpand(id) {
  expandedTexts.value[id] = !expandedTexts.value[id]
}

function toggleQuizExpand(id) {
  expandedQuizAnswers.value[id] = !expandedQuizAnswers.value[id]
}

function closeDocPreview() {
  if (activeDocPreview.value?.blobUrl && activeDocPreview.value.blobUrl.startsWith('blob:')) {
    try { URL.revokeObjectURL(activeDocPreview.value.blobUrl) } catch (e) {}
  }
  activeDocPreview.value = null
}

function getDocumentPublicUrl(file) {
  if (!file) return ''
  let path = file.fileUrl || ''
  if (!path) {
    const fileName = file.formattedFileName || file.originalFileName || ''
    if (fileName) {
      path = `/travaux-etudiants/${fileName}`
    }
  }
  if (!path) return ''
  if (path.startsWith('http') || path.startsWith('blob:') || path.startsWith('data:')) return path
  const segs = path.split('/').map(seg => seg ? encodeURIComponent(decodeURIComponent(seg)) : '')
  const encodedPath = segs.join('/')
  return withBase(encodedPath.startsWith('/') ? encodedPath : '/' + encodedPath)
}

function getDriveEmbedUrl(driveUrl) {
  if (!driveUrl || typeof driveUrl !== 'string') return ''
  const m = driveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/)
  if (!m) return ''
  const id = m[1]
  if (driveUrl.includes('docs.google.com/document')) {
    return `https://docs.google.com/document/d/${id}/preview`
  }
  return `https://drive.google.com/file/d/${id}/preview`
}

// Aperçu direct Word (Mammoth) ou PDF (Iframe directe / Blob URL / Google Drive / Texte Brut)
async function toggleDocumentPreview(file) {
  if (!file) return
  if (activeDocPreview.value && activeDocPreview.value.fileId === file.id) {
    closeDocPreview()
    return
  }
  closeDocPreview()

  // Chercher les données si manquantes en mémoire locale
  let fileDataUrl = file.dataUrl || ''
  let fileExtractedText = file.extractedText || ''
  let fileUrl = getDocumentPublicUrl(file)
  let driveUrl = file.driveUrl || ''

  const realMatch = INITIAL_REAL_FILES.find((rf) => 
    rf.id === file.id || 
    ((rf.userEmail || '').toLowerCase().trim() === (file.userEmail || '').toLowerCase().trim() && rf.exerciseId === file.exerciseId) ||
    (rf.formattedFileName && file.formattedFileName && rf.formattedFileName === file.formattedFileName)
  )
  if (realMatch) {
    if ((!fileDataUrl || fileDataUrl.length < 50) && realMatch.dataUrl) fileDataUrl = realMatch.dataUrl
    if (!fileExtractedText && realMatch.extractedText) fileExtractedText = realMatch.extractedText
    if (realMatch.fileUrl) fileUrl = getDocumentPublicUrl(realMatch)
    if (!driveUrl && realMatch.driveUrl) driveUrl = realMatch.driveUrl
    if (fileDataUrl) file.dataUrl = fileDataUrl
    if (!file.fileSize && realMatch.fileSize) file.fileSize = realMatch.fileSize
  }

  // Tenter de récupérer depuis IndexedDB si manquant
  if (!fileDataUrl || fileDataUrl.length < 50) {
    try {
      const fromDb = await userStore.getFileFromIndexedDb(file.id)
      if (fromDb && fromDb.dataUrl) {
        fileDataUrl = fromDb.dataUrl
        file.dataUrl = fileDataUrl
        if (!fileExtractedText && fromDb.extractedText) fileExtractedText = fromDb.extractedText
      }
    } catch (e) {}
  }

  // Si pas de texte extrait brut, construire une fiche lisible complète à partir de l'évaluation IA
  if (!fileExtractedText && file.aiCorrection) {
    fileExtractedText = `FICHE DE DÉPÔT ET RAPPORT D'ANALYSE DIDACTIQUE FMTTN\n=======================================================\n\n` +
      `Atelier : ${file.exerciseTitle} (${file.exerciseId})\n` +
      `Fichier déposé : ${file.formattedFileName || file.originalFileName}\n` +
      `Date de remise : ${file.submittedAt}\n` +
      `Diagnostic IA : ${file.aiCorrection.suggestedScore} / 10 pts\n\n` +
      `SYNTHÈSE DU TRAVAIL :\n${file.aiCorrection.summary}\n\n` +
      (file.aiCorrection.detailedFeedback ? `FEEDBACK DÉTAILLÉ :\n${file.aiCorrection.detailedFeedback}\n\n` : '') +
      (file.aiCorrection.criteriaTable ? `GRILLE DES 4 CRITÈRES INSTITUTIONNELS :\n` +
        file.aiCorrection.criteriaTable.map(c => `• ${c.name} : ${c.score}/${c.maxScore}\n  Justification : ${c.justification}`).join('\n') : '')
  }

  const fileName = file.formattedFileName || file.originalFileName || 'Document'
  const ext = fileName.split('.').pop().toLowerCase()
  const isPdf = ext === 'pdf' || (file.fileType && file.fileType.includes('pdf'))
  const isDocx = ext === 'docx' || ext === 'doc' || (file.fileType && file.fileType.includes('word'))

  let blobUrl = ''
  if (isPdf && fileDataUrl) {
    try {
      const base64Data = fileDataUrl.includes(',') ? fileDataUrl.split(',')[1] : fileDataUrl
      const binaryStr = atob(base64Data)
      const len = binaryStr.length
      const bytes = new Uint8Array(len)
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryStr.charCodeAt(i)
      }
      const blob = new Blob([bytes], { type: 'application/pdf' })
      blobUrl = URL.createObjectURL(blob)
    } catch (e) {
      console.warn('Erreur Blob PDF:', e)
    }
  }

  // Vérifier que le fichier statique existe réellement sur le serveur (évite toute page 404 dans l'iframe)
  if (fileUrl && !fileUrl.startsWith('http') && !fileUrl.startsWith('blob:') && !fileUrl.startsWith('data:')) {
    try {
      const headResp = await fetch(fileUrl, { method: 'HEAD' })
      if (!headResp.ok) {
        fileUrl = ''
      }
    } catch (e) {
      fileUrl = ''
    }
  }

  const driveEmbedUrl = getDriveEmbedUrl(driveUrl)
  const hasPdfSource = !!(fileUrl || blobUrl || fileDataUrl || driveEmbedUrl)

  activeDocPreview.value = {
    fileId: file.id,
    fileName,
    type: isPdf ? 'pdf' : (isDocx ? 'docx' : 'other'),
    fileUrl,
    driveUrl,
    driveEmbedUrl,
    dataUrl: fileDataUrl,
    blobUrl,
    extractedText: fileExtractedText,
    viewMode: (isPdf && hasPdfSource) ? 'pdf' : ((isDocx && (fileDataUrl || fileUrl || driveEmbedUrl)) ? 'docx' : 'text'),
    htmlContent: '',
    loading: isDocx && (!!fileDataUrl || !!fileUrl),
    error: (isPdf && !hasPdfSource && !fileExtractedText) ? "Document PDF non disponible en ligne (fichier non archivé sur le serveur ou Google Drive)." : ''
  }

  if (isDocx) {
    try {
      let arrayBuffer = null
      if (fileUrl) {
        try {
          const resp = await fetch(fileUrl)
          if (resp.ok) {
            arrayBuffer = await resp.arrayBuffer()
          }
        } catch (fetchErr) {
          console.warn('Fetch Word direct échoué, essai fallback:', fetchErr)
        }
      }

      if (!arrayBuffer && fileDataUrl) {
        const base64Data = fileDataUrl.includes(',') ? fileDataUrl.split(',')[1] : fileDataUrl
        const binaryStr = atob(base64Data)
        const len = binaryStr.length
        const bytes = new Uint8Array(len)
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryStr.charCodeAt(i)
        }
        arrayBuffer = bytes.buffer
      }

      if (arrayBuffer) {
        const mammothModule = await import('mammoth/mammoth.browser.js')
        const mammoth = mammothModule.default || mammothModule
        const res = await mammoth.convertToHtml({ arrayBuffer })
        activeDocPreview.value.htmlContent = userStore.sanitizeDocxHtml(res.value || '')
        activeDocPreview.value.loading = false
      } else if (driveEmbedUrl) {
        activeDocPreview.value.viewMode = 'drive'
        activeDocPreview.value.loading = false
      } else {
        if (fileExtractedText) {
          activeDocPreview.value.viewMode = 'text'
          activeDocPreview.value.loading = false
        } else {
          activeDocPreview.value.error = "Document Word accessible au téléchargement direct."
          activeDocPreview.value.loading = false
        }
      }
    } catch (e) {
      console.warn('Erreur conversion Word:', e)
      if (driveEmbedUrl) {
        activeDocPreview.value.viewMode = 'drive'
      } else if (fileExtractedText) {
        activeDocPreview.value.viewMode = 'text'
      } else {
        activeDocPreview.value.error = "Impossible de convertir ce document Word en aperçu web. Veuillez le télécharger pour le lire dans Microsoft Word."
      }
      activeDocPreview.value.loading = false
    }
  }
}

function downloadFile(file) {
  if (!file) return
  const url = getDocumentPublicUrl(file)
  const fileName = file.formattedFileName || file.originalFileName || 'document'
  if (url) {
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    return
  }
  userStore.downloadSubmittedFile(file)
}

// Réanalyse IA à la demande
async function runAiAnalysis(fileId) {
  isAnalyzingFile.value[fileId] = true
  try {
    await userStore.analyzeFileWithAi(fileId)
  } finally {
    isAnalyzingFile.value[fileId] = false
  }
}

// Copier l'évaluation IA dans les champs de notation enseignant
function getDuplicatesForFile(file) {
  if (!file || !userStore.getDuplicateFilesFor) return []
  return userStore.getDuplicateFilesFor(file)
}

function duplicateReasonLabel(reason) {
  if (reason === 'both') return 'Fichier et texte identiques'
  if (reason === 'exact-size') return 'Fichier identique (même taille exacte)'
  return 'Contenu textuel identique'
}

function copyDuplicateGrade(item, dup) {
  if (dup.teacherScore !== undefined && dup.teacherScore !== null) {
    item.teacherScore = dup.teacherScore
  }
  if (dup.feedback) {
    item.feedback = dup.feedback
  }
  saveGrade(item)
}

function adoptAiFeedback(item) {
  if (item.aiScore !== null && item.aiScore !== undefined) {
    item.teacherScore = item.aiScore
  }
  if (item.file?.aiCorrection?.summary) {
    item.feedback = item.file.aiCorrection.summary
  } else if (item.aiSummary) {
    item.feedback = item.aiSummary
  }
}

// Enregistrement de la note et du commentaire enseignant
function saveGrade(item) {
  if (!selectedEmail.value || !item) return
  const res = userStore.saveExerciseFeedback(
    selectedEmail.value,
    item.id,
    item.feedback || '',
    Number(item.teacherScore || 0),
    item.title
  )
  const dupMsg = res?.propagatedCount > 0 ? ` (+ synchronisé avec ${res.propagatedNames.join(', ')})` : ''
  gradeSaveFeedbacks.value[item.id] = `✓ Note enregistrée et moyenne recalculée${dupMsg} !`
  setTimeout(() => {
    delete gradeSaveFeedbacks.value[item.id]
  }, 3500)
}

function formatSize(bytes) {
  if (!bytes) return '0 Ko'
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' Ko'
  return (bytes / (1024 * 1024)).toFixed(1) + ' Mo'
}
</script>

<template>
  <div :class="['sdv-container', { 'split-expanded': !!activeDocPreview }]">
    <!-- ÉCRAN DE DÉVERROUILLAGE ADMIN SI NON CONNECTÉ -->
    <div v-if="!isAuthenticated" class="sdv-auth-card">
      <div class="sdv-auth-icon">🔒</div>
      <h2>Accès au Dossier Étudiant</h2>
      <p>Veuillez saisir votre mot de passe enseignant pour accéder aux dossiers et évaluations.</p>

      <div class="sdv-pin-group">
        <input 
          v-model="enteredPin" 
          :type="showPin ? 'text' : 'password'" 
          placeholder="Mot de passe enseignant" 
          @keyup.enter="checkPin"
        />
        <button type="button" @click="showPin = !showPin" class="btn-toggle-eye">
          {{ showPin ? '👁️' : '🙈' }}
        </button>
      </div>

      <button @click="checkPin" class="btn-unlock-dossier">
        Déverrouiller le Dossier →
      </button>

      <div v-if="loginError" class="sdv-error-msg">
        {{ loginError }}
      </div>
    </div>

    <!-- DOSSIER COMPLET ÉTUDIANT (AFFICHAGE PLEINE PAGE) -->
    <div v-else class="sdv-main-content">
      <!-- BARRE DE NAVIGATION SUPÉRIEURE -->
      <div class="sdv-top-bar">
        <div class="stb-left">
          <a :href="withBase('/admin')" class="btn-back-admin" title="Retourner au tableau de bord complet">
            ← Tableau de Bord Admin
          </a>
          <span class="stb-sep">|</span>
          <span class="stb-current-label">Dossier individuel de travaux</span>
        </div>

        <div class="stb-nav-controls">
          <button @click="prevStudent" class="btn-stb-nav" title="Étudiant précédent">
            ◀ Précédent
          </button>
          <select v-model="selectedEmail" class="stb-student-select">
            <option v-for="u in users" :key="u.email" :value="u.email">
              {{ u.lastName }} {{ u.firstName }} ({{ u.email }})
            </option>
          </select>
          <button @click="nextStudent" class="btn-stb-nav" title="Étudiant suivant">
            Suivant ▶
          </button>
        </div>
      </div>

      <div v-if="currentDossier" class="sdv-dossier-card">
        <!-- HEADER DE L'ÉTUDIANT -->
        <div class="sdv-header-banner">
          <div class="shb-profile">
            <span class="shb-avatar">🎓</span>
            <div class="shb-titles">
              <h2>{{ currentDossier.user ? `${currentDossier.user.firstName} ${currentDossier.user.lastName}` : currentDossier.email }}</h2>
              <div class="shb-sub">
                <span>✉️ {{ currentDossier.email }}</span>
                <span>•</span>
                <span>📅 Inscription : {{ currentDossier.user?.registeredAt || 'En ligne' }}</span>
                <span>•</span>
                <span>📈 Progression : <strong>{{ userStore.calculateUserProgressPercent(currentDossier.email) }}%</strong></span>
              </div>
            </div>
          </div>

          <div class="shb-score-box">
            <div class="shb-score-denom">NOTE TOTALE ACADÉMIQUE</div>
            <div class="shb-score-val">
              {{ currentDossier.evaluation.totalOutOf20 }} <span class="denom">/ 20</span>
            </div>
            <div class="shb-score-pts">
              {{ currentDossier.evaluation.totalScore }} / 200 points
            </div>
          </div>
        </div>

        <!-- BANDEAU KPI & INDICATEURS -->
        <div class="sdv-kpi-bar">
          <div class="skpi-item">
            <span class="skpi-lbl">STATUT ACADÉMIQUE</span>
            <div :class="['skpi-badge', currentDossier.evaluation?.isPassing ? 'pass' : 'ongoing']">
              {{ currentDossier.evaluation?.isPassing ? '✓ Admis' : '⏳ En cours de validation' }}
            </div>
          </div>
          <div class="skpi-item">
            <span class="skpi-lbl">PARTIE 1 : PLATEFORME</span>
            <div class="skpi-val">
              <strong>{{ currentDossier.evaluation?.pillar1?.total || 0 }}</strong> / 100 pts
              <small>({{ currentDossier.evaluation?.pillar1?.quizPoints || 0 }} pts Quiz + {{ currentDossier.evaluation?.pillar1?.exercisesTotal || 0 }} pts Ateliers)</small>
            </div>
          </div>
          <div class="skpi-item">
            <span class="skpi-lbl">PARTIE 2 : PROJET JEU</span>
            <div class="skpi-val">
              <strong>{{ currentDossier.evaluation?.pillar2?.total || 0 }}</strong> / 100 pts
            </div>
          </div>
          <div class="skpi-item">
            <span class="skpi-lbl">TRAVAUX DÉPOSÉS</span>
            <div class="skpi-val">
              <strong>{{ currentDossier.items.filter(i => i.completed).length }}</strong> / {{ currentDossier.items.length }}
            </div>
          </div>
        </div>

        <!-- BARRE DE FILTRES -->
        <div class="sdv-filter-bar">
          <button 
            v-for="f in [
              { id: 'all', label: `Tous les travaux (${currentDossier.items.length})` },
              { id: 'part1', label: 'Partie 1 : Ateliers (8)' },
              { id: 'part2', label: 'Partie 2 : Projet Jeu (100 pts)' },
              { id: 'quiz', label: 'Quiz en ligne (7)' },
              { id: 'submitted_only', label: 'Remis uniquement' }
            ]" 
            :key="f.id"
            :class="['btn-filter-dossier', { active: dossierFilter === f.id }]"
            @click="dossierFilter = f.id"
          >
            {{ f.label }}
          </button>
        </div>

        <!-- LISTE DÉROULANTE DES ÉLÉMENTS DU DOSSIER -->
        <div class="sdv-items-list">
          <div 
            v-for="item in filteredItems" 
            :key="item.id"
            class="sdv-item-card"
            :class="{ 'item-done': item.completed, 'item-pending': !item.completed }"
          >
            <!-- ENTÊTE DE L'ITEM -->
            <div class="sic-header">
              <div class="sic-title-block">
                <div class="sic-badges">
                  <span :class="['badge-category', item.category]">
                    {{ item.category === 'quiz' ? 'Quiz Diagnostic' : (item.part === 2 ? 'Partie 2 • Projet Jeu' : 'Partie 1 • Atelier') }}
                  </span>
                  <span :class="['badge-status', item.completed ? 'ok' : 'pending']">
                    {{ item.completed ? '✓ Rendu' : '⏳ Non rendu' }}
                  </span>
                </div>
                <h4 class="sic-title">{{ item.title }}</h4>
              </div>

              <div class="sic-score-block">
                <div class="sic-cur-score">
                  Note actuelle : <strong>{{ item.score }}</strong> / {{ item.maxPoints }} pts
                </div>
                <div v-if="item.teacherFeedback" class="sic-graded-tag">
                  👨‍🏫 Évalué par l'enseignant
                </div>
              </div>
            </div>

            <!-- CONTENU SPÉCIFIQUE QUIZ -->
            <div v-if="item.id === 'quiz' || item.category === 'quiz'" class="sic-quiz-content">
              <div v-if="(!item.quizAttempts || item.quizAttempts.length === 0) && (!currentDossier?.quizzes || currentDossier.quizzes.length === 0)" class="sic-empty-quiz">
                Aucune tentative réalisée par l'étudiant pour ce quiz.
              </div>
              <div v-else class="sic-quiz-attempts">
                <div 
                  v-for="(att, aIdx) in ((item.quizAttempts && item.quizAttempts.length > 0) ? item.quizAttempts : currentDossier.quizzes)" 
                  :key="att?.id || aIdx" 
                  class="quiz-att-card"
                >
                  <div class="quiz-att-row">
                    <div class="qar-meta">
                      <span class="quiz-mod-tag">{{ att.moduleId }}</span>
                      <strong>{{ att.moduleTitle || ('Module ' + att.moduleId) }}</strong>
                      <span class="qar-date">Passé le {{ att.submittedAt || 'En ligne' }}</span>
                    </div>
                    <div class="qar-score">
                      <strong>{{ att.score }}</strong> / {{ att.totalPoints }} pts ({{ att.percentage }}%)
                    </div>
                  </div>

                  <!-- Détail des réponses si disponibles -->
                  <div v-if="att.answers && att.answers.length > 0" class="qar-answers-container">
                    <button @click="toggleQuizExpand(att.id || aIdx)" class="btn-toggle-quiz-details">
                      {{ expandedQuizAnswers[att.id || aIdx] ? '▲ Masquer les réponses détaillées' : '▼ Voir les ' + att.answers.length + ' réponses de l\'étudiant' }}
                    </button>
                    <div v-if="expandedQuizAnswers[att.id || aIdx]" class="qar-answers-list">
                      <div v-for="(ans, qIdx) in att.answers" :key="ans?.questionId || qIdx" class="qar-ans-item">
                        <div class="qar-q-title"><strong>Q{{ qIdx + 1 }}.</strong> {{ ans.questionText }}</div>
                        <div class="qar-user-reply">
                          <span>Réponse : <em>{{ ans.userAnswer }}</em></span>
                          <span :class="['qar-ans-badge', ans.isCorrect ? 'correct' : 'partial']">
                            {{ ans.points ?? 0 }} / {{ ans.maxPoints ?? 1 }} pt(s)
                          </span>
                        </div>
                        <div v-if="ans.explanation || ans.openFeedback" class="qar-ans-fb">
                          💡 {{ ans.explanation || ans.openFeedback }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- CONTENU EXERCICE / ATELIER / PROJET -->
            <div v-else :class="['sic-work-content', { 'split-screen-active': !!(activeDocPreview?.fileId && activeDocPreview.fileId === item.file?.id) }]">
              <!-- 1. TRAVAIL DÉPOSÉ (TEXTE OU FICHIER) -->
              <div class="sic-student-work">
                <div class="ssw-header">
                  <strong>📝 Travail remis par l'étudiant :</strong>
                  <span v-if="item.file" class="ssw-date">Déposé le {{ item.file.submittedAt }}</span>
                </div>

                <!-- Réponse textuelle éventuelle -->
                <div v-if="item.submission && (item.submission.answer || item.submission.content)" class="ssw-text-block">
                  <div class="stb-header">
                    <span>💬 Réponse rédigée en ligne :</span>
                    <button @click="toggleTextExpand(item.id)" class="btn-text-expand">
                      {{ expandedTexts[item.id] ? 'Réduire ▲' : 'Agrandir ▼' }}
                    </button>
                  </div>
                  <div :class="['stb-content', expandedTexts[item.id] ? 'expanded' : 'collapsed']">
                    {{ item.submission.answer || item.submission.content }}
                  </div>
                </div>

                <!-- Fichier Word ou PDF déposé -->
                <div v-if="item.file" class="ssw-file-box">
                  <div class="sfb-left">
                    <span class="sfb-icon">
                      {{ (item.file.fileType && item.file.fileType.includes('pdf')) || (item.file.formattedFileName || '').endsWith('.pdf') ? '📕' : '📘' }}
                    </span>
                    <div class="sfb-info">
                      <div class="sfb-name"><strong>{{ item.file.formattedFileName || item.file.originalFileName }}</strong></div>
                      <div class="sfb-meta">{{ formatSize(item.file.fileSize) }} • Reçu le {{ item.file.submittedAt }}</div>
                    </div>
                  </div>

                  <div class="sfb-actions">
                    <button 
                      @click="toggleDocumentPreview(item.file)" 
                      :class="['btn-preview-doc', activeDocPreview?.fileId === item.file.id ? 'active' : '']"
                      title="Afficher le document directement dans la page pour lecture"
                    >
                      {{ activeDocPreview?.fileId === item.file.id ? '✕ Fermer la lecture' : '📖 Lire le document (Word / PDF)' }}
                    </button>
                    <button 
                      @click="downloadFile(item.file)" 
                      class="btn-dl-file" 
                      title="Télécharger le fichier original"
                    >
                      📥 Télécharger
                    </button>
                  </div>
                </div>

                <!-- ALERTE DOUBLON / BINÔME DÉTECTÉ -->
                <div v-if="item.file && getDuplicatesForFile(item.file).length > 0" class="duplicate-alert-banner">
                  <div class="dab-header">
                    <strong>👥 Doublon / Travail de groupe détecté ({{ getDuplicatesForFile(item.file).length }} autre(s) étudiant(s))</strong>
                  </div>
                  <div class="dab-list">
                    <div v-for="dup in getDuplicatesForFile(item.file)" :key="dup.fileId" class="dab-row">
                      <div class="dab-info">
                        <strong>{{ dup.userName }}</strong>
                        <span class="dab-email">({{ dup.userEmail }})</span>
                        <span class="dab-meta">• {{ duplicateReasonLabel(dup.reason) }} • Déposé le {{ dup.submittedAt }}</span>
                        <span v-if="dup.hasTeacherGrade && dup.teacherScore !== undefined" class="dab-grade-badge">
                          ✅ Noté : {{ dup.teacherScore }} / {{ dup.maxScore }}
                        </span>
                        <span v-else class="dab-grade-badge ungraded">⏳ Pas encore noté</span>
                      </div>
                      <div class="dab-actions">
                        <button
                          v-if="dup.hasTeacherGrade"
                          type="button"
                          class="dab-btn copy"
                          @click="copyDuplicateGrade(item, dup)"
                          title="Copier et enregistrer la même note et le même commentaire pour cet étudiant"
                        >
                          📋 Copier sa note
                        </button>
                        <a
                          :href="withBase('/dossier-etudiant?email=' + encodeURIComponent(dup.userEmail))"
                          class="dab-btn open"
                          style="text-decoration: none;"
                          title="Ouvrir le dossier de cet étudiant"
                        >
                          ↗ Voir dossier
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- VISUALISEUR INTÉGRÉ WORD / PDF DIRECT -->
                <div v-if="activeDocPreview?.fileId === item.file?.id" class="sdv-viewer-container">
                  <div class="svc-header">
                    <div class="svc-header-left">
                      <span>Aperçu direct : <strong>{{ activeDocPreview.fileName }}</strong></span>
                      <span class="svc-tag">{{ activeDocPreview.type.toUpperCase() }}</span>
                    </div>

                    <div class="svc-header-actions">
                      <button 
                        v-if="activeDocPreview.extractedText" 
                        class="svc-mode-btn"
                        :class="{ active: activeDocPreview.viewMode === 'text' }"
                        @click="activeDocPreview.viewMode = activeDocPreview.viewMode === 'text' ? (activeDocPreview.type === 'pdf' ? 'pdf' : 'docx') : 'text'"
                        :title="activeDocPreview.viewMode === 'text' ? 'Afficher la mise en page originale' : 'Afficher le texte brut intégral'"
                      >
                        {{ activeDocPreview.viewMode === 'text' ? '📄 Page Originale' : '📝 Texte Intégral' }}
                      </button>
                      <a 
                        v-if="activeDocPreview.fileUrl || activeDocPreview.driveUrl" 
                        :href="activeDocPreview.fileUrl || activeDocPreview.driveUrl" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        class="svc-mode-btn"
                        title="Ouvrir dans un nouvel onglet"
                      >
                        ↗️ Plein écran
                      </a>
                      <button @click="downloadFile(item.file)" class="svc-btn-dl" title="Télécharger le fichier original">
                        📥 Télécharger
                      </button>
                      <button @click="closeDocPreview()" class="svc-close" title="Fermer">✕</button>
                    </div>
                  </div>

                  <!-- MODE TEXTE INTÉGRAL (GARANTIE 100% VISIBILITÉ SANS BUG IFRAME) -->
                  <div v-if="activeDocPreview.viewMode === 'text' && activeDocPreview.extractedText" class="svc-docx-sheet extracted-text-view">
                    <div class="extracted-text-header">
                      <h5>📄 Transcription intégrale du document</h5>
                      <span class="extracted-hint">Texte complet extrait du fichier remis par l'étudiant.</span>
                    </div>
                    <pre class="extracted-raw-text">{{ activeDocPreview.extractedText }}</pre>
                  </div>

                  <!-- GOOGLE DRIVE PREVIEW FALLBACK -->
                  <div v-else-if="activeDocPreview.viewMode === 'drive' && activeDocPreview.driveEmbedUrl" class="svc-pdf-wrapper">
                    <iframe 
                      :src="activeDocPreview.driveEmbedUrl" 
                      class="svc-pdf-frame"
                      title="Lecteur Google Drive intégré"
                    ></iframe>
                  </div>

                  <!-- PDF via iframe avec fileUrl, Blob URL ou Google Drive Embed -->
                  <div v-else-if="activeDocPreview.type === 'pdf' && (activeDocPreview.fileUrl || activeDocPreview.blobUrl || activeDocPreview.dataUrl || activeDocPreview.driveEmbedUrl)" class="svc-pdf-wrapper">
                    <iframe 
                      :src="activeDocPreview.fileUrl || activeDocPreview.blobUrl || activeDocPreview.dataUrl || activeDocPreview.driveEmbedUrl" 
                      class="svc-pdf-frame"
                      title="Lecteur PDF intégré"
                    ></iframe>
                  </div>

                  <!-- Word via Mammoth HTML -->
                  <div v-else-if="activeDocPreview.type === 'docx'" class="svc-docx-wrapper">
                    <div v-if="activeDocPreview.loading" class="svc-loading">
                      ⏳ Conversion du document Word en cours...
                    </div>
                    <div v-else-if="activeDocPreview.error && !activeDocPreview.extractedText" class="svc-error">
                      ⚠️ {{ activeDocPreview.error }}
                    </div>
                    <div v-else-if="activeDocPreview.htmlContent" class="svc-docx-sheet" v-html="activeDocPreview.htmlContent"></div>
                    <div v-else-if="activeDocPreview.extractedText" class="svc-docx-sheet extracted-text-view">
                      <pre class="extracted-raw-text">{{ activeDocPreview.extractedText }}</pre>
                    </div>
                  </div>

                  <div v-else class="svc-fallback">
                    <div v-if="activeDocPreview.extractedText" class="svc-docx-sheet extracted-text-view">
                      <pre class="extracted-raw-text">{{ activeDocPreview.extractedText }}</pre>
                    </div>
                    <div v-else>
                      Format non supporté pour l'aperçu direct. Veuillez télécharger le fichier.
                    </div>
                  </div>
                </div>

                <div v-if="!item.file && (!item.submission || (!item.submission.answer && !item.submission.content))" class="ssw-empty">
                  ℹ️ Aucun document déposé ni texte rédigé par l'étudiant pour cet atelier.
                </div>
              </div>

              <!-- COLONNE DROITE (STICKY EN MODE SPLIT-SCREEN) : IA + ÉVALUATION ENSEIGNANT -->
              <div class="sic-grading-column">
              <!-- 2. BOÎTE DE FEEDBACK IA -->
              <div class="sic-ai-feedback-box">
                <div class="saf-header">
                  <div class="saf-left">
                    <span class="saf-icon">🤖</span>
                    <span class="saf-title">Diagnostic & Feedback IA</span>
                    <span class="saf-model">{{ item.file?.aiCorrection?.modelUsed || 'Assistant Pédagogique FMTTN' }}</span>
                  </div>
                  <div class="saf-right">
                    <div class="saf-score-tag">
                      Note suggérée : <strong>{{ item.completed ? (item.file?.aiCorrection?.suggestedScore ?? item.aiScore ?? 0) : 0 }} / 10 pts</strong>
                    </div>
                    <button 
                      v-if="item.file"
                      @click="runAiAnalysis(item.file.id)"
                      :disabled="isAnalyzingFile[item.file.id]"
                      class="btn-reanalyze-ai"
                      title="Relancer l'évaluation didactique IA pour ce document"
                    >
                      <span v-if="isAnalyzingFile[item.file.id]">⏳ Analyse...</span>
                      <span v-else>🔄 Réévaluer avec l'IA</span>
                    </button>
                    <button 
                      v-if="item.file?.aiCorrection"
                      @click="adoptAiFeedback(item)"
                      class="btn-adopt-ai"
                      title="Copier la note et l'analyse de l'IA dans l'évaluation enseignant ci-dessous"
                    >
                      ✨ Adopter l'évaluation IA
                    </button>
                  </div>
                </div>

                <!-- Synthèse générale -->
                <div class="saf-summary">
                  <strong>Synthèse didactique :</strong>
                  <p>« {{ item.completed ? (item.file?.aiCorrection?.summary || item.aiSummary || 'Travail conforme aux exigences du cours.') : 'Exercice non rendu : note automatique de 0/10.' }} »</p>
                </div>

                <!-- Grille critériée détaillée -->
                <details v-if="item.file?.aiCorrection?.criteriaTable?.length" class="saf-criteria-details">
                  <summary>📊 Grille critériée détaillée de l'IA ({{ item.file.aiCorrection.criteriaTable.length }} critères)</summary>
                  <table class="saf-criteria-table">
                    <thead>
                      <tr>
                        <th>Critère didactique</th>
                        <th style="width: 90px; text-align: center;">Note</th>
                        <th>Justification pédagogique</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="c in item.file.aiCorrection.criteriaTable" :key="c.name">
                        <td><strong>{{ c.name }}</strong></td>
                        <td style="text-align: center;"><strong>{{ c.score }}</strong> / {{ c.maxScore }}</td>
                        <td>{{ c.justification }}</td>
                      </tr>
                    </tbody>
                  </table>
                </details>

                <!-- Points forts & améliorations -->
                <div v-if="item.file?.aiCorrection" class="saf-points-grid">
                  <div v-if="item.file.aiCorrection.strengths?.length" class="saf-col strengths">
                    <h6>✅ Points forts identifiés :</h6>
                    <ul>
                      <li v-for="(str, sIdx) in item.file.aiCorrection.strengths" :key="'s-' + sIdx">{{ str }}</li>
                    </ul>
                  </div>
                  <div v-if="item.file.aiCorrection.improvements?.length" class="saf-col improvements">
                    <h6>💡 Pistes d'amélioration :</h6>
                    <ul>
                      <li v-for="(imp, iIdx) in item.file.aiCorrection.improvements" :key="'i-' + iIdx">{{ imp }}</li>
                    </ul>
                  </div>
                </div>
              </div>

              <!-- 3. ZONE DE NOTATION ET FEEDBACK ENSEIGNANT -->
              <div class="sic-teacher-grading-box">
                <div class="stg-header">
                  <strong>👨‍🏫 Évaluation Enseignant pour cette activité :</strong>
                </div>

                <div class="stg-body">
                  <div class="stg-score-row">
                    <label>Note officielle accordée :</label>
                    <input 
                      v-model.number="item.teacherScore" 
                      type="number" 
                      step="0.5" 
                      min="0" 
                      :max="item.maxPoints"
                      class="stg-score-input"
                    />
                    <span class="stg-denom">/ {{ item.maxPoints }} points</span>
                  </div>

                  <div class="stg-comment-row">
                    <label>Commentaire & observations pédagogiques :</label>
                    <textarea 
                      v-model="item.feedback" 
                      rows="2" 
                      placeholder="Saisissez un commentaire formatif pour l'étudiant..."
                      class="stg-textarea"
                    ></textarea>
                  </div>

                  <div class="stg-actions-row">
                    <button @click="saveGrade(item)" class="btn-save-grade">
                      💾 Enregistrer la note
                    </button>
                    <span v-if="gradeSaveFeedbacks[item.id]" class="stg-save-msg">
                      {{ gradeSaveFeedbacks[item.id] }}
                    </span>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.duplicate-alert-banner {
  margin: 0.65rem 0;
  background: #fffbeb;
  border: 1px solid #f59e0b;
  border-left: 4px solid #d97706;
  border-radius: 8px;
  padding: 0.7rem 0.9rem;
  font-size: 0.85rem;
  color: #78350f;
}
.dab-header {
  margin-bottom: 0.45rem;
  font-size: 0.88rem;
}
.dab-list {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.dab-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  background: #ffffff;
  border: 1px solid #fde68a;
  border-radius: 6px;
  padding: 0.45rem 0.65rem;
}
.dab-info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  color: #1e293b;
}
.dab-email {
  color: #64748b;
  font-size: 0.8rem;
}
.dab-meta {
  color: #92400e;
  font-size: 0.8rem;
}
.dab-grade-badge {
  background: #dcfce7;
  color: #166534;
  border-radius: 999px;
  padding: 0.1rem 0.5rem;
  font-size: 0.76rem;
  font-weight: 600;
}
.dab-grade-badge.ungraded {
  background: #fef3c7;
  color: #92400e;
}
.dab-actions {
  display: flex;
  gap: 0.4rem;
}
.dab-btn {
  border: none;
  border-radius: 6px;
  padding: 0.25rem 0.6rem;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}
.dab-btn.copy {
  background: #2563eb;
  color: #fff;
}
.dab-btn.open {
  background: #e2e8f0;
  color: #1e293b;
}

.sdv-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
  transition: max-width 0.2s ease;
}

.sdv-container.split-expanded {
  max-width: 96vw;
}

.sic-grading-column {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.sic-work-content.split-screen-active {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(360px, 1fr);
  gap: 1.25rem;
  align-items: start;
}

.sic-work-content.split-screen-active .sic-student-work {
  min-width: 0;
}

.sic-work-content.split-screen-active .sic-grading-column {
  position: sticky;
  top: 1rem;
  max-height: calc(100vh - 2rem);
  overflow-y: auto;
  padding-right: 0.2rem;
}

.sic-work-content.split-screen-active .svc-pdf-frame {
  height: 74vh;
  min-height: 580px;
}

.sic-work-content.split-screen-active .svc-docx-sheet {
  max-height: 74vh;
  overflow-y: auto;
}

@media (max-width: 1024px) {
  .sic-work-content.split-screen-active {
    grid-template-columns: 1fr;
  }
  .sic-work-content.split-screen-active .sic-grading-column {
    position: static;
    max-height: none;
    overflow-y: visible;
  }
}

/* CARTE DE DÉVERROUILLAGE */
.sdv-auth-card {
  max-width: 480px;
  margin: 3rem auto;
  padding: 2.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.sdv-auth-icon {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.sdv-auth-card h2 {
  margin-top: 0;
  color: var(--vp-c-brand-1);
}

.sdv-auth-card p {
  color: var(--vp-c-text-2);
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}

.sdv-pin-group {
  display: flex;
  gap: 8px;
  margin-bottom: 1rem;
}

.sdv-pin-group input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 1rem;
  background: var(--vp-c-bg);
  color: inherit;
}

.btn-toggle-eye {
  padding: 10px 14px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  cursor: pointer;
}

.btn-unlock-dossier {
  width: 100%;
  padding: 12px;
  background: var(--vp-c-brand-1);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-unlock-dossier:hover {
  opacity: 0.9;
}

.sdv-error-msg {
  color: #dc2626;
  margin-top: 1rem;
  font-weight: 600;
  font-size: 0.9rem;
}

/* TOP BAR */
.sdv-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 0.8rem 1.2rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  margin-bottom: 1.5rem;
}

.stb-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.btn-back-admin {
  color: var(--vp-c-brand-1) !important;
  font-weight: 700;
  text-decoration: none !important;
  font-size: 0.92rem;
}

.btn-back-admin:hover {
  text-decoration: underline !important;
}

.stb-sep {
  color: var(--vp-c-divider);
}

.stb-current-label {
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.stb-nav-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-stb-nav {
  padding: 6px 12px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}

.stb-student-select {
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: inherit;
  font-size: 0.9rem;
  font-weight: 600;
}

/* DOSSIER CARD */
.sdv-dossier-card {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  padding: 1.5rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
}

.sdv-header-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--vp-c-divider);
  margin-bottom: 1.25rem;
}

.shb-profile {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.shb-avatar {
  font-size: 2.2rem;
}

.shb-titles h2 {
  margin: 0 0 0.35rem 0;
  color: var(--vp-c-brand-1);
  font-size: 1.5rem;
}

.shb-sub {
  display: flex;
  gap: 0.6rem;
  color: var(--vp-c-text-2);
  font-size: 0.86rem;
  flex-wrap: wrap;
}

.shb-score-box {
  background: #f0fdf4;
  border: 1.5px solid #86efac;
  border-radius: 12px;
  padding: 0.9rem 1.4rem;
  text-align: right;
}

.shb-score-denom {
  font-size: 0.74rem;
  font-weight: 700;
  color: #166534;
  letter-spacing: 0.05em;
}

.shb-score-val {
  font-size: 1.7rem;
  font-weight: 800;
  color: #15803d;
  line-height: 1.2;
}

.shb-score-val .denom {
  font-size: 1.1rem;
  opacity: 0.75;
}

.shb-score-pts {
  font-size: 0.8rem;
  color: #166534;
}

/* KPI BAR */
.sdv-kpi-bar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  background: var(--vp-c-bg-soft);
  padding: 1rem 1.2rem;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  margin-bottom: 1.25rem;
}

.skpi-item {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.skpi-lbl {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  letter-spacing: 0.05em;
}

.skpi-badge {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 6px;
  width: fit-content;
}

.skpi-badge.pass {
  background: #dcfce7;
  color: #15803d;
}

.skpi-badge.ongoing {
  background: #fef3c7;
  color: #92400e;
}

.skpi-val {
  font-size: 0.95rem;
}

.skpi-val small {
  display: block;
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
}

/* FILTER BAR */
.sdv-filter-bar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.btn-filter-dossier {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-filter-dossier.active {
  background: var(--vp-c-brand-1);
  color: white;
  border-color: var(--vp-c-brand-1);
}

/* LIST OF ITEMS */
.sdv-items-list {
  display: grid;
  gap: 1.5rem;
}

.sdv-item-card {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1.25rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
}

.sdv-item-card.item-done {
  border-left: 4px solid #10b981;
}

.sdv-item-card.item-pending {
  border-left: 4px solid #e5e7eb;
}

.sic-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.sic-badges {
  display: flex;
  gap: 6px;
  margin-bottom: 0.35rem;
}

.badge-category {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 4px;
  background: #e0e7ff;
  color: #3730a3;
}

.badge-status {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 4px;
}

.badge-status.ok {
  background: #ecfdf5;
  color: #047857;
}

.badge-status.pending {
  background: #f3f4f6;
  color: #6b7280;
}

.sic-title {
  margin: 0;
  font-size: 1.1rem;
  color: var(--vp-c-text-1);
}

.sic-score-block {
  text-align: right;
}

.sic-cur-score {
  font-size: 1.05rem;
  color: var(--vp-c-text-1);
}

.sic-cur-score strong {
  color: var(--vp-c-brand-1);
  font-size: 1.2rem;
}

.sic-graded-tag {
  font-size: 0.76rem;
  color: #047857;
  font-weight: 600;
}

/* QUIZ CONTENT */
.sic-quiz-attempts {
  display: grid;
  gap: 6px;
}

.quiz-att-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  font-size: 0.88rem;
}

.qar-score {
  color: #10b981;
}

.sic-empty-quiz {
  font-style: italic;
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}

/* STUDENT WORK */
.sic-student-work {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.ssw-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
}

.ssw-date {
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
}

.ssw-text-block {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 0.8rem;
  margin-bottom: 0.8rem;
}

.stb-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  font-weight: 600;
  margin-bottom: 0.4rem;
}

.btn-text-expand {
  background: none;
  border: none;
  color: var(--vp-c-brand-1);
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: 600;
}

.stb-content {
  font-size: 0.88rem;
  white-space: pre-wrap;
  line-height: 1.45;
}

.stb-content.collapsed {
  max-height: 60px;
  overflow: hidden;
}

.ssw-file-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 0.8rem 1rem;
}

.sfb-left {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.sfb-icon {
  font-size: 1.4rem;
}

.sfb-name {
  font-size: 0.92rem;
  color: var(--vp-c-brand-1);
}

.sfb-meta {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}

.sfb-actions {
  display: flex;
  gap: 8px;
}

.btn-preview-doc {
  padding: 6px 12px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-preview-doc.active {
  background: #1e3a8a;
}

.btn-dl-file {
  padding: 6px 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.ssw-empty {
  color: var(--vp-c-text-2);
  font-style: italic;
  font-size: 0.88rem;
}

.quiz-att-card {
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  padding: 10px 14px;
  margin-bottom: 8px;
}

.qar-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.quiz-mod-tag {
  background: #3b82f6;
  color: white;
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
}

.qar-answers-container {
  margin-top: 8px;
  border-top: 1px dashed var(--vp-c-divider);
  padding-top: 8px;
}

.btn-toggle-quiz-details {
  background: none;
  border: 1px solid var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-toggle-quiz-details:hover {
  background: var(--vp-c-brand-1);
  color: white;
}

.qar-answers-list {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.qar-ans-item {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 0.84rem;
}

.qar-q-title {
  margin-bottom: 4px;
  color: var(--vp-c-text-1);
}

.qar-user-reply {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.qar-ans-badge {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
}

.qar-ans-badge.correct {
  background: #dcfce7;
  color: #166534;
}

.qar-ans-badge.partial {
  background: #fef3c7;
  color: #92400e;
}

.qar-ans-fb {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
  border-left: 2px solid #3b82f6;
  padding-left: 6px;
  margin-top: 4px;
}

/* VIEWER INTÉGRÉ */
.sdv-viewer-container {
  margin-top: 0.8rem;
  border: 2px solid #3b82f6;
  border-radius: 8px;
  background: var(--vp-c-bg);
  overflow: hidden;
}

.svc-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1e3a8a;
  color: white;
  padding: 6px 12px;
  font-size: 0.84rem;
  font-weight: 600;
}

.svc-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.svc-tag {
  background: rgba(255, 255, 255, 0.2);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 800;
}

.svc-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.svc-mode-btn {
  background: #2563eb;
  color: white;
  border: 1px solid rgba(255,255,255,0.4);
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
}

.svc-mode-btn.active {
  background: #ffffff;
  color: #1e3a8a;
}

.svc-btn-dl {
  background: rgba(255,255,255,0.2);
  border: none;
  color: white;
  padding: 3px 7px;
  border-radius: 4px;
  font-size: 0.85rem;
  cursor: pointer;
}

.svc-close {
  background: none;
  border: none;
  color: white;
  font-size: 1.1rem;
  cursor: pointer;
  font-weight: 700;
  margin-left: 4px;
}

.svc-pdf-frame {
  width: 100%;
  height: 70vh;
  min-height: 520px;
  border: none;
  display: block;
}

.svc-docx-sheet {
  max-height: 70vh;
  min-height: 500px;
  overflow-y: auto;
  padding: 2rem 2.5rem;
  background: white;
  color: #1e293b;
  line-height: 1.7;
}

.extracted-text-view {
  background: #ffffff;
}

.extracted-text-header {
  margin-bottom: 1rem;
  padding-bottom: 0.6rem;
  border-bottom: 1px solid #e2e8f0;
}

.extracted-text-header h5 {
  margin: 0;
  color: #1e293b;
  font-size: 1rem;
}

.extracted-hint {
  font-size: 0.75rem;
  color: #64748b;
}

.extracted-raw-text {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 0.92rem;
  line-height: 1.65;
  color: #334155;
  margin: 0;
}

.svc-loading, .svc-error, .svc-fallback {
  padding: 1.5rem;
  text-align: center;
}

/* AI FEEDBACK BOX */
.sic-ai-feedback-box {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.saf-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 0.6rem;
}

.saf-left {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.saf-icon {
  font-size: 1.2rem;
}

.saf-title {
  font-weight: 800;
  font-size: 0.92rem;
  color: #312e81;
}

.saf-model {
  font-size: 0.72rem;
  background: #e0e7ff;
  color: #4338ca;
  padding: 2px 7px;
  border-radius: 4px;
  font-weight: 600;
}

.saf-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.saf-score-tag {
  font-size: 0.85rem;
  color: #312e81;
}

.saf-score-tag strong {
  font-size: 1rem;
  color: #4338ca;
}

.btn-reanalyze-ai {
  padding: 4px 10px;
  background: white;
  border: 1px solid #c7d2fe;
  color: #4338ca;
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
}

.btn-adopt-ai {
  padding: 4px 10px;
  background: #0284c7;
  color: white;
  border: none;
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
}

.saf-summary {
  font-size: 0.9rem;
  background: white;
  padding: 0.7rem 0.9rem;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
  margin-bottom: 0.8rem;
  color: #1e293b;
}

.saf-criteria-details {
  margin-bottom: 0.8rem;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 0.5rem 0.8rem;
}

.saf-criteria-details summary {
  font-size: 0.84rem;
  font-weight: 700;
  color: #4338ca;
  cursor: pointer;
}

.saf-criteria-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 0.6rem;
  font-size: 0.82rem;
}

.saf-criteria-table th, .saf-criteria-table td {
  border: 1px solid #e2e8f0;
  padding: 6px 8px;
  text-align: left;
}

.saf-criteria-table th {
  background: #f8fafc;
}

.saf-points-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.8rem;
}

.saf-col {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 0.6rem 0.8rem;
}

.saf-col h6 {
  margin: 0 0 0.35rem 0;
  font-size: 0.82rem;
}

.saf-col ul {
  margin: 0;
  padding-left: 1.2rem;
  font-size: 0.8rem;
}

/* TEACHER GRADING BOX */
.sic-teacher-grading-box {
  background: #f0fdf4;
  border: 1px solid #86efac;
  border-radius: 8px;
  padding: 1rem;
}

.stg-header {
  font-size: 0.88rem;
  color: #166534;
  margin-bottom: 0.6rem;
}

.stg-score-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 0.6rem;
  font-size: 0.88rem;
}

.stg-score-input {
  width: 70px;
  padding: 4px 8px;
  border: 1px solid #86efac;
  border-radius: 6px;
  font-weight: 700;
  font-size: 1rem;
  text-align: center;
}

.stg-denom {
  font-size: 0.85rem;
  color: #166534;
}

.stg-comment-row label {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: #166534;
  margin-bottom: 4px;
}

.stg-textarea {
  width: 100%;
  padding: 6px 10px;
  border: 1px solid #86efac;
  border-radius: 6px;
  font-size: 0.86rem;
  font-family: inherit;
  box-sizing: border-box;
}

.stg-actions-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 0.6rem;
}

.btn-save-grade {
  padding: 6px 14px;
  background: #059669;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
}

.stg-save-msg {
  font-size: 0.82rem;
  color: #047857;
  font-weight: 600;
}
</style>
