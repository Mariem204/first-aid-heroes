import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { HeroAvatar } from '../components/HeroAvatar'
import { getHeroProfile } from '../data/user'

export function ProfilePage() {
  const { page } = useLanguage()
  const profile = getHeroProfile()
  return <main className="min-h-[calc(100vh-72px)] bg-[linear-gradient(135deg,#e3f6ff,#f8fcff_52%,#d5eeff)] px-4 py-10 sm:px-6"><section className="mx-auto max-w-xl rounded-[38px] bg-white p-8 text-center shadow-[0_20px_45px_rgba(18,74,118,.14)]"><div className="mx-auto w-fit"><HeroAvatar avatarId={profile.avatarId as 'hero-boy' | 'hero-girl' | undefined} color={profile.heroColor} /></div><p className="mt-6 text-xs font-black uppercase tracking-[.2em] text-sky-600">{page.profile.eyebrow}</p><h1 className="mt-2 text-4xl font-black text-navy-950">{profile.heroName || page.createHero.myHero}</h1><p className="mt-2 font-bold text-navy-800">{page.common.level} {profile.level} · {profile.xp} {page.common.xp}</p><Link to="/create-hero" className="mt-7 inline-flex rounded-2xl bg-hero-red px-7 py-4 font-black text-white shadow-[0_7px_0_#b51b21]">{page.profile.edit}</Link></section></main>
}
