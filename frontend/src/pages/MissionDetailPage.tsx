import { Link, useParams } from 'react-router-dom'
import { ColoringSheetArt } from '../components/ColoringSheetArt'
import { Icon3D } from '../components/Icon3D'
import { LockedMission } from '../components/LockedMission'
import { StoryPlayer } from '../components/StoryPlayer'
import { useLanguage } from '../contexts/LanguageContext'
import { coloringSheets } from '../data/coloring'
import { lessonPhotos } from '../data/photos'
import { topics, topicTexts } from '../data/topics'
import { isMissionOpen, useHeroProfile } from '../data/user'
import { PlaceholderPage } from './PlaceholderPage'

export function MissionDetailPage() {
  const { missionId } = useParams()
  const { language, page, arrow, backArrow } = useLanguage()
  const t = page.lessons
  const profile = useHeroProfile()
  const position = topics.findIndex((item) => item.id === missionId)
  if (position < 0) return <PlaceholderPage name="notFound" />
  if (!isMissionOpen(profile, position)) return <LockedMission />

  const topic = topics[position]
  const next = topics[position + 1]
  const lesson = topicTexts[language][topic.id]
  const photo = lessonPhotos[topic.id]
  const sheet = coloringSheets.find((item) => item.id === topic.sheetId)

  return <section className="min-h-[calc(100vh-72px)] bg-[linear-gradient(180deg,#e3f6ff,#f8fcff_60%,#fff9e6)] px-4 py-8 sm:px-6 sm:py-12">
    <div className="mx-auto max-w-4xl">
      <Link to="/missions" className="font-black text-navy-800 hover:text-hero-red">{backArrow} {page.mission.back}</Link>
      <header className={`mt-5 flex flex-col items-center gap-5 rounded-[32px] bg-gradient-to-br p-7 text-center text-white shadow-lg sm:flex-row sm:text-start ${topic.accent}`}>
        <span aria-hidden="true" className="grid h-28 w-28 shrink-0 place-items-center rounded-[28px] bg-white/90 text-7xl shadow"><Icon3D name={topic.icon} /></span>
        <div><p className="text-sm font-black text-white/90">{page.mission.mission} {position + 1}</p><h1 className="mt-1 text-3xl font-black leading-tight sm:text-5xl">{lesson.title}</h1><p className="mt-3 text-lg font-bold leading-7">{lesson.intro}</p></div>
      </header>

      <section className="mt-9" aria-labelledby="mission-video-title">
        <h2 id="mission-video-title" className="flex items-center gap-3 text-2xl font-black text-navy-950"><Icon3D name="clapper" className="text-3xl" />{page.mission.watch}</h2>
        <StoryPlayer key={topic.id} topicId={topic.id} />
      </section>

      <figure className="mt-9">
        <h2 className="text-2xl font-black text-navy-950">{t.photo}</h2>
        <div className="mt-4 overflow-hidden rounded-[32px] border-8 border-white bg-white shadow-[0_14px_28px_rgba(28,94,143,.16)]">
          <img src={photo.image} alt={photo.caption[language]} loading="lazy" className="mx-auto max-h-[30rem] w-full rounded-[22px] bg-[#f3efe6] object-contain" />
          <figcaption className="p-4"><p className="text-lg font-bold leading-7 text-navy-900">{photo.caption[language]}</p><p dir="ltr" className="mt-1 text-xs font-bold text-slate-500 rtl:text-right">Photo : <a href={photo.source} target="_blank" rel="noreferrer" className="underline">{photo.author}</a>, <a href={photo.licenseUrl} target="_blank" rel="noreferrer" className="underline">{photo.license}</a>, Wikimedia Commons</p></figcaption>
        </div>
      </figure>

      <h2 className="mt-9 flex items-center gap-3 text-2xl font-black text-navy-950"><Icon3D name="check" className="text-3xl" />{t.steps}</h2>
      <ol className="mt-4 grid gap-3">
        {lesson.steps.map((step, index) => <li key={step} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-[0_8px_18px_rgba(28,94,143,.1)]"><span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#21c676] text-xl font-black text-white">{index + 1}</span><span className="text-lg font-bold leading-7 text-navy-900">{step}</span></li>)}
      </ol>

      <h2 className="mt-9 flex items-center gap-3 text-2xl font-black text-navy-950"><Icon3D name="cross" className="text-3xl" />{t.never}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {lesson.never.map((item) => <li key={item} className="flex items-center gap-3 rounded-3xl bg-red-50 p-5 text-base font-bold leading-6 text-navy-900 ring-1 ring-red-200"><Icon3D name="cross" className="shrink-0 text-2xl" />{item}</li>)}
      </ul>

      <div className="mt-9 rounded-[28px] bg-[#fff2bd] p-6 ring-2 ring-[#ffd95c]"><h2 className="flex items-center gap-2 text-xl font-black text-navy-950"><Icon3D name="star" className="text-3xl" />{t.remember}</h2><p className="mt-2 text-lg font-bold leading-8 text-navy-900">{lesson.remember}</p></div>

      <div className="mt-9 grid items-center gap-6 rounded-[32px] bg-white p-6 shadow-[0_14px_28px_rgba(28,94,143,.14)] sm:grid-cols-[180px_1fr]">
        {sheet && <div className="mx-auto w-[180px] rotate-[-2deg] bg-white p-2 shadow-lg ring-1 ring-sky-100"><div className="aspect-[300/424]"><ColoringSheetArt sheet={sheet} /></div></div>}
        <div className="text-center sm:text-start"><h2 className="text-2xl font-black text-navy-950">{t.yourTurn}</h2><div className="mt-5 flex flex-wrap justify-center gap-4 sm:justify-start"><Link to={`/quiz/${topic.id}`} className="flex items-center gap-2 rounded-2xl bg-hero-red px-6 py-3 font-black text-white shadow-[0_7px_0_#b51b21] transition hover:-translate-y-0.5"><Icon3D name="brain" className="text-3xl" />{t.quiz}</Link>{sheet && <Link to={`/coloring-books?sheet=${sheet.id}`} className="flex items-center gap-2 rounded-2xl bg-[#ffca28] px-6 py-3 font-black text-navy-950 shadow-[0_7px_0_#d79300] transition hover:-translate-y-0.5"><Icon3D name="crayon" className="text-3xl" />{t.color}</Link>}</div></div>
      </div>

      {next && isMissionOpen(profile, position + 1) && <p className="mt-8 text-center"><Link to={`/missions/${next.id}`} className="text-lg font-black text-sky-700 hover:text-hero-red">{page.mission.next} {topicTexts[language][next.id].title} {arrow}</Link></p>}
      <p className="mt-8 rounded-2xl bg-white/80 p-4 text-center text-sm font-bold leading-6 text-navy-800">{t.source}</p>
    </div>
  </section>
}
