import type { ReactNode } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessonTexts, findAdultLesson } from '../data/adult/lessons'
import { card } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'
import type { VisitorCase } from '../data/api'
import { topics, topicTexts } from '../data/topics'

export function CaseCard({ item, showStatus = false, showReply = true, children }: { item: VisitorCase; showStatus?: boolean; showReply?: boolean; children?: ReactNode }) {
  const { language } = useLanguage()
  const isKids = item.audience === 'kids'
  const t = { ...adultTexts[language].cases, ...(isKids && adultTexts[language].kidCases) }
  const lesson = findAdultLesson(item.chapter)
  const topic = topics.find(({ id }) => id === item.chapter)
  const title = isKids ? topic && topicTexts[language][topic.id].title : lesson && adultLessonTexts[language][lesson.id].title
  const date = new Date(`${item.createdAt.replace(' ', 'T')}Z`).toLocaleDateString(language === 'ar' ? 'ar-TN' : language)
  return <article className={card}>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-black text-navy-800"><span className="rounded-full bg-sky-100 px-3 py-1 text-navy-950">{title ?? t.other}</span><span>{item.author ?? t.anonymousName}</span><time dateTime={item.createdAt}>{date}</time>{showStatus && <span className="rounded-full bg-yellow-200 px-3 py-1 text-navy-950">{t.status[item.status]}</span>}</div>
    <h3 className="mt-4 font-black text-navy-950">{t.situation}</h3><p dir="auto" className="mt-1 whitespace-pre-wrap break-words font-bold leading-7 text-navy-900">{item.situation}</p>
    <h3 className="mt-4 font-black text-navy-950">{t.reaction}</h3><p dir="auto" className="mt-1 whitespace-pre-wrap break-words font-bold leading-7 text-navy-900">{item.reaction}</p>
    {showReply && item.reply && <div className="mt-5 rounded-2xl bg-green-50 p-4 ring-1 ring-green-200"><h3 className="font-black text-green-900">{t.reply}</h3><p dir="auto" className="mt-1 whitespace-pre-wrap break-words font-bold leading-7 text-navy-950">{item.reply}</p></div>}
    {children}
  </article>
}
