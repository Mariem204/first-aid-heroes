import { Link } from 'react-router-dom'
import { AdultLessonCard } from '../components/AdultLessonCard'
import { GuestNotice } from '../components/GuestNotice'
import { LineIcon } from '../components/LineIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons } from '../data/adult/lessons'
import { adultPage, card, mainButton } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'

export function AdultQuizListPage() {
  const { language, arrow } = useLanguage()
  const texts = adultTexts[language]
  const t = texts.quizzes
  return <section className={adultPage}><div className="mx-auto max-w-6xl">
    <header className="text-center"><h1 className="text-4xl font-black text-navy-950 sm:text-6xl">{t.title}</h1><p className="mt-3 text-lg font-bold text-navy-800">{t.text}</p></header>
    <div className="mt-8 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="flex flex-col items-center gap-5 rounded-[32px] bg-navy-950 p-7 text-center text-white sm:flex-row sm:text-start"><LineIcon name="question" className="text-8xl text-yellow-300" /><div><h2 className="text-3xl font-black">{t.mixTitle}</h2><p className="mt-2 text-lg font-bold text-sky-100">{t.mixText}</p><Link to="/adults/quiz/mix" className={`${mainButton} mt-4`}>{t.play} {arrow}</Link></div></div>
      <Link to="/live" className={`${card} flex items-center gap-4 transition hover:-translate-y-1`}><LineIcon name="people" className="text-6xl text-navy-800" /><span><strong className="block text-xl font-black text-navy-950">{texts.home.liveTitle}</strong><span className="font-bold text-navy-800">{texts.home.liveText}</span></span></Link>
    </div>
    <GuestNotice className="mt-6" />
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{adultLessons.map((lesson, position) => <li key={lesson.id}><AdultLessonCard position={position} to="quiz" /></li>)}</ul>
  </div></section>
}
