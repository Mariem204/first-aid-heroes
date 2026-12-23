import { Link } from 'react-router-dom'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { topics, topicTexts } from '../data/topics'

export function LessonsPage() {
  const { language, page, arrow } = useLanguage()
  const t = page.lessons

  return <section className="min-h-[calc(100vh-72px)] bg-[linear-gradient(180deg,#bfe7ff_0%,#eaf7ff_40%,#fff9e6_100%)] px-4 py-10 sm:px-6 sm:py-14">
    <div className="mx-auto max-w-6xl">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-black uppercase tracking-[.24em] text-sky-800">First Aid Heroes</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-navy-950 sm:text-6xl">{t.title}</h1>
        <p className="mt-3 font-bold leading-7 text-navy-800">{t.description}</p>
      </header>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic, index) => <Link key={topic.id} to={`/lessons/${topic.id}`} className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_14px_28px_rgba(28,94,143,.16)] transition hover:-translate-y-1.5 focus:outline-none focus:ring-4 focus:ring-sky-300">
          <span aria-hidden="true" className={`grid h-32 place-items-center bg-gradient-to-br text-8xl ${topic.accent}`}><Icon3D name={topic.icon} /></span>
          <span className="flex flex-1 flex-col p-5">
            <span className="text-xs font-black text-sky-700">{t.lesson} {index + 1}</span>
            <span className="mt-1 text-xl font-black leading-snug text-navy-950">{topicTexts[language][topic.id].title}</span>
            <span className="mt-auto pt-4 text-sm font-black text-hero-red">{t.open} {arrow}</span>
          </span>
        </Link>)}
      </div>
      <p className="mx-auto mt-10 max-w-3xl rounded-2xl bg-white/80 p-4 text-center text-sm font-bold leading-6 text-navy-800">{t.source}</p>
    </div>
  </section>
}
