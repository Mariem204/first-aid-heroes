import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { HomePage } from '../pages/HomePage'
import { PlaceholderPage } from '../pages/PlaceholderPage'
import { QuizPage } from '../pages/QuizPage'
import { QuizGamePage } from '../pages/QuizGamePage'

const pageRoutes = [
  ['/missions', 'Les missions'], ['/missions/:id', 'Détail de la mission'],
  ['/create-hero', 'Crée ton héros'],
  ['/dashboard', 'Mon tableau de bord'], ['/coloring-books', 'Les coloriages'],
  ['/shop', 'La boutique'], ['/login', 'Connexion'], ['/register', 'Créer un compte'],
  ['/about', 'À propos de First Aid Heroes'],
] as const

export function AppRoutes() {
  return <BrowserRouter><Routes><Route element={<MainLayout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/quiz" element={<QuizPage />} />
    <Route path="/quiz/:id" element={<QuizGamePage />} />
    {pageRoutes.map(([path, title]) => <Route key={path} path={path} element={<PlaceholderPage title={title} />} />)}
    <Route path="*" element={<PlaceholderPage title="Page introuvable" description="Cette page n'existe pas ou a été déplacée." />} />
  </Route></Routes></BrowserRouter>
}
