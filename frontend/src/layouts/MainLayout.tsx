import { Outlet } from 'react-router-dom'
import { Header } from '../components/Header'
export function MainLayout() { return <div className="min-h-screen bg-sky-50 text-slate-800"><Header /><main><Outlet /></main></div> }
