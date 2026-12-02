import { reactive } from 'vue'

const STORAGE_KEY_CLOUD_URL = 'didactique_m1_cloud_url'
const STORAGE_KEY_LAST_SYNC = 'didactique_m1_last_sync'

// URL officielle de déploiement Google Apps Script (connectée au Google Drive & Sheet de Jérôme)
export const DEFAULT_CLOUD_URL = 'https://script.google.com/macros/s/AKfycbz0x5l3iQ5lyRiDd0Qx0oSU8hjhUB0w_DMqhkhCtHPt3tt5DRF2oTxfxW9oN4xS3IElaQ/exec'
const LEGACY_CLOUD_URL = 'https://script.google.com/macros/s/AKfycbyXrQliTRTuzUZHcP54tjGb9KMRlznKHODC08561nTw1_5h1wjHYa_GpBc30UfrcUFg9w/exec'

export interface CloudSyncState {
  url: string
  isSyncing: boolean
  lastSyncTime: number | null
  syncError: string | null
  isOnline: boolean
}

export const cloudSyncState = reactive<CloudSyncState>({
  url: typeof window !== 'undefined' ? (localStorage.getItem(STORAGE_KEY_CLOUD_URL) || DEFAULT_CLOUD_URL) : DEFAULT_CLOUD_URL,
  isSyncing: false,
  lastSyncTime: typeof window !== 'undefined' ? Number(localStorage.getItem(STORAGE_KEY_LAST_SYNC) || 0) : null,
  syncError: null,
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true
})

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => { cloudSyncState.isOnline = true })
  window.addEventListener('offline', () => { cloudSyncState.isOnline = false })
}

