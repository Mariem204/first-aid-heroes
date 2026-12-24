import { adultLessons, adultLessonTexts, type AdultLessonId } from './lessons'

type Scores = Partial<Record<AdultLessonId, number>>

// Comme pour les missions des enfants, l'avancement d'un invité n'est pas gardé.
let guestScores: Scores = {}
const scoresKey = () => {
  const account = localStorage.getItem('first-aid-account')
  return account && `first-aid-adult-scores:${account}`
}

export function getAdultScores(): Scores {
  const key = scoresKey()
  if (!key) return guestScores
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}') as Scores
  } catch {
    return {}
  }
}

export function saveAdultScore(id: AdultLessonId, score: number) {
  const scores = getAdultScores()
  const next = { ...scores, [id]: Math.max(scores[id] ?? 0, score) }
  const key = scoresKey()
  if (key) localStorage.setItem(key, JSON.stringify(next))
  else guestScores = next
}

/** Après la connexion, on ajoute au compte ce que l'invité vient de réussir. */
export function keepGuestAdultScores() {
  const scores = Object.entries(guestScores) as Array<[AdultLessonId, number]>
  guestScores = {}
  scores.forEach(([id, score]) => saveAdultScore(id, score))
}

const passScore = 2
const isPassed = (scores: Scores, position: number) => (scores[adultLessons[position].id] ?? 0) >= passScore

/** La première leçon est ouverte ; les autres s'ouvrent quand le quiz de la précédente est réussi. */
export function isAdultLessonOpen(scores: Scores, position: number) {
  return position <= 0 || scores[adultLessons[position].id] !== undefined || isPassed(scores, position - 1)
}

export const countPassedLessons = (scores: Scores) => adultLessons.filter((_, position) => isPassed(scores, position)).length

/** Les chiffres de la page « Mon compte ». */
export function getAdultResults(scores: Scores) {
  const total = (id: AdultLessonId) => adultLessonTexts.fr[id].quiz.length
  return {
    passed: countPassedLessons(scores),
    perfect: adultLessons.filter(({ id }) => scores[id] === total(id)).length,
    answers: adultLessons.reduce((sum, { id }) => sum + (scores[id] ?? 0), 0),
    questions: adultLessons.reduce((sum, { id }) => sum + total(id), 0),
  }
}

/** La leçon à faire maintenant. */
export function getCurrentAdultLesson(scores: Scores) {
  return adultLessons.find((_, position) => !isPassed(scores, position)) ?? adultLessons[0]
}
