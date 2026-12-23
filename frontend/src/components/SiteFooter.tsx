import { Link } from 'react-router-dom'
import { Icon3D } from './Icon3D'
import { useLanguage } from '../contexts/LanguageContext'

export function SiteFooter() {
  const { text, page } = useLanguage()
  return <footer className="bg-navy-950 px-4 py-10 text-white sm:px-6"><div className="mx-auto flex max-w-6xl flex-col gap-7 sm:flex-row sm:items-end sm:justify-between"><div><p className="flex items-center gap-2 text-lg font-black"><Icon3D name="rescue" className="text-4xl" /><span className="uppercase">{page.common.siteName[0]} <span className="text-red-400">{page.common.siteName[1]}</span></span></p><p className="mt-2 max-w-sm text-sm font-bold leading-6 text-sky-100">{text.footer.description}</p></div><div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-black text-sky-100"><Link to="/about" className="hover:text-white">{text.footer.about}</Link><Link to="/missions" className="hover:text-white">{text.footer.missions}</Link><Link to="/quiz" className="hover:text-white">{text.footer.quiz}</Link><Link to="/login" className="hover:text-white">{text.footer.login}</Link></div></div><p className="mx-auto mt-8 max-w-6xl border-t border-white/15 pt-5 text-xs font-bold text-sky-200">{text.footer.legal}</p></footer>
}
