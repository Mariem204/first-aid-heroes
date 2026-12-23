import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { HomePage } from '../pages/HomePage'
import { LessonsPage } from '../pages/LessonsPage'
import { LessonPage } from '../pages/LessonPage'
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

export function AppRoutes() {
  return <BrowserRouter><Routes><Route element={<MainLayout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/lessons" element={<LessonsPage />} />
    <Route path="/lessons/:topicId" element={<LessonPage />} />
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
    <Route path="/about" element={<PlaceholderPage name="about" />} />
    <Route path="*" element={<PlaceholderPage name="notFound" />} />
  </Route></Routes></BrowserRouter>
}
