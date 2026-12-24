import { NavLink } from 'react-router-dom'
import { languages } from '../data/i18n'
import { useLanguage } from '../contexts/LanguageContext'
import { Coins } from './Coins'
import { HeroAvatar } from './HeroAvatar'
import { Icon3D } from './Icon3D'
import { LineIcon } from './LineIcon'
import { adultTexts } from '../data/adult/texts'
import { useMember } from '../data/api'
import { getCoins, isConnected, useHeroProfile } from '../data/user'
import { useIsAdultArea } from '../utils/area'

const links = ['/', '/missions', '/quiz', '/coloring-books', '/about'] as const
const homes = ['/', '/adults']

function Brand({ to }: { to: string }) {
  const { language, page } = useLanguage()
  return <NavLink to={to} className="flex shrink-0 items-center gap-2" aria-label={page.common.home}>
    <Icon3D name="rescue" className="text-5xl" />
    <span className={`font-black uppercase tracking-tight text-navy-900 ${language === 'ar' ? 'text-base leading-tight' : 'text-[13px] leading-[0.92]'}`}>{page.common.siteName[0]}<br /><span className="text-hero-red">{page.common.siteName[1]}</span></span>
  </NavLink>
}

type HeaderProps = { floating?: boolean }

export function Header({ floating = false }: HeaderProps) {
  const { language, setLanguage, text, page } = useLanguage()
  const currentLanguage = languages.find((item) => item.value === language) ?? languages[0]
  const profile = useHeroProfile()
  const member = useMember()
  const isAdult = useIsAdultArea()
  const nav = adultTexts[language].nav
  const navLinks = isAdult
    ? [['/adults', nav.home], ['/adults/lessons', nav.lessons], ['/adults/quiz', nav.quiz], ['/live', nav.live], ['/cases', nav.cases], ...(member?.role === 'admin' ? [['/admin', nav.admin]] : [])]
    : links.flatMap((to, index) => [...(to === '/about' ? [['/stories', nav.stories]] : []), [to, text.header.links[index]]])

  return <header className={floating ? 'absolute inset-x-0 top-0 z-30 pt-3 sm:pt-5' : 'bg-white shadow-[0_2px_10px_rgba(18,63,112,0.08)]'}>
    <div className={`mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3 sm:px-6 lg:px-8 ${floating ? 'mx-3 max-w-[calc(100%-1.5rem)] rounded-[22px] bg-white/95 shadow-[0_12px_30px_rgba(18,63,112,0.16)] ring-1 ring-white/80 backdrop-blur sm:mx-auto sm:max-w-[calc(100%-3rem)]' : ''}`}>
      <Brand to={isAdult ? '/adults' : '/'} />
      <nav aria-label={text.header.navigation} className="order-3 flex w-full justify-between gap-4 overflow-x-auto text-[11px] font-extrabold text-navy-950 md:order-none md:w-auto md:justify-start md:gap-7">
        {navLinks.map(([to, label]) => <NavLink key={to} to={to} end={homes.includes(to)} className={({ isActive }) => `relative whitespace-nowrap py-2 ${isActive ? 'text-hero-red after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-hero-red' : 'hover:text-hero-red'}`}>{label}</NavLink>)}
      </nav>
      <div className="flex items-center gap-2 text-[11px] font-extrabold">
        <NavLink to={isAdult ? '/' : '/adults'} className="whitespace-nowrap rounded-lg bg-navy-950 px-3 py-2 text-white transition hover:bg-navy-800">{isAdult ? nav.toKids : nav.toAdults}</NavLink>
        <label className="flex items-center rounded-lg border border-sky-200 bg-white px-2 py-1 text-navy-800 shadow-sm">
          <span className="sr-only">{text.header.language}</span>
          <span aria-hidden="true" className="me-1 text-sm">◎</span>
          <select value={currentLanguage.value} onChange={(event) => setLanguage(event.target.value as typeof language)} aria-label={text.header.language} className="cursor-pointer appearance-none bg-transparent py-1 pe-1 font-black outline-none">
            {languages.map((item) => <option key={item.value} value={item.value}>{item.shortLabel}</option>)}
          </select>
        </label>
        {!isAdult && <NavLink to="/create-hero" aria-label={`${page.shop.open}, ${getCoins(profile)} ${page.common.xp}`} title={page.shop.open} className="rounded-full bg-yellow-100 px-3 py-1 text-sm transition hover:-translate-y-0.5 hover:bg-yellow-200"><Coins amount={getCoins(profile)} /></NavLink>}
        {isConnected() ? <NavLink to={isAdult ? '/adults/account' : '/profile'} aria-label={isAdult ? nav.account : page.createHero.myHero} title={isAdult ? nav.account : page.createHero.myHero} className="overflow-hidden rounded-full ring-2 ring-sky-300 transition hover:-translate-y-0.5 hover:ring-hero-red focus:outline-none focus:ring-4 focus:ring-sky-200">{isAdult ? <span className="grid h-10 w-10 place-items-center bg-sky-100 text-2xl text-navy-950"><LineIcon name="person" /></span> : <HeroAvatar avatarId={profile.avatarId} outfit={profile.outfit} size="small" />}</NavLink> : <NavLink to="/login" className="whitespace-nowrap rounded-lg bg-hero-red px-4 py-2 text-white shadow-sm transition hover:bg-red-700">{text.header.login}</NavLink>}
      </div>
    </div>
  </header>
}
