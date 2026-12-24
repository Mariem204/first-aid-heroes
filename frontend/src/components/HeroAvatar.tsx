import { useLanguage } from '../contexts/LanguageContext'
import { avatarUrl, findAvatar, type HeroAvatarId } from '../data/avatars'
import { accessorySlots, wornUrl, type AccessorySlot, type Outfit } from '../data/shop'

type HeroAvatarProps = {
  avatarId?: HeroAvatarId
  outfit?: Outfit
  size?: 'small' | 'large'
  className?: string
}

const smallSlots: AccessorySlot[] = ['eyes', 'head']

/** Le héros et, par-dessus, les images de ses accessoires (toutes ont le même cadrage). */
export function HeroAvatar({ avatarId, outfit = {}, size = 'large', className = '' }: HeroAvatarProps) {
  const { language } = useLanguage()
  const name = findAvatar(avatarId).name[language]
  const isSmall = size === 'small'
  const layers = (isSmall ? smallSlots : accessorySlots).flatMap((slot) => outfit[slot] ?? [])
  const images = <>
    <img src={avatarUrl(avatarId, outfit)} alt={name} width={640} height={800} draggable={false} className="block h-auto w-full max-w-none" />
    {layers.map((id) => <img key={id} src={wornUrl(id)} alt="" width={640} height={800} draggable={false} className="absolute inset-0 h-full w-full max-w-none" />)}
  </>

  if (isSmall) return <span className={`relative block h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-gradient-to-b from-[#d8f0ff] to-[#ffd9e8] shadow-md ${className}`}>
    <span className={`absolute left-[-35%] w-[170%] ${outfit.head ? 'top-[-4%]' : 'top-[-20%]'}`}>{images}</span>
  </span>

  // La largeur est écrite en clair : avec `w-fit`, Safari affiche l'image à sa taille d'origine.
  return <span className={`relative block aspect-[4/5] w-[14.4rem] drop-shadow-[0_18px_16px_rgba(7,42,91,.28)] sm:w-[19.2rem] ${className}`}>{images}</span>
}
