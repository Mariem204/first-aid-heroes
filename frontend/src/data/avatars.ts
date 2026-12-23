import type { Language } from './i18n'

export type HeroAvatarId =
  | 'hero-girl' | 'hero-boy' | 'explorer' | 'doctor' | 'cyclist' | 'firefighter'
  | 'paramedic' | 'lifeguard' | 'scientist' | 'pilot' | 'astronaut' | 'champion'

export type HeroAvatar = { id: HeroAvatarId; points: number; name: Record<Language, string> }

/** `points` : total de points à gagner aux quiz pour débloquer le héros (0 = disponible tout de suite). */
export const heroAvatars: HeroAvatar[] = [
  { id: 'hero-girl', points: 0, name: { fr: 'L’héroïne', en: 'Hero girl', ar: 'البطلة' } },
  { id: 'hero-boy', points: 0, name: { fr: 'Le héros', en: 'Hero boy', ar: 'البطل' } },
  { id: 'explorer', points: 0, name: { fr: 'L’explorateur', en: 'Explorer', ar: 'المستكشف' } },
  { id: 'doctor', points: 200, name: { fr: 'La docteure', en: 'Doctor', ar: 'الطبيبة' } },
  { id: 'cyclist', points: 400, name: { fr: 'La cycliste', en: 'Cyclist', ar: 'بطلة البسكلات' } },
  { id: 'firefighter', points: 700, name: { fr: 'Le pompier', en: 'Firefighter', ar: 'البومبي' } },
  { id: 'paramedic', points: 1000, name: { fr: 'La secouriste', en: 'Paramedic', ar: 'المسعفة' } },
  { id: 'lifeguard', points: 1300, name: { fr: 'Le maître-nageur', en: 'Lifeguard', ar: 'منقذ البحر' } },
  { id: 'scientist', points: 1600, name: { fr: 'Le scientifique', en: 'Scientist', ar: 'العالِم' } },
  { id: 'pilot', points: 2000, name: { fr: 'L’aviatrice', en: 'Pilot', ar: 'الطيّارة' } },
  { id: 'astronaut', points: 2500, name: { fr: 'L’astronaute', en: 'Astronaut', ar: 'رائد الفضاء' } },
  { id: 'champion', points: 3000, name: { fr: 'La super championne', en: 'Super champion', ar: 'البطلة الخارقة' } },
]

const files = import.meta.glob<string>('../assets/3d/avatars/*.webp', { eager: true, query: '?url', import: 'default' })

export function findAvatar(id?: string) {
  return heroAvatars.find((avatar) => avatar.id === id) ?? heroAvatars[0]
}

export function avatarUrl(id?: string) {
  return files[`../assets/3d/avatars/${findAvatar(id).id}.webp`]
}
