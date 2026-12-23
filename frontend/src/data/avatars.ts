import type { Language } from './i18n'

export type HeroAvatarId =
  | 'hero-girl' | 'hero-boy' | 'explorer' | 'doctor' | 'cyclist' | 'firefighter'
  | 'paramedic' | 'lifeguard' | 'scientist' | 'pilot' | 'astronaut' | 'champion'

export type HeroAvatar = { id: HeroAvatarId; price: number; name: Record<Language, string> }

/** `price` : prix en pièces du jeu (0 = gratuit). */
export const heroAvatars: HeroAvatar[] = [
  { id: 'hero-girl', price: 0, name: { fr: 'L’héroïne', en: 'Hero girl', ar: 'البطلة' } },
  { id: 'hero-boy', price: 0, name: { fr: 'Le héros', en: 'Hero boy', ar: 'البطل' } },
  { id: 'explorer', price: 0, name: { fr: 'L’explorateur', en: 'Explorer', ar: 'المستكشف' } },
  { id: 'doctor', price: 200, name: { fr: 'La docteure', en: 'Doctor', ar: 'الطبيبة' } },
  { id: 'cyclist', price: 300, name: { fr: 'La cycliste', en: 'Cyclist', ar: 'بطلة البسكلات' } },
  { id: 'firefighter', price: 400, name: { fr: 'Le pompier', en: 'Firefighter', ar: 'البومبي' } },
  { id: 'paramedic', price: 500, name: { fr: 'La secouriste', en: 'Paramedic', ar: 'المسعفة' } },
  { id: 'lifeguard', price: 600, name: { fr: 'Le maître-nageur', en: 'Lifeguard', ar: 'منقذ البحر' } },
  { id: 'scientist', price: 700, name: { fr: 'Le scientifique', en: 'Scientist', ar: 'العالِم' } },
  { id: 'pilot', price: 800, name: { fr: 'L’aviatrice', en: 'Pilot', ar: 'الطيّارة' } },
  { id: 'astronaut', price: 1000, name: { fr: 'L’astronaute', en: 'Astronaut', ar: 'رائد الفضاء' } },
  { id: 'champion', price: 1500, name: { fr: 'La super championne', en: 'Super champion', ar: 'البطلة الخارقة' } },
]

const files = import.meta.glob<string>('../assets/3d/avatars/*.webp', { eager: true, query: '?url', import: 'default' })

export function findAvatar(id?: string) {
  return heroAvatars.find((avatar) => avatar.id === id) ?? heroAvatars[0]
}

/** Avec un chapeau ou des lunettes de la boutique, on prend le héros sans les siens. */
export function avatarUrl(id?: string, worn: { head?: string; eyes?: string } = {}) {
  const hero = findAvatar(id).id
  const variant = `${worn.head ? '-hat' : ''}${worn.eyes && hero === 'scientist' ? '-eyes' : ''}`
  return files[`../assets/3d/avatars/${hero}${variant}.webp`]
}
