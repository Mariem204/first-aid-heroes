import type { LiveQuestion, Translated } from '../api'
import { topics, topicTexts } from '../topics'
import { adultLessons, adultLessonTexts, type AdultQuestion } from './lessons'

export type BankQuestion = LiveQuestion & { id: string }
export type BankChapter = { id: string; title: Translated; questions: BankQuestion[] }
export type Audience = 'kids' | 'adults'

type Source = Record<keyof Translated, { title: string; quiz: AdultQuestion[] }>

/** Chaque question part dans les trois langues : chaque joueur la lit dans la sienne. */
function toChapter(id: string, { fr, en, ar }: Source): BankChapter {
  const questions = fr.quiz.map((item, index) => {
    const pick = (read: (question: AdultQuestion) => string): Translated => ({ fr: read(item), en: read(en.quiz[index]), ar: read(ar.quiz[index]) })
    return { id: `${id}-${index}`, question: pick((q) => q.question), answers: item.answers.map((_, slot) => pick((q) => q.answers[slot])), why: pick((q) => q.why) }
  })
  return { id, title: { fr: fr.title, en: en.title, ar: ar.title }, questions }
}

export const questionBank: Record<Audience, BankChapter[]> = {
  kids: topics.map(({ id }) => toChapter(`kids-${id}`, { fr: topicTexts.fr[id], en: topicTexts.en[id], ar: topicTexts.ar[id] })),
  adults: adultLessons.map(({ id }) => toChapter(`adults-${id}`, { fr: adultLessonTexts.fr[id], en: adultLessonTexts.en[id], ar: adultLessonTexts.ar[id] })),
}
