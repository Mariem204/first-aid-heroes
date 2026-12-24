import { useSyncExternalStore } from 'react'
import { heroAvatars, type HeroAvatarId } from './avatars'
import { accessories, accessorySlots, getPrice, isAvatarId, type Outfit } from './shop'
import { topics } from './topics'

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
  /** Total des pièces gagnées depuis le début (voir getCoins pour ce qu'il reste). */
  xp: number
  /** Meilleur nombre de points déjà obtenu pour chaque quiz (rejouer ne rapporte que la différence). */
  quizPoints: Record<string, number>
  /** Missions dont l'histoire a été regardée jusqu'au bout. */
  missions: string[]
  badges: string[]
  /** Héros, accessoires et coloriages achetés. */
  owned: string[]
  outfit: Outfit
}

export const coinsPerStory = 50
const profileStorageKey = 'first-aid-hero-profile'

export const emptyHeroProfile: HeroProfile = {
  accountType: 'child',
  displayName: '',
  level: 1,
  xp: 0,
  quizPoints: {},
  missions: [],
  badges: [],
  owned: [],
  outfit: {},
}

// Sans compte, l'avancement reste en mémoire : il disparaît quand on ferme ou recharge le site.
let guestProfile = emptyHeroProfile

let version = 0
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
/** À appeler quand le profil ou le compte change, pour mettre les pages à jour. */
export function notifyProfileChange() {
  version += 1
  listeners.forEach((listener) => listener())
}

export function useHeroProfile() {
  useSyncExternalStore(subscribe, () => version)
  return getHeroProfile()
}

export const isConnected = () => localStorage.getItem('first-aid-account') !== null

export function storeProfile(account: string, profile: HeroProfile) {
  localStorage.setItem(`${profileStorageKey}:${account}`, JSON.stringify(profile))
}

export function loadProfile(account: string): HeroProfile | undefined {
  const saved = localStorage.getItem(`${profileStorageKey}:${account}`)
  if (!saved) return undefined
  try {
    const stored = JSON.parse(saved) as HeroProfile
    const profile = { ...emptyHeroProfile, ...stored }
    if (!profile.avatarId || !isAvatarId(profile.avatarId)) return { ...profile, avatarId: undefined }
    // Avant la boutique, les héros se débloquaient sans achat : on garde celui déjà choisi.
    return stored.owned || getPrice(profile.avatarId) === 0 ? profile : { ...profile, owned: [profile.avatarId] }
  } catch {
    return undefined
  }
}

export function getHeroProfile(): HeroProfile {
  const account = localStorage.getItem('first-aid-account')
  return account === null ? guestProfile : loadProfile(account) ?? emptyHeroProfile
}

export function saveHeroProfile(profile: HeroProfile) {
  const account = localStorage.getItem('first-aid-account')
  if (account === null) guestProfile = profile
  else storeProfile(account, profile)
  notifyProfileChange()
}

export function takeGuestProfile() {
  const profile = guestProfile
  guestProfile = emptyHeroProfile
  return profile
}

/** Pièces qu'il reste à dépenser. */
export function getCoins(profile: HeroProfile) {
  return Math.max(0, profile.owned.reduce((left, id) => left - getPrice(id), profile.xp))
}

export const ownsItem = (profile: HeroProfile, id: string) => getPrice(id) === 0 || profile.owned.includes(id)

/** Achète un coloriage, ou un héros ou un accessoire qu'on met tout de suite. Renvoie false s'il manque des pièces. */
export function buyItem(id: string) {
  const profile = getHeroProfile()
  if (ownsItem(profile, id) || getCoins(profile) < getPrice(id)) return false
  const accessory = accessories.find((item) => item.id === id)
  saveHeroProfile({
    ...profile,
    owned: [...profile.owned, id],
    ...(isAvatarId(id) && { avatarId: id }),
    ...(accessory && { outfit: { ...profile.outfit, [accessory.slot]: id } }),
  })
  return true
}

/** Réunit deux avancements sans compter deux fois les pièces d'un même quiz ou d'une même histoire. */
export function mergeProgress(saved: HeroProfile, guest: HeroProfile): HeroProfile {
  const quizPoints = { ...saved.quizPoints }
  const newStories = guest.missions.filter((id) => !saved.missions.includes(id))
  let xp = saved.xp + newStories.length * coinsPerStory
  for (const [quiz, points] of Object.entries(guest.quizPoints)) {
    const best = quizPoints[quiz] ?? 0
    if (points <= best) continue
    xp += points - best
    quizPoints[quiz] = points
  }
  let merged: HeroProfile = { ...saved, heroName: saved.heroName ?? guest.heroName, xp, quizPoints, missions: [...saved.missions, ...newStories] }
  // Les achats faits en invité sont gardés tant qu'il y a assez de pièces.
  for (const id of guest.owned) {
    if (!ownsItem(merged, id) && getCoins(merged) >= getPrice(id)) merged = { ...merged, owned: [...merged.owned, id] }
  }
  const outfit = { ...merged.outfit }
  for (const slot of accessorySlots) {
    const id = guest.outfit[slot]
    if (!outfit[slot] && id && ownsItem(merged, id)) outfit[slot] = id
  }
  const guestAvatar = guest.avatarId && ownsItem(merged, guest.avatarId) ? guest.avatarId : undefined
  return { ...merged, outfit, avatarId: saved.avatarId ?? guestAvatar }
}

/** Le prochain héros à acheter. */
export function getNextAvatar(profile: HeroProfile) {
  return heroAvatars.find((avatar) => !ownsItem(profile, avatar.id))
}

/** Ajoute les pièces d'un quiz au profil. Renvoie les pièces vraiment gagnées. */
export function awardQuizPoints(quizKey: string, points: number) {
  const profile = getHeroProfile()
  const gained = Math.max(0, points - (profile.quizPoints[quizKey] ?? 0))
  if (gained > 0) saveHeroProfile({ ...profile, xp: profile.xp + gained, quizPoints: { ...profile.quizPoints, [quizKey]: points } })
  return gained
}

/** Une histoire regardée jusqu'au bout rapporte des pièces une seule fois. */
export function completeStory(topicId: string) {
  const profile = getHeroProfile()
  if (profile.missions.includes(topicId)) return
  saveHeroProfile({ ...profile, xp: profile.xp + coinsPerStory, missions: [...profile.missions, topicId] })
}

/** Une mission est réussie quand l'histoire est regardée et que le quiz a rapporté des points. */
export function getMissionProgress(profile: HeroProfile, topicId: string) {
  const hasStory = profile.missions.includes(topicId)
  const hasQuiz = (profile.quizPoints[topicId] ?? 0) > 0
  return { hasStory, hasQuiz, isDone: hasStory && hasQuiz }
}

/** La première mission est ouverte ; les autres s'ouvrent quand la précédente est réussie. */
export function isMissionOpen(profile: HeroProfile, position: number) {
  if (position <= 0) return true
  const { hasStory, hasQuiz } = getMissionProgress(profile, topics[position].id)
  // Une mission déjà commencée avant cette règle reste ouverte.
  return hasStory || hasQuiz || getMissionProgress(profile, topics[position - 1].id).isDone
}

export function getCurrentMission(profile: HeroProfile) {
  return topics.findIndex((topic) => !getMissionProgress(profile, topic.id).isDone)
}
