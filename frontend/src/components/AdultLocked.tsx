import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons, adultLessonTexts } from '../data/adult/lessons'
import { getAdultScores, getCurrentAdultLesson } from '../data/adult/progress'
import { adultPage, card, mainButton } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'
import { LineIcon } from './LineIcon'

/** Affiché quand on ouvre une leçon ou un quiz encore fermé. */
export function AdultLocked() {
  const { language, arrow, backArrow } = useLanguage()
  const t = adultTexts[language]
  const lesson = getCurrentAdultLesson(getAdultScores())
  return <section className={adultPage}><div className={`${card} mx-auto max-w-xl text-center`}>
    <LineIcon name="lock" className="mx-auto text-7xl text-navy-800" />
    <h1 className="mt-4 text-3xl font-black text-navy-950">{t.lock.title}</h1>
    <p className="mt-3 text-lg font-bold leading-8 text-navy-800">{t.lock.text}</p>
    <Link to={`/adults/lessons/${lesson.id}`} className={`${mainButton} mt-6`}>{t.home.chapter} {adultLessons.indexOf(lesson) + 1} : {adultLessonTexts[language][lesson.id].title} {arrow}</Link>
    <p className="mt-7"><Link to="/adults/lessons" className="font-black text-sky-800 hover:text-hero-red">{backArrow} {t.lesson.back}</Link></p>
  </div></section>
}
