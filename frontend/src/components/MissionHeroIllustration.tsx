import { useLanguage } from '../contexts/LanguageContext'
import { avatarUrl, findAvatar } from '../data/avatars'

type MissionHeroIllustrationProps = {
  avatarId?: string
  displayName?: string
}

export function MissionHeroIllustration({ avatarId, displayName }: MissionHeroIllustrationProps) {
  const { language } = useLanguage()
  const avatar = findAvatar(avatarId)

  return <div className="relative mx-auto flex h-[280px] w-full max-w-[460px] items-end justify-center overflow-hidden rounded-[36px] bg-[radial-gradient(circle_at_50%_18%,#ffffff_0%,#c8efff_45%,#99d6a0_46%,#68ad6d_100%)] shadow-[0_22px_42px_rgba(18,74,118,.16)] sm:h-[340px]">
    <div className="absolute left-8 top-10 h-20 w-20 rounded-full bg-white/45 blur-2xl" aria-hidden="true" />
    <div className="absolute right-10 top-16 h-24 w-24 rounded-full bg-sky-300/45 blur-2xl" aria-hidden="true" />
    <span className="absolute left-[16%] top-[27%] text-3xl opacity-80" aria-hidden="true">✚</span>
    <span className="absolute right-[16%] top-[24%] text-3xl opacity-80" aria-hidden="true">⭐</span>
    <span className="absolute bottom-[24%] left-[15%] text-2xl opacity-75" aria-hidden="true">🩹</span>
    <span className="absolute bottom-[27%] right-[14%] text-3xl opacity-75" aria-hidden="true">🛡</span>
    <div className="relative mb-[-1px] h-44 w-32 rounded-t-[48%] bg-white shadow-[0_-8px_0_rgba(255,255,255,.55),0_12px_20px_rgba(32,87,96,.18)] sm:h-56 sm:w-40">
      <div className="absolute -top-[4.5rem] left-1/2 grid h-24 w-24 -translate-x-1/2 place-items-center rounded-full border-4 border-white/70 bg-amber-200 text-5xl shadow-lg sm:-top-[5.5rem] sm:h-28 sm:w-28"><img src={avatarUrl(avatar.id)} alt="" className="h-full w-full object-contain" /></div>
      <div className="absolute left-1/2 top-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-2xl bg-hero-red text-4xl font-black text-white shadow-md sm:top-14 sm:h-16 sm:w-16">+</div>
      <span className="absolute -right-8 top-3 text-4xl sm:-right-10 sm:text-5xl" aria-hidden="true">🧰</span>
    </div>
    <div className="absolute bottom-4 rounded-full bg-white/90 px-4 py-2 text-xs font-black text-navy-900 shadow-sm">{displayName || avatar.name[language]}</div>
  </div>
}
