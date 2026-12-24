import type { IconName } from '../icons'
import type { Language } from '../i18n'
import { en } from './en'
import { fr } from './fr'
import { ar } from './ar'

export type AdultLessonId = 'movement' | 'risks' | 'basics' | 'protect' | 'exam' | 'alert' | 'choking' | 'bleeding' | 'unconscious' | 'cardiac' | 'unwell' | 'wounds' | 'burns' | 'bones'

/** Dans `answers`, la première réponse est toujours la bonne : l'ordre est mélangé à l'affichage. */
export type AdultQuestion = { question: string; answers: [string, string, string]; why: string }
export type AdultLessonText = {
  title: string
  intro: string
  signs?: string[]
  blocks: Array<{ title: string; steps: string[] }>
  never: string[]
  remember: string
  quiz: AdultQuestion[]
}

export const adultLessonTexts: Record<Language, Record<AdultLessonId, AdultLessonText>> = { fr, en, ar }

/** Les chapitres du référentiel « Formation aux premiers secours » du Croissant-Rouge Tunisien, dans l'ordre du livre. */
export const adultLessons: Array<{ id: AdultLessonId; part: 1 | 2 | 3; icon: IconName }> = [
  { id: 'movement', part: 1, icon: 'heart' },
  { id: 'risks', part: 2, icon: 'backpack' },
  { id: 'basics', part: 3, icon: 'kit' },
  { id: 'protect', part: 3, icon: 'warning' },
  { id: 'exam', part: 3, icon: 'stethoscope' },
  { id: 'alert', part: 3, icon: 'phone' },
  { id: 'choking', part: 3, icon: 'grapes' },
  { id: 'bleeding', part: 3, icon: 'drop' },
  { id: 'unconscious', part: 3, icon: 'face-calm' },
  { id: 'cardiac', part: 3, icon: 'bolt' },
  { id: 'unwell', part: 3, icon: 'face-paramedic' },
  { id: 'wounds', part: 3, icon: 'bandage' },
  { id: 'burns', part: 3, icon: 'flame' },
  { id: 'bones', part: 3, icon: 'bone' },
]

export const findAdultLesson = (id: string) => adultLessons.find((lesson) => lesson.id === id)
