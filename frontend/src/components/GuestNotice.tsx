import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { isConnected } from '../data/user'
import { AreaIcon } from './AreaIcon'

/** Rappelle aux invités que leur avancement n'est pas gardé. */
export function GuestNotice({ className = '' }: { className?: string }) {
  const { text, page } = useLanguage()
  if (isConnected()) return null
  return <aside className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 rounded-[24px] bg-[#fff2bd] px-5 py-4 text-center ring-2 ring-[#ffd95c] ${className}`}>
    <p className="flex items-center gap-3 text-start font-bold leading-6 text-navy-950"><AreaIcon kids="medal" adults="info" className="shrink-0 text-4xl" />{page.account.guest}</p>
    <Link to="/login" className="rounded-xl bg-hero-red px-5 py-2.5 font-black text-white">{text.header.login}</Link>
  </aside>
}
