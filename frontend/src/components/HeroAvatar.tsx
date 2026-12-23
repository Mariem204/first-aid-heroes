import { useLanguage } from '../contexts/LanguageContext'
import { avatarUrl, findAvatar, type HeroAvatarId } from '../data/avatars'

type HeroAvatarProps = {
  avatarId?: HeroAvatarId
  size?: 'small' | 'large'
  className?: string
}

export function HeroAvatar({ avatarId, size = 'large', className = '' }: HeroAvatarProps) {
  const { language } = useLanguage()
  const name = findAvatar(avatarId).name[language]

  if (size === 'small') return <span className={`relative block h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-gradient-to-b from-[#d8f0ff] to-[#ffd9e8] shadow-md ${className}`}>
    <img src={avatarUrl(avatarId)} alt={name} className="absolute left-[-35%] top-[-20%] w-[170%] max-w-none" />
  </span>

  return <img src={avatarUrl(avatarId)} alt={name} width={640} height={800} draggable={false} className={`h-72 w-auto max-w-none object-contain drop-shadow-[0_18px_16px_rgba(7,42,91,.28)] sm:h-96 ${className}`} />
}
