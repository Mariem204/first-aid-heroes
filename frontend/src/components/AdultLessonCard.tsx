import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons, adultLessonTexts } from '../data/adult/lessons'
import { getAdultScores, isAdultLessonOpen } from '../data/adult/progress'
import { card } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'
import { LineIcon } from './LineIcon'

/** Carte d'une leçon ou de son quiz, fermée tant que la leçon d'avant n'est pas réussie. */
export function AdultLessonCard({ position, to }: { position: number; to: 'lessons' | 'quiz' }) {
  const { language, arrow } = useLanguage()
  const t = adultTexts[language]
  const { id, icon } = adultLessons[position]
  const { title, quiz } = adultLessonTexts[language][id]
  const scores = getAdultScores()
  const score = scores[id]
  const heading = <><span className="text-sm font-black text-sky-700">{t.home.chapter} {position + 1}</span><strong className="block text-lg font-black leading-snug text-navy-950">{title}</strong></>

  if (!isAdultLessonOpen(scores, position)) return <div className="flex h-full items-center gap-4 rounded-3xl bg-slate-200/70 p-5 sm:p-7"><span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/70 text-4xl text-slate-600"><LineIcon name="lock" /></span><span className="flex-1">{heading}<span className="text-sm font-bold text-navy-800">{t.lock.after} {position}</span></span></div>
  return <Link to={`/adults/${to}/${id}`} className={`${card} flex h-full items-center gap-4 transition hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-sky-400`}>
    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-sky-100 text-4xl text-navy-800"><LineIcon name={icon} /></span>
    <span className="flex-1">{heading}{score !== undefined && <span className="text-sm font-black text-green-700">{t.home.best} : <bdi dir="ltr">{score} / {quiz.length}</bdi></span>}</span>
    <span aria-hidden="true" className="text-xl font-black text-hero-red">{arrow}</span>
  </Link>
}
