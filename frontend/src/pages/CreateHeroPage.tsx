import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import cloud from '../assets/3d/cloud.webp'
import { HeroAvatar } from '../components/HeroAvatar'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { avatarUrl, findAvatar, heroAvatars, type HeroAvatarId } from '../data/avatars'
import { getHeroProfile, saveHeroProfile } from '../data/user'

const avatarsPerPage = 6
const pageCount = Math.ceil(heroAvatars.length / avatarsPerPage)

export function CreateHeroPage() {
  const { language, page, arrow, backArrow } = useLanguage()
  const t = page.createHero
  const navigate = useNavigate()
  const [profile] = useState(getHeroProfile)
  const [selected, setSelected] = useState<HeroAvatarId>(findAvatar(profile.avatarId).id)
  const [heroName, setHeroName] = useState(profile.heroName ?? '')
  const [avatarPage, setAvatarPage] = useState(() => Math.floor(heroAvatars.findIndex((avatar) => avatar.id === selected) / avatarsPerPage))

  const hero = findAvatar(selected)
  const missingPoints = Math.max(0, hero.points - profile.xp)
  const isLocked = missingPoints > 0
  const canSave = !isLocked && heroName.trim().length > 0

  const saveHero = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSave) return
    saveHeroProfile({ ...profile, avatarId: selected, heroName: heroName.trim() })
    navigate('/profile')
  }

  return <main className="min-h-[calc(100vh-72px)] overflow-hidden bg-[radial-gradient(circle_at_18%_12%,#ffffff_0,transparent_38%),radial-gradient(circle_at_80%_70%,#ffd9ec_0,transparent_45%),linear-gradient(180deg,#dcecff_0%,#f1e8ff_55%,#e4dcfb_100%)] px-4 py-8 sm:px-6 sm:py-10">
    <form onSubmit={saveHero} className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <section className="text-center">
        <h1 className="text-3xl font-black tracking-tight text-navy-950 sm:text-5xl">{t.choose}</h1>
        <label className="mx-auto mt-5 block max-w-sm font-black text-navy-900">
          {t.nameQuestion}
          <input value={heroName} onChange={(event) => setHeroName(event.target.value)} maxLength={16} required placeholder={t.namePlaceholder} className="mt-2 w-full rounded-2xl border-2 border-violet-200 bg-white px-5 py-3.5 text-center text-lg font-black text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-hero-red focus:ring-4 focus:ring-red-100" />
        </label>

        <div className="relative mx-auto mt-4 max-w-xl pb-6 sm:pb-10">
          <img src={cloud} alt="" width={1000} height={420} className="absolute inset-x-0 bottom-0 w-full" />
          <HeroAvatar key={selected} avatarId={selected} className={`hero-pop relative mx-auto ${isLocked ? 'brightness-[.35] saturate-50' : ''}`} />
          {isLocked && <Icon3D name="lock" className="absolute left-1/2 top-[42%] -translate-x-1/2 text-8xl drop-shadow-xl" />}
        </div>
        <div aria-live="polite">
          <h2 className="text-2xl font-black text-navy-950">{hero.name[language]}</h2>
          {isLocked && <p className="mt-2 font-bold text-navy-800">{t.missing} <strong className="text-hero-red">{missingPoints}</strong> {page.common.xp}. <Link to="/quiz" className="font-black text-hero-red underline underline-offset-4">{t.earn} {arrow}</Link></p>}
        </div>
      </section>

      <section className="rounded-[32px] bg-white p-5 shadow-[0_24px_50px_rgba(86,64,150,.18)] sm:p-7" aria-label={t.pick}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-black text-navy-950 sm:text-2xl">{t.pick}</h2>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setAvatarPage(avatarPage - 1)} disabled={avatarPage === 0} aria-label={t.previous} className="grid h-10 w-10 place-items-center rounded-full bg-red-50 text-xl font-black text-hero-red transition enabled:hover:bg-red-100 disabled:opacity-35">{backArrow}</button>
            <button type="button" onClick={() => setAvatarPage(avatarPage + 1)} disabled={avatarPage === pageCount - 1} aria-label={t.following} className="grid h-10 w-10 place-items-center rounded-full bg-red-50 text-xl font-black text-hero-red transition enabled:hover:bg-red-100 disabled:opacity-35">{arrow}</button>
          </div>
        </div>
        <p className="mt-3 flex w-fit items-center gap-2 rounded-full bg-yellow-100 px-4 py-1.5 text-sm font-black text-navy-950"><Icon3D name="star" className="text-xl" />{t.myPoints} {profile.xp}</p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {heroAvatars.slice(avatarPage * avatarsPerPage, (avatarPage + 1) * avatarsPerPage).map((avatar) => {
            const locked = avatar.points > profile.xp
            const isSelected = avatar.id === selected
            return <button key={avatar.id} type="button" onClick={() => setSelected(avatar.id)} aria-pressed={isSelected} aria-label={`${avatar.name[language]}${locked ? `, ${t.locked}, ${avatar.points} ${page.common.xp}` : ''}`} className={`relative flex flex-col items-center rounded-3xl border-2 px-2 pb-3 pt-2 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-red-200 ${isSelected ? 'border-hero-red bg-red-50 shadow-[0_0_0_4px_rgba(238,53,46,.14)]' : 'border-transparent bg-violet-50/60 hover:-translate-y-1 hover:bg-violet-50'}`}>
              <img src={avatarUrl(avatar.id)} alt="" width={640} height={800} draggable={false} className={`h-28 w-auto object-contain sm:h-32 ${locked ? 'opacity-45 grayscale' : ''}`} />
              {locked && <Icon3D name="lock" className="absolute left-1/2 top-12 -translate-x-1/2 text-5xl drop-shadow-lg" />}
              <span className="mt-1 text-sm font-black leading-tight text-navy-950">{avatar.name[language]}</span>
              {locked && <span className="mt-1 flex items-center gap-1 rounded-full bg-yellow-200 px-2.5 py-0.5 text-xs font-black text-navy-950"><Icon3D name="star" className="text-sm" />{avatar.points}</span>}
            </button>
          })}
        </div>

        <button type="submit" disabled={!canSave} className="mx-auto mt-6 block rounded-2xl bg-hero-red px-12 py-4 font-black text-white shadow-[0_7px_0_#b51b21] transition enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40">{t.save}</button>
      </section>
    </form>
  </main>
}
