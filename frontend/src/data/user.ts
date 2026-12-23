import { heroAvatars } from './avatars'

export type AgeRange = '6-8' | '9-11' | '12-14' | '15-17' | '18+'
type AccountType = 'child' | 'parent'

export type HeroProfile = {
  accountType: AccountType
  displayName: string
  heroName?: string
  ageRange?: AgeRange
  parentEmail?: string
  avatarId?: string
  heroColor?: string
  level: number
  xp: number
  missions: string[]
  badges: string[]
}

const profileStorageKey = 'first-aid-hero-profile'

export const emptyHeroProfile: HeroProfile = {
  accountType: 'child',
  displayName: '',
  level: 1,
  xp: 0,
  missions: [],
  badges: [],
}

export function saveHeroProfile(profile: HeroProfile) {
  localStorage.setItem(profileStorageKey, JSON.stringify(profile))
}

export function getHeroProfile(): HeroProfile {
  const savedProfile = localStorage.getItem(profileStorageKey)
  if (!savedProfile) return emptyHeroProfile

  try {
    const profile = JSON.parse(savedProfile) as HeroProfile
    const hasValidAvatar = !profile.avatarId || heroAvatars.some((avatar) => avatar.id === profile.avatarId)
    return hasValidAvatar ? { ...emptyHeroProfile, ...profile } : { ...emptyHeroProfile, ...profile, avatarId: undefined }
  } catch {
    return emptyHeroProfile
  }
}
