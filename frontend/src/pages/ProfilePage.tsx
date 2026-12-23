import { Link, useNavigate } from 'react-router-dom'
import cloud from '../assets/3d/cloud.webp'
import { GuestNotice } from '../components/GuestNotice'
import { HeroAvatar } from '../components/HeroAvatar'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { avatarUrl, findAvatar } from '../data/avatars'
import { logOut } from '../data/account'
import { getHeroProfile, getNextAvatar, isConnected } from '../data/user'

export function ProfilePage() {
  const { language, page } = useLanguage()
  const navigate = useNavigate()
  const profile = getHeroProfile()
  const hero = findAvatar(profile.avatarId)
  const next = getNextAvatar(profile.xp)

  return <main className="min-h-[calc(100vh-72px)] bg-[radial-gradient(circle_at_20%_10%,#ffffff_0,transparent_40%),linear-gradient(180deg,#dcecff,#f1e8ff_60%,#ffe4f0)] px-4 py-10 sm:px-6">
    <section className="mx-auto max-w-xl text-center">
      <p className="text-xs font-black uppercase tracking-[.2em] text-sky-700">{page.profile.eyebrow}</p>
      <h1 className="mt-2 text-4xl font-black text-navy-950">{profile.heroName || page.createHero.myHero}</h1>
      <p className="mt-1 font-bold text-navy-800">{hero.name[language]}</p>
      <div className="relative mx-auto mt-2 pb-8"><img src={cloud} alt="" width={1000} height={420} className="absolute inset-x-0 bottom-0 w-full" /><HeroAvatar avatarId={hero.id} className="relative mx-auto" /></div>
      <div className="mt-4 rounded-[32px] bg-white p-6 shadow-[0_20px_45px_rgba(86,64,150,.16)]">
        <p className="flex items-center justify-center gap-2 text-2xl font-black text-navy-950"><Icon3D name="star" className="text-3xl" />{profile.xp} {page.common.xp}</p>
        {next && <div className="mt-5 flex items-center gap-4 rounded-3xl bg-violet-50 p-4 text-start">
          <img src={avatarUrl(next.id)} alt="" width={640} height={800} className="h-20 w-auto opacity-50 grayscale" />
          <div className="flex-1"><p className="font-black text-navy-950">{page.profile.next} {next.name[language]}</p><div className="mt-2 h-3 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-[#ffc61a]" style={{ width: `${Math.min(100, (profile.xp / next.points) * 100)}%` }} /></div><p className="mt-1 text-sm font-black text-navy-800"><span dir="ltr">{profile.xp} / {next.points}</span></p></div>
        </div>}
        <div className="mt-6 flex flex-wrap justify-center gap-4"><Link to="/quiz" className="rounded-2xl bg-[#ffca28] px-6 py-4 font-black text-navy-950 shadow-[0_7px_0_#d79300]">{page.createHero.earn}</Link><Link to="/create-hero" className="rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21]">{page.profile.edit}</Link></div>
      </div>
      <GuestNotice className="mt-6" />
      {isConnected() && <button type="button" onClick={() => { logOut(); navigate('/') }} className="mt-6 font-black text-navy-800 underline underline-offset-4 hover:text-hero-red">{page.account.logOut}</button>}
    </section>
  </main>
}
