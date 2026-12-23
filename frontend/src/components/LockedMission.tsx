import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { topicTexts, topics } from '../data/topics'
import { getCurrentMission, useHeroProfile } from '../data/user'
import { Icon3D } from './Icon3D'

/** Affiché quand l'enfant ouvre une mission ou un quiz encore fermé. */
export function LockedMission() {
  const { language, page, arrow, backArrow } = useLanguage()
  const position = Math.max(0, getCurrentMission(useHeroProfile()))
  const topic = topics[position]
  return <section className="min-h-[calc(100vh-72px)] bg-[linear-gradient(180deg,#e3f6ff,#f8fcff_60%,#fff9e6)] px-4 py-10 sm:px-6">
    <div className="mx-auto max-w-xl rounded-[36px] bg-white p-8 text-center shadow-[0_14px_28px_rgba(28,94,143,.16)]">
      <Icon3D name="lock" className="mx-auto text-9xl" />
      <h1 className="mt-4 text-3xl font-black text-navy-950">{page.mission.locked}</h1>
      <p className="mt-3 text-lg font-bold leading-8 text-navy-800">{page.mission.lockedText}</p>
      <Link to={`/missions/${topic.id}`} className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21]"><Icon3D name={topic.icon} className="text-4xl" />{page.mission.mission} {position + 1}: {topicTexts[language][topic.id].title} {arrow}</Link>
      <p className="mt-8"><Link to="/missions" className="font-black text-navy-800 hover:text-hero-red">{backArrow} {page.mission.back}</Link></p>
    </div>
  </section>
}
