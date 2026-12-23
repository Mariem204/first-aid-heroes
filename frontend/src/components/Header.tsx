import { NavLink } from 'react-router-dom'
import { languages } from '../data/i18n'
import { useLanguage } from '../contexts/LanguageContext'
import { HeroAvatar } from './HeroAvatar'
import { getHeroProfile } from '../data/user'

const links = ['/', '/lessons', '/missions', '/quiz', '/coloring-books', '/about'] as const

function Brand() {
  const { page } = useLanguage()
  return <NavLink to="/" className="flex shrink-0 items-center gap-2.5" aria-label={page.common.home}>
    <span className="relative grid h-10 w-9 place-items-center rounded-[45%_45%_50%_50%] bg-hero-red text-2xl font-black text-white shadow-sm">+</span>
    <span className="text-[13px] font-black leading-[0.92] tracking-tight text-navy-900">FIRST AID<br /><span className="text-hero-red">HEROES</span></span>
  </NavLink>
}

type HeaderProps = { floating?: boolean }

export function Header({ floating = false }: HeaderProps) {
  const { language, setLanguage, text, page } = useLanguage()
  const currentLanguage = languages.find((item) => item.value === language) ?? languages[0]
  const isConnected = localStorage.getItem('first-aid-connected') === 'true'
  const profile = getHeroProfile()

  return <header className={floating ? 'absolute inset-x-0 top-0 z-30 pt-3 sm:pt-5' : 'bg-white shadow-[0_2px_10px_rgba(18,63,112,0.08)]'}>
    <div className={`mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3 sm:px-6 lg:px-8 ${floating ? 'mx-3 max-w-[calc(100%-1.5rem)] rounded-[22px] bg-white/95 shadow-[0_12px_30px_rgba(18,63,112,0.16)] ring-1 ring-white/80 backdrop-blur sm:mx-auto sm:max-w-[calc(100%-3rem)]' : ''}`}>
      <Brand />
      <nav aria-label={text.header.navigation} className="order-3 flex w-full justify-between gap-4 overflow-x-auto text-[11px] font-extrabold text-navy-950 md:order-none md:w-auto md:justify-start md:gap-7">
        {links.map((to, index) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `relative whitespace-nowrap py-2 ${isActive ? 'text-hero-red after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-hero-red' : 'hover:text-hero-red'}`}>{text.header.links[index]}</NavLink>)}
      </nav>
      <div className="flex items-center gap-2 text-[11px] font-extrabold">
        <label className="flex items-center rounded-lg border border-sky-200 bg-white px-2 py-1 text-navy-800 shadow-sm">
          <span className="sr-only">{text.header.language}</span>
          <span aria-hidden="true" className="me-1 text-sm">◎</span>
          <select value={currentLanguage.value} onChange={(event) => setLanguage(event.target.value as typeof language)} aria-label={text.header.language} className="cursor-pointer appearance-none bg-transparent py-1 pe-1 font-black outline-none">
            {languages.map((item) => <option key={item.value} value={item.value}>{item.shortLabel}</option>)}
          </select>
        </label>
        {isConnected ? <NavLink to="/create-hero" aria-label={page.common.editAvatar} title={page.common.editAvatar} className="overflow-hidden rounded-full ring-2 ring-sky-300 transition hover:-translate-y-0.5 hover:ring-hero-red focus:outline-none focus:ring-4 focus:ring-sky-200"><HeroAvatar avatarId={profile.avatarId === 'hero-girl' ? 'hero-girl' : 'hero-boy'} color={profile.heroColor} size="small" /></NavLink> : <><NavLink to="/login" className="rounded-lg border border-sky-300 px-4 py-2 text-navy-800 transition hover:bg-sky-50">{text.header.login}</NavLink><NavLink to="/register" className="rounded-lg bg-hero-red px-4 py-2 text-white shadow-sm transition hover:bg-red-700">{text.header.register}</NavLink></>}
      </div>
    </div>
  </header>
}
