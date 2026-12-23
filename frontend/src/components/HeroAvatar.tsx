import { useLanguage } from '../contexts/LanguageContext'

type HeroAvatarProps = {
  avatarId?: 'hero-boy' | 'hero-girl'
  color?: string
  size?: 'small' | 'large'
  className?: string
}

export function HeroAvatar({ avatarId = 'hero-boy', color = '#ef3d44', size = 'large', className = '' }: HeroAvatarProps) {
  const { page } = useLanguage()
  const isGirl = avatarId === 'hero-girl'
  const dimensions = size === 'small' ? 'h-10 w-10 text-2xl' : 'h-64 w-64 text-[8.8rem] sm:h-80 sm:w-80 sm:text-[11rem]'

  return <div className={`relative grid place-items-center overflow-hidden rounded-full border-4 border-white/80 bg-[radial-gradient(circle_at_50%_38%,#fff_0_23%,#d8f5ff_24%_48%,#8cd6ff_49%_100%)] shadow-[0_22px_38px_rgba(5,36,91,.3)] ${dimensions} ${className}`} aria-label={isGirl ? page.createHero.girl : page.createHero.boy}>
    <span className="absolute inset-[7%] rounded-full border border-dashed border-sky-500/45" />
    <span className="absolute left-[16%] top-[19%] text-lg">✦</span><span className="absolute right-[15%] top-[27%] text-base">✚</span>
    <span className="relative z-10 drop-shadow-[0_10px_8px_rgba(7,42,91,.24)]">{isGirl ? '👩🏻‍⚕️' : '🧑🏻‍🚒'}</span>
    <span className="absolute bottom-[16%] left-1/2 grid h-[22%] w-[31%] -translate-x-1/2 place-items-center rounded-[38%] border-2 border-white/90 text-2xl font-black text-white shadow-md" style={{ backgroundColor: color }}>+</span>
  </div>
}
