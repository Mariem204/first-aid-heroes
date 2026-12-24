import { topics, topicTexts, type TopicId } from './topics'

export type RoundQuestion = { topicId: TopicId; index: number; order: number[] }

export const dailyQuizId = 'defi-du-jour'
const dailyQuestionCount = 5

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/** La bonne réponse est toujours la première dans les données : on mélange l'ordre à l'affichage. */
export function buildRound(quizId: string): RoundQuestion[] {
  const isDaily = quizId === dailyQuizId
  const selected = isDaily ? topics : topics.filter((topic) => topic.id === quizId)
  const questions = selected.flatMap(({ id }) => topicTexts.fr[id].quiz.map((_, index) => ({ topicId: id, index, order: shuffle([0, 1, 2]) })))
  return isDaily ? shuffle(questions).slice(0, dailyQuestionCount) : questions
}

/** Le défi du jour rapporte des points une fois par jour, les autres quiz une seule fois. */
export function quizPointsKey(quizId: string) {
  if (quizId !== dailyQuizId) return quizId
  const today = new Date()
  return `${dailyQuizId}:${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`
}
