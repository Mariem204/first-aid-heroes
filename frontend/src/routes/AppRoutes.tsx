import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { HomePage } from '../pages/HomePage'
import { MissionsPage } from '../pages/MissionsPage'
import { MissionDetailPage } from '../pages/MissionDetailPage'
import { PlaceholderPage } from '../pages/PlaceholderPage'
import { QuizPage } from '../pages/QuizPage'
import { QuizGamePage } from '../pages/QuizGamePage'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'

const pageRoutes = [
  ['/create-hero', 'Crée ton héros'],
  ['/dashboard', 'Mon tableau de bord'], ['/coloring-books', 'Les coloriages'],
  ['/shop', 'La boutique'], ['/about', 'À propos de First Aid Heroes'],
] as const

export function AppRoutes() {
  return <BrowserRouter><Routes><Route element={<MainLayout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/missions" element={<MissionsPage />} />
    <Route path="/missions/:missionId" element={<MissionDetailPage />} />
    <Route path="/quiz" element={<QuizPage />} />
    <Route path="/quiz/:id" element={<QuizGamePage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    {pageRoutes.map(([path, title]) => <Route key={path} path={path} element={<PlaceholderPage title={title} />} />)}
    <Route path="*" element={<PlaceholderPage title="Page introuvable" description="Cette page n'existe pas ou a été déplacée." />} />
  </Route></Routes></BrowserRouter>
}