export class CloudSync {
  getUrl(): string {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY_CLOUD_URL)
      if (stored && stored.trim().length > 15 && stored.trim() !== LEGACY_CLOUD_URL) return stored.trim()
      if (stored && stored.trim() === LEGACY_CLOUD_URL) {
        localStorage.setItem(STORAGE_KEY_CLOUD_URL, DEFAULT_CLOUD_URL)
      }
      const webhook = localStorage.getItem('didactique_m1_webhook_url')
      if (webhook && webhook.trim().length > 15 && webhook.trim() !== LEGACY_CLOUD_URL) return webhook.trim()
      if (webhook && webhook.trim() === LEGACY_CLOUD_URL) {
        localStorage.setItem('didactique_m1_webhook_url', DEFAULT_CLOUD_URL)
      }
    }
    return DEFAULT_CLOUD_URL
  }

  setUrl(newUrl: string) {
    const clean = (newUrl || '').trim() || DEFAULT_CLOUD_URL
    cloudSyncState.url = clean
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_CLOUD_URL, clean)
      localStorage.setItem('didactique_m1_webhook_url', clean)
    }
  }

  hasConfiguredUrl(): boolean {
    return !!this.getUrl()
  }

  private async postJson(payload: any, timeoutMs = 45000): Promise<any> {
    const url = this.getUrl()
    if (!url) return null

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)

    try {
      // Utilisation de Content-Type: text/plain pour éviter les requêtes pré-vol OPTIONS avec Google Apps Script
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        signal: controller.signal
      })
      clearTimeout(timer)
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`)
      }
      const data = await res.json().catch(() => null)
      return data
    } catch (err: any) {
      clearTimeout(timer)
      console.warn('[CloudSync] Erreur postJson:', err.message)
      throw err
    }
  }

  private async getJson(params: Record<string, string>, timeoutMs = 45000): Promise<any> {
    const baseUrl = this.getUrl()
    if (!baseUrl) return null

    const url = new URL(baseUrl)
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)

    try {
      const res = await fetch(url.toString(), {
        method: 'GET',
        signal: controller.signal
      })
      clearTimeout(timer)
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`)
      }
      return await res.json().catch(() => null)
    } catch (err: any) {
      clearTimeout(timer)
      console.warn('[CloudSync] Erreur getJson:', err.message)
      throw err
    }
  }

  /**
   * Récupère la totalité des données distantes et les fusionne
   */
  async syncAll(localState: any): Promise<{ success: boolean; data?: any; message?: string }> {
    const url = this.getUrl()
    if (!url) {
      return { success: false, message: 'URL Cloud non configurée.' }
    }

    cloudSyncState.isSyncing = true
    cloudSyncState.syncError = null

    try {
      // Préparation de la liste allégée des fichiers locaux créés récemment (hors base statique)
      const lightweightFiles = (localState.submittedFiles || [])
        .filter((f: any) => f && f.id && !String(f.id).startsWith('file-real-'))
        .map((f: any) => ({
          id: f.id,
          userEmail: f.userEmail,
          userName: f.userName,
          exerciseId: f.exerciseId,
          exerciseTitle: f.exerciseTitle,
          originalFileName: f.originalFileName,
          formattedFileName: f.formattedFileName,
          driveUrl: f.driveUrl || '',
          submittedAt: f.submittedAt,
          driveSynced: f.driveSynced === true
        }))

      const newSubmissions = (localState.submissions || []).filter((s: any) => s && s.id && !String(s.id).startsWith('sub-real-'))
      const newQuizzes = (localState.quizAttempts || []).filter((q: any) => q && q.id && !String(q.id).startsWith('quiz-real-'))

      // On tente d'abord un POST avec uniquement les nouvelles entrées locales (évite de saturer Google Sheets)
      const response = await this.postJson({
        action: 'syncAll',
        state: {
          users: localState.users || [],
          submissions: newSubmissions,
          deadlines: localState.deadlines || {},
          quizAttempts: newQuizzes,
          evaluations: localState.evaluations || {},
          exerciseFeedbacks: localState.exerciseFeedbacks || {},
          submittedFiles: lightweightFiles
        }
      }, 25000)

      if (response && response.status === 'success') {
        const now = Date.now()
        cloudSyncState.lastSyncTime = now
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEY_LAST_SYNC, String(now))
        }
        cloudSyncState.isSyncing = false
        return { success: true, data: response.data }
      }

      // Fallback via GET si le POST a retourné une réponse inattendue
      const getData = await this.getJson({ action: 'syncAll' }, 25000)
      if (getData && getData.status === 'success') {
        const now = Date.now()
        cloudSyncState.lastSyncTime = now
        cloudSyncState.isSyncing = false
        return { success: true, data: getData.data }
      }

      throw new Error(response?.message || 'Réponse invalide du serveur Cloud.')
    } catch (err: any) {
      cloudSyncState.isSyncing = false
      cloudSyncState.syncError = err.message
      return { success: false, message: err.message }
    }
  }

  /**
   * Récupère uniquement les données d'un étudiant (route légère pour l'Espace Membre)
   */
  async fetchStudentData(email: string, aliases: string[] = []): Promise<{ success: boolean; data?: any; message?: string }> {
    const url = this.getUrl()
    if (!url || !email) {
      return { success: false, message: 'URL Cloud ou email manquant.' }
    }
    cloudSyncState.isSyncing = true
    cloudSyncState.syncError = null
    try {
      const cleanEmail = email.trim().toLowerCase()
      const aliasesCsv = (aliases || []).map(a => String(a || '').trim().toLowerCase()).filter(Boolean).join(',')
      const res = await this.getJson({ action: 'getStudentData', email: cleanEmail, aliases: aliasesCsv }, 12000)
      if (res && res.status === 'success' && res.data) {
        const now = Date.now()
        cloudSyncState.lastSyncTime = now
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEY_LAST_SYNC, String(now))
        }
        cloudSyncState.isSyncing = false
        return { success: true, data: res.data }
      }
      cloudSyncState.isSyncing = false
      return { success: false, message: res?.message || 'Données étudiant introuvables.' }
    } catch (err: any) {
      cloudSyncState.isSyncing = false
      cloudSyncState.syncError = err.message
      return { success: false, message: err.message }
    }
  }

  /**
   * Purge les doublons accumulés dans Google Sheets (batch rapide)
   */
  async cleanupDuplicates(): Promise<{ success: boolean; stats?: any; message?: string }> {
    if (!this.hasConfiguredUrl()) return { success: false, message: 'URL Cloud non configurée.' }
    try {
      const res = await this.getJson({ action: 'cleanupDuplicates' }, 30000)
      if (res && res.status === 'success') {
        return { success: true, stats: res.stats, message: res.message || 'Doublons purgés.' }
      }
      return { success: false, message: res?.message || 'Échec du nettoyage.' }
    } catch (err: any) {
      return { success: false, message: err.message }
    }
  }

  /**
   * Envoie une note / commentaire enseignant sur un exercice
   */
  async pushExerciseFeedback(feedbackRecord: any): Promise<boolean> {
    if (!this.hasConfiguredUrl() || !feedbackRecord) return false
    try {
      await this.postJson({ action: 'saveExerciseFeedback', feedbackRecord })
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Recherche un étudiant en ligne par son email (permet la connexion cross-device immédiate)
   */
  async fetchStudent(email: string): Promise<any | null> {
    const url = this.getUrl()
    if (!url) return null

    try {
      const cleanEmail = email.trim().toLowerCase()
      // Tenter d'abord par GET (timeout court de 5s pour ne jamais bloquer la connexion étudiante)
      const res = await this.getJson({ action: 'getStudent', email: cleanEmail }, 5000)
      if (res && res.status === 'success' && res.user) {
        return res.user
      }

      // Sinon tenter via POST (timeout court de 5s)
      const postRes = await this.postJson({ action: 'getStudent', email: cleanEmail }, 5000)
      if (postRes && postRes.status === 'success' && postRes.user) {
        return postRes.user
      }
    } catch (e) {
      console.warn('[CloudSync] fetchStudent failed:', e)
    }
    return null
  }

  /**
   * Envoie une nouvelle inscription étudiante
   */
  async pushStudent(user: any): Promise<boolean> {
    if (!this.hasConfiguredUrl()) return false
    try {
      await this.postJson({ action: 'registerStudent', user })
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Envoie une mise à jour d'étudiant (ex: mot de passe défini)
   */
  async pushUpdateStudent(user: any): Promise<boolean> {
    if (!this.hasConfiguredUrl()) return false
    try {
      await this.postJson({ action: 'updateStudent', user })
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Supprime un étudiant distant (Google Sheet)
   */
  async deleteStudent(email: string): Promise<boolean> {
    if (!this.hasConfiguredUrl() || !email) return false
    try {
      await this.postJson({ action: 'deleteStudent', email: email.trim().toLowerCase() })
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Envoie une soumission d'exercice rédigée
   */
  async pushSubmission(submission: any): Promise<boolean> {
    if (!this.hasConfiguredUrl()) return false
    try {
      await this.postJson({ action: 'saveSubmission', submission })
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Envoie un résultat de quiz
   */
  async pushQuizAttempt(quizAttempt: any): Promise<boolean> {
    if (!this.hasConfiguredUrl()) return false
    try {
      const payload = {
        ...quizAttempt,
        quizId: quizAttempt.quizId || quizAttempt.moduleId || '',
        totalQuestions: quizAttempt.totalQuestions || quizAttempt.totalPoints || 0,
        completedAt: quizAttempt.completedAt || quizAttempt.submittedAt || new Date().toISOString(),
        answersJson: quizAttempt.answersJson || (quizAttempt.answers ? JSON.stringify(quizAttempt.answers) : '')
      }
      await this.postJson({ action: 'saveQuizAttempt', quizAttempt: payload })
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Envoie la configuration des échéances
   */
  async pushDeadlines(deadlines: any): Promise<boolean> {
    if (!this.hasConfiguredUrl()) return false
    try {
      await this.postJson({ action: 'saveDeadlines', deadlines })
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Envoie une évaluation certificative complète
   */
  async pushEvaluation(email: string, evaluation: any): Promise<boolean> {
    if (!this.hasConfiguredUrl()) return false
    try {
      await this.postJson({ action: 'saveEvaluation', email, evaluation })
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Téléversement de fichier vers Google Apps Script -> Google Drive
   */
  async uploadFile(filePayload: {
    studentName: string
    studentEmail: string
    exerciseId?: string
    exerciseTitle: string
    fileName: string
    base64Data: string
    mimeType: string
  }): Promise<{ success: boolean; fileId?: string; fileUrl?: string; message?: string }> {
    if (!this.hasConfiguredUrl()) {
      return { success: false, message: 'URL Google Apps Script non configurée.' }
    }
    try {
      const res = await this.postJson({
        action: 'uploadFile',
        ...filePayload
      }, 30000)
      if (res && (res.status === 'success' || res.fileId)) {
        return {
          success: true,
          fileId: res.fileId,
          fileUrl: res.fileUrl || res.webViewLink,
          message: 'Fichier sauvegardé dans Google Drive !'
        }
      }
      return { success: false, message: res?.message || 'Échec du dépôt Google Drive.' }
    } catch (err: any) {
      return { success: false, message: err.message }
    }
  }
}

export const cloudSync = new CloudSync()
