import { AdultLessonCard } from '../components/AdultLessonCard'
import { EmergencyNumbers } from '../components/EmergencyNumbers'
import { GuestNotice } from '../components/GuestNotice'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons } from '../data/adult/lessons'
import { countPassedLessons, getAdultScores } from '../data/adult/progress'
import { adultPage } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'

export function AdultLessonsPage() {
  const { language } = useLanguage()
  const t = adultTexts[language].home
  const passed = countPassedLessons(getAdultScores())
  return <section className={adultPage}><div className="mx-auto max-w-6xl">
    <header className="rounded-[32px] bg-navy-950 p-6 text-white sm:p-10">
      <h1 className="text-3xl font-black leading-tight sm:text-5xl">{t.title}</h1>
      <p className="mt-3 text-lg font-bold leading-8 text-sky-100">{t.text}</p>
      <p className="mt-5 font-black">{adultTexts[language].landing.progress} : <bdi dir="ltr" className="text-yellow-300">{passed} / {adultLessons.length}</bdi></p>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-yellow-300" style={{ width: `${(passed / adultLessons.length) * 100}%` }} /></div>
      <EmergencyNumbers className="mt-6" />
    </header>
    <GuestNotice className="mt-6" />
    {(['prepare', 'rescue'] as const).map((part) => <section key={part} className="mt-10">
      <h2 className="text-2xl font-black text-navy-950 sm:text-3xl">{t.parts[part]}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{adultLessons.map((lesson, position) => lesson.part === part && <li key={lesson.id}><AdultLessonCard position={position} to="lessons" /></li>)}</ul>
    </section>)}
    <p className="mt-10 max-w-3xl text-sm font-bold leading-6 text-navy-800">{t.source}</p>
  </div></section>
}
