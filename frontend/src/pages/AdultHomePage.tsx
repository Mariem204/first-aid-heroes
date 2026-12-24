import { Link } from 'react-router-dom'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons, adultLessonTexts } from '../data/adult/lessons'
import { getAdultScores } from '../data/adult/progress'
import { adultPage, card } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'

export function AdultHomePage() {
  const { language, arrow } = useLanguage()
  const t = adultTexts[language].home
  const lessons = adultLessonTexts[language]
  const scores = getAdultScores()

  return <section className={adultPage}><div className="mx-auto max-w-6xl">
    <header className="rounded-[32px] bg-navy-950 p-6 text-white sm:p-10">
      <p className="font-black text-sky-200">{t.eyebrow}</p>
      <h1 className="mt-2 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">{t.title}</h1>
      <p className="mt-4 max-w-2xl text-lg font-bold leading-8 text-sky-100">{t.text}</p>
      <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">{t.numbers.map(([number, name]) => <li key={number}><a href={`tel:${number}`} className="block rounded-2xl bg-white/10 px-4 py-3 transition hover:bg-white/20"><strong className="block text-3xl font-black text-yellow-300">{number}</strong><span className="font-bold">{name}</span></a></li>)}</ul>
    </header>

    <div className="mt-6 grid gap-5 sm:grid-cols-2">
      <Link to="/live" className={`${card} flex items-center gap-5 transition hover:-translate-y-1`}><Icon3D name="rocket" className="text-7xl" /><span><strong className="block text-xl font-black text-navy-950">{t.liveTitle}</strong><span className="font-bold text-navy-800">{t.liveText}</span></span></Link>
      <Link to="/cases" className={`${card} flex items-center gap-5 transition hover:-translate-y-1`}><Icon3D name="megaphone" className="text-7xl" /><span><strong className="block text-xl font-black text-navy-950">{t.casesTitle}</strong><span className="font-bold text-navy-800">{t.casesText}</span></span></Link>
    </div>

    {([1, 2, 3] as const).map((part) => <section key={part} className="mt-10">
      <h2 className="text-2xl font-black text-navy-950 sm:text-3xl">{t.parts[part]}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{adultLessons.map((lesson, index) => {
        const score = scores[lesson.id]
        return lesson.part === part && <li key={lesson.id}><Link to={`/adults/${lesson.id}`} className={`${card} flex h-full items-center gap-4 transition hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-sky-400`}>
          <Icon3D name={lesson.icon} className="text-6xl" />
          <span className="flex-1"><span className="text-sm font-black text-sky-700">{t.chapter} {index + 1}</span><strong className="block text-lg font-black leading-snug text-navy-950">{lessons[lesson.id].title}</strong>{score !== undefined && <span className="text-sm font-black text-green-700">{t.best} : <bdi dir="ltr">{score} / {lessons[lesson.id].quiz.length}</bdi></span>}</span>
          <span aria-hidden="true" className="text-xl font-black text-hero-red">{arrow}</span>
        </Link></li>
      })}</ul>
    </section>)}
    <p className="mt-10 max-w-3xl text-sm font-bold leading-6 text-navy-800">{t.source}</p>
  </div></section>
}
