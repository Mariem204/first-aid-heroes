import { heroAvatars, type HeroAvatarId } from './avatars'
import { coloringSheets } from './coloring'
import type { Language } from './i18n'

export type AccessorySlot = 'head' | 'eyes' | 'bag' | 'pet'
export type Accessory = { id: string; slot: AccessorySlot; price: number; name: Record<Language, string> }
/** Un seul accessoire par emplacement. */
export type Outfit = Partial<Record<AccessorySlot, string>>

/** Ordre des couches, de la plus proche du corps à la plus proche de nous. */
export const accessorySlots: AccessorySlot[] = ['bag', 'eyes', 'head', 'pet']

/** Les prix sont en pièces du jeu : on les gagne en apprenant, jamais avec du vrai argent. */
export const accessories: Accessory[] = [
  { id: 'cap', slot: 'head', price: 100, name: { fr: 'La casquette', en: 'Cap', ar: 'الكاسكات' } },
  { id: 'bike-helmet', slot: 'head', price: 150, name: { fr: 'Le casque de vélo', en: 'Bike helmet', ar: 'كاسك البسكلات' } },
  { id: 'rescue-helmet', slot: 'head', price: 300, name: { fr: 'Le casque de secours', en: 'Rescue helmet', ar: 'كاسك الإنقاذ' } },
  { id: 'crown', slot: 'head', price: 800, name: { fr: 'La couronne', en: 'Crown', ar: 'التاج' } },
  { id: 'round-glasses', slot: 'eyes', price: 100, name: { fr: 'Les lunettes rondes', en: 'Round glasses', ar: 'المرايات المدوّرين' } },
  { id: 'sunglasses', slot: 'eyes', price: 200, name: { fr: 'Les lunettes de soleil', en: 'Sunglasses', ar: 'مرايات الشمس' } },
  { id: 'star-glasses', slot: 'eyes', price: 350, name: { fr: 'Les lunettes étoiles', en: 'Star glasses', ar: 'مرايات النجوم' } },
  { id: 'rescue-bag', slot: 'bag', price: 150, name: { fr: 'Le sac de secours', en: 'First aid bag', ar: 'ساك الإسعافات' } },
  { id: 'explorer-bag', slot: 'bag', price: 200, name: { fr: 'Le sac d’explorateur', en: 'Explorer bag', ar: 'ساك المستكشف' } },
  { id: 'space-bag', slot: 'bag', price: 300, name: { fr: 'Le sac de l’espace', en: 'Space bag', ar: 'ساك الفضاء' } },
  { id: 'kitten', slot: 'pet', price: 400, name: { fr: 'Le chaton', en: 'Kitten', ar: 'القطّوس' } },
  { id: 'puppy', slot: 'pet', price: 500, name: { fr: 'Le chiot secouriste', en: 'Rescue puppy', ar: 'الكلب المسعف' } },
]

const files = import.meta.glob<string>('../assets/3d/accessories/*.webp', { eager: true, query: '?url', import: 'default' })

/** L'image « portée » a le même cadrage que les avatars : on la pose par-dessus. */
export const wornUrl = (id: string) => files[`../assets/3d/accessories/worn-${id}.webp`]
export const itemUrl = (id: string) => files[`../assets/3d/accessories/item-${id}.webp`]

export function getPrice(id: string) {
  return [...heroAvatars, ...accessories, ...coloringSheets].find((item) => item.id === id)?.price ?? 0
}

export const isAvatarId = (id: string): id is HeroAvatarId => heroAvatars.some((avatar) => avatar.id === id)
