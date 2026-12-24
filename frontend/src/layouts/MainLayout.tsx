import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '../components/Header'

export function MainLayout() {
  const { pathname } = useLocation()
  const isHomePage = pathname === '/' || pathname === '/adults'

  return <div className="relative min-h-screen bg-sky-50 text-slate-800">
    <Header floating={isHomePage} />
    <main><Outlet /></main>
  </div>
}
