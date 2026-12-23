import { heroAvatars, type HeroAvatarId } from './avatars'

export type AgeRange = '6-8' | '9-11' | '12-14' | '15-17' | '18+'
type AccountType = 'child' | 'parent'

export type HeroProfile = {
  accountType: AccountType
  displayName: string
  heroName?: string
  ageRange?: AgeRange
  parentEmail?: string
  avatarId?: HeroAvatarId
  level: number
  xp: number
  /** Meilleur nombre de points déjà obtenu pour chaque quiz (rejouer ne rapporte que la différence). */
  quizPoints: Record<string, number>
  /** Missions dont l'histoire a été regardée jusqu'au bout. */
  missions: string[]
  badges: string[]
}

const profileStorageKey = 'first-aid-hero-profile'

export const emptyHeroProfile: HeroProfile = {
  accountType: 'child',
  displayName: '',
  level: 1,
  xp: 0,
  quizPoints: {},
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

export function getUnlockedAvatars(xp: number) {
  return heroAvatars.filter((avatar) => avatar.points <= xp)
}

export function getNextAvatar(xp: number) {
  return heroAvatars.find((avatar) => avatar.points > xp)
}

/** Ajoute les points d'un quiz au profil. Renvoie les points vraiment gagnés et les héros débloqués. */
export function awardQuizPoints(quizKey: string, points: number) {
  const profile = getHeroProfile()
  const best = profile.quizPoints[quizKey] ?? 0
  const gained = Math.max(0, points - best)
  if (gained === 0) return { gained, unlocked: [] }

  const xp = profile.xp + gained
  saveHeroProfile({ ...profile, xp, quizPoints: { ...profile.quizPoints, [quizKey]: points } })
  return { gained, unlocked: heroAvatars.filter((avatar) => avatar.points > profile.xp && avatar.points <= xp) }
}

export function completeStory(topicId: string) {
  const profile = getHeroProfile()
  if (!profile.missions.includes(topicId)) saveHeroProfile({ ...profile, missions: [...profile.missions, topicId] })
}

/** Une mission est réussie quand l'histoire est regardée et que le quiz a rapporté des points. */
export function getMissionProgress(profile: HeroProfile, topicId: string) {
  const hasStory = profile.missions.includes(topicId)
  const hasQuiz = (profile.quizPoints[topicId] ?? 0) > 0
  return { hasStory, hasQuiz, isDone: hasStory && hasQuiz }
}
