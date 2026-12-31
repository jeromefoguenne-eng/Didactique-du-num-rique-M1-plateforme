import DefaultTheme from 'vitepress/theme'
import CourseTiles from './components/CourseTiles.vue'
import SubCategoryTiles from './components/SubCategoryTiles.vue'
import PowerpointTiles from './components/PowerpointTiles.vue'
import MemberDashboard from './components/MemberDashboard.vue'
import AdminDashboard from './components/AdminDashboard.vue'
import ExerciseBox from './components/ExerciseBox.vue'
import QuizBox from './components/QuizBox.vue'
import CourseEvaluationForm from './components/CourseEvaluationForm.vue'
import StudentDossierView from './components/StudentDossierView.vue'
import StudentWiki from './components/StudentWiki.vue'
import WikiProjectPage from './components/WikiProjectPage.vue'
import { userStore } from './stores/userStore'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('CourseTiles', CourseTiles)
    app.component('SubCategoryTiles', SubCategoryTiles)
    app.component('PowerpointTiles', PowerpointTiles)
    app.component('MemberDashboard', MemberDashboard)
    app.component('AdminDashboard', AdminDashboard)
    app.component('StudentDossierView', StudentDossierView)
    app.component('StudentWiki', StudentWiki)
    app.component('WikiProjectPage', WikiProjectPage)
    app.component('ExerciseBox', ExerciseBox)
    app.component('QuizBox', QuizBox)
    app.component('CourseEvaluationForm', CourseEvaluationForm)

    // Synchronisation Cloud automatique en arrière-plan dès le chargement de n'importe quelle page côté client
    if (typeof window !== 'undefined') {
      try {
        userStore.syncFromStorage()
        userStore.syncWithCloud().catch(() => {})
      } catch (e) {}
    }
  }
}
