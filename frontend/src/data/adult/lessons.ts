import type { TopicId } from '../topics'
import type { Language } from '../i18n'
import { en } from './en'
import { fr } from './fr'
import { ar } from './ar'
import type { LineIconName } from './lineIcons'

export type AdultLessonId = 'risks' | 'basics' | 'protect' | 'exam' | 'alert' | 'choking' | 'bleeding' | 'unconscious' | 'cardiac' | 'unwell' | 'wounds' | 'burns' | 'bones'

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

/** Les chapitres du référentiel « Formation aux premiers secours » du Croissant-Rouge Tunisien, dans l'ordre du livre (sans le chapitre sur l'institution). */
export const adultLessons: Array<{ id: AdultLessonId; part: 'prepare' | 'rescue'; icon: LineIconName; photo?: TopicId }> = [
  { id: 'risks', part: 'prepare', icon: 'backpack', photo: 'bag' },
  { id: 'basics', part: 'rescue', icon: 'kit' },
  { id: 'protect', part: 'rescue', icon: 'warning', photo: 'fire' },
  { id: 'exam', part: 'rescue', icon: 'stethoscope', photo: 'unwell' },
  { id: 'alert', part: 'rescue', icon: 'phone', photo: 'call' },
  { id: 'choking', part: 'rescue', icon: 'breath', photo: 'choking' },
  { id: 'bleeding', part: 'rescue', icon: 'drop', photo: 'bleeding' },
  { id: 'unconscious', part: 'rescue', icon: 'bed' },
  { id: 'cardiac', part: 'rescue', icon: 'pulse' },
  { id: 'unwell', part: 'rescue', icon: 'thermometer' },
  { id: 'wounds', part: 'rescue', icon: 'bandage' },
  { id: 'burns', part: 'rescue', icon: 'flame', photo: 'burn' },
  { id: 'bones', part: 'rescue', icon: 'bone', photo: 'fall' },
]

export const findAdultLesson = (id: string) => adultLessons.find((lesson) => lesson.id === id)
