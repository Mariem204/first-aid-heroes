import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { AboutPage } from '../pages/AboutPage'
import { AdminPage } from '../pages/AdminPage'
import { AdultAccountPage } from '../pages/AdultAccountPage'
import { AdultHomePage } from '../pages/AdultHomePage'
import { AdultLessonsPage } from '../pages/AdultLessonsPage'
import { AdultQuizListPage } from '../pages/AdultQuizListPage'
import { AdultLessonPage } from '../pages/AdultLessonPage'
import { AdultQuizPage } from '../pages/AdultQuizPage'
import { CasesPage } from '../pages/CasesPage'
import { LiveCreatePage } from '../pages/LiveCreatePage'
import { LiveGamePage } from '../pages/LiveGamePage'
import { LiveJoinPage } from '../pages/LiveJoinPage'
import { HomePage } from '../pages/HomePage'
import { MissionsPage } from '../pages/MissionsPage'
import { MissionDetailPage } from '../pages/MissionDetailPage'
import { PlaceholderPage } from '../pages/PlaceholderPage'
import { QuizPage } from '../pages/QuizPage'
import { QuizGamePage } from '../pages/QuizGamePage'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { CreateHeroPage } from '../pages/CreateHeroPage'
import { ProfilePage } from '../pages/ProfilePage'
import { ColoringPage } from '../pages/ColoringPage'

// Les leçons font maintenant partie des missions : les anciens liens continuent de marcher.
function OldLessonLink() {
  const { topicId } = useParams()
  return <Navigate to={`/missions/${topicId}`} replace />
}

export function AppRoutes() {
  return <BrowserRouter><Routes><Route element={<MainLayout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/lessons" element={<Navigate to="/missions" replace />} />
    <Route path="/lessons/:topicId" element={<OldLessonLink />} />
    <Route path="/missions" element={<MissionsPage />} />
    <Route path="/missions/:missionId" element={<MissionDetailPage />} />
    <Route path="/quiz" element={<QuizPage />} />
    <Route path="/quiz/:id" element={<QuizGamePage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/create-hero" element={<CreateHeroPage />} />
    <Route path="/profile" element={<ProfilePage />} />
    <Route path="/coloring-books" element={<ColoringPage />} />
    <Route path="/adults" element={<AdultHomePage />} />
    <Route path="/adults/lessons" element={<AdultLessonsPage />} />
    <Route path="/adults/lessons/:id" element={<AdultLessonPage />} />
    <Route path="/adults/quiz" element={<AdultQuizListPage />} />
    <Route path="/adults/quiz/:id" element={<AdultQuizPage />} />
    <Route path="/adults/account" element={<AdultAccountPage />} />
    <Route path="/live" element={<LiveJoinPage />} />
    <Route path="/live/create" element={<LiveCreatePage />} />
    <Route path="/live/:code" element={<LiveGamePage />} />
    <Route path="/cases" element={<CasesPage key="adults" audience="adults" />} />
    <Route path="/stories" element={<CasesPage key="kids" audience="kids" />} />
    <Route path="/admin" element={<AdminPage />} />
    <Route path="/dashboard" element={<PlaceholderPage name="dashboard" />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="*" element={<PlaceholderPage name="notFound" />} />
  </Route></Routes></BrowserRouter>
}
