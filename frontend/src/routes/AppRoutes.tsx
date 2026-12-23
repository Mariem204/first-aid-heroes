import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { AboutPage } from '../pages/AboutPage'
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
    <Route path="/dashboard" element={<PlaceholderPage name="dashboard" />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="*" element={<PlaceholderPage name="notFound" />} />
  </Route></Routes></BrowserRouter>
}
