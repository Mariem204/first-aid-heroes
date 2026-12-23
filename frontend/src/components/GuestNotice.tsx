import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { isConnected } from '../data/user'
import { Icon3D } from './Icon3D'

/** Rappelle aux invités que leur avancement n'est pas gardé. */
export function GuestNotice({ className = '' }: { className?: string }) {
  const { text, page } = useLanguage()
  if (isConnected()) return null
  return <aside className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 rounded-[24px] bg-[#fff2bd] px-5 py-4 text-center ring-2 ring-[#ffd95c] ${className}`}>
    <p className="flex items-center gap-3 text-start font-bold leading-6 text-navy-950"><Icon3D name="medal" className="shrink-0 text-4xl" />{page.account.guest}</p>
    <span className="flex gap-3"><Link to="/register" className="rounded-xl bg-hero-red px-5 py-2.5 font-black text-white">{text.header.register}</Link><Link to="/login" className="rounded-xl bg-white px-5 py-2.5 font-black text-navy-950">{text.header.login}</Link></span>
  </aside>
}
