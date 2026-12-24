import { Link, useParams } from 'react-router-dom'
import { AdultLocked } from '../components/AdultLocked'
import { CreditedPhoto } from '../components/CreditedPhoto'
import { LineIcon } from '../components/LineIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons, adultLessonTexts, findAdultLesson } from '../data/adult/lessons'
import { getAdultScores, isAdultLessonOpen } from '../data/adult/progress'
import { adultPage, card, lightButton, mainButton } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'
import { PlaceholderPage } from './PlaceholderPage'

export function AdultLessonPage() {
  const { id = '' } = useParams()
  const { language, arrow, backArrow } = useLanguage()
  const lesson = findAdultLesson(id)
  if (!lesson) return <PlaceholderPage name="notFound" />
  const t = adultTexts[language]
  const text = adultLessonTexts[language][lesson.id]
  const position = adultLessons.indexOf(lesson)
  const next = adultLessons[position + 1]
  const scores = getAdultScores()
  if (!isAdultLessonOpen(scores, position)) return <AdultLocked />

  return <section className={adultPage}><article className="mx-auto max-w-4xl">
    <Link to="/adults/lessons" className="font-black text-sky-800 hover:text-hero-red">{backArrow} {t.lesson.back}</Link>
    <header className="mt-4 flex items-center gap-5"><span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white text-5xl text-navy-800 shadow-sm sm:h-28 sm:w-28 sm:text-7xl"><LineIcon name={lesson.icon} /></span><div><p className="font-black text-sky-700">{t.home.chapter} {position + 1}</p><h1 className="text-3xl font-black leading-tight text-navy-950 sm:text-5xl">{text.title}</h1></div></header>
    <p className="mt-5 text-lg font-bold leading-8 text-navy-800">{text.intro}</p>
    {lesson.photo && <CreditedPhoto id={lesson.photo} className="mt-6 max-w-xl" />}

    {text.signs && <section className="mt-7 rounded-3xl bg-[#fff3cd] p-5 sm:p-7"><h2 className="text-xl font-black text-navy-950">{t.lesson.signs}</h2><ul className="mt-3 list-disc space-y-2 ps-5 font-bold leading-7 text-navy-950">{text.signs.map((sign) => <li key={sign}>{sign}</li>)}</ul></section>}

    <div className="mt-6 grid gap-5">{text.blocks.map((block) => <section key={block.title} className={card}><h2 className="text-xl font-black text-navy-950 sm:text-2xl">{block.title}</h2><ol className="mt-4 space-y-3">{block.steps.map((step, index) => <li key={step} className="flex gap-3 font-bold leading-7 text-navy-900"><span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sky-100 text-sm font-black text-sky-900">{index + 1}</span><span>{step}</span></li>)}</ol></section>)}</div>

    <section className="mt-6 rounded-3xl bg-red-50 p-5 ring-2 ring-red-200 sm:p-7"><h2 className="text-xl font-black text-red-800">{t.lesson.never}</h2><ul className="mt-3 space-y-2">{text.never.map((item) => <li key={item} className="flex gap-3 font-bold leading-7 text-navy-950"><LineIcon name="cross" className="mt-0.5 text-2xl text-red-700" />{item}</li>)}</ul></section>
    <section className="mt-6 rounded-3xl bg-navy-950 p-5 text-white sm:p-7"><h2 className="font-black text-yellow-300">{t.lesson.remember}</h2><p className="mt-2 text-xl font-black leading-8">{text.remember}</p></section>

    <div className="mt-8 flex flex-wrap gap-4"><Link to={`/adults/quiz/${lesson.id}`} className={mainButton}>{t.lesson.quiz} {arrow}</Link>{next && isAdultLessonOpen(scores, position + 1) && <Link to={`/adults/lessons/${next.id}`} className={lightButton}>{t.lesson.next} {arrow}</Link>}</div>
    <p className="mt-8 text-sm font-bold leading-6 text-navy-800">{t.home.source}</p>
  </article></section>
}
