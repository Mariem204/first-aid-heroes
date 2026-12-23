import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { storyCover, storyImage } from '../data/stories'
import { topicTexts, type Topic } from '../data/topics'
import { getMissionProgress, isMissionOpen, type HeroProfile } from '../data/user'
import { Icon3D } from './Icon3D'

export function MissionMapCard({ topic, number, profile }: { topic: Topic; number: number; profile: HeroProfile }) {
  const { language, page } = useLanguage()
  const t = page.mission
  const cover = storyCover(topic.id)
  const { hasStory, hasQuiz, isDone } = getMissionProgress(profile, topic.id)
  const step = (isFinished: boolean) => `flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-black ${isFinished ? 'bg-[#dcf7e3] text-[#17683a]' : 'bg-sky-50 text-navy-800'}`

  if (!isMissionOpen(profile, number - 1)) return <div className="flex flex-col overflow-hidden rounded-[28px] bg-white/75 shadow-[0_8px_18px_rgba(28,94,143,.1)]">
    <span aria-hidden="true" className="relative block aspect-video overflow-hidden bg-[#dfe8f0]">
      <img src={storyImage(cover.place)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-45 grayscale" />
      <Icon3D name="lock" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl drop-shadow-lg" />
    </span>
    <span className="flex flex-1 flex-col p-5">
      <span className="text-xs font-black text-slate-600">{t.mission} {number}</span>
      <span className="mt-1 text-xl font-black leading-snug text-slate-600">{topicTexts[language][topic.id].title}</span>
      <span className="mt-auto pt-4 text-sm font-bold text-navy-800">{t.lockedAfter} {number - 1}</span>
    </span>
  </div>

  return <Link to={`/missions/${topic.id}`} className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_14px_28px_rgba(28,94,143,.16)] transition hover:-translate-y-1.5 focus:outline-none focus:ring-4 focus:ring-sky-300">
    <span aria-hidden="true" className="relative block aspect-video overflow-hidden bg-[linear-gradient(#a9dcff,#e6f6ff)]">
      <img src={storyImage(cover.place)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <img src={storyImage(cover.pose)} alt="" loading="lazy" className="absolute -bottom-2 left-1/2 h-[96%] -translate-x-1/2 drop-shadow-md" />
      <Icon3D name={topic.icon} className="absolute bottom-1 start-2 text-7xl drop-shadow-lg transition group-hover:scale-110" />
      <span className="absolute bottom-3 end-3 grid h-12 w-12 place-items-center rounded-full bg-hero-red text-white shadow-lg"><svg viewBox="0 0 24 24" className="h-6 w-6 fill-current"><path d="M8 4.5v15l12-7.5z" /></svg></span>
      {isDone && <Icon3D name="medal" className="absolute end-2 top-2 text-5xl" />}
    </span>
    <span className="flex flex-1 flex-col p-5">
      <span className="text-xs font-black text-sky-700">{t.mission} {number}</span>
      <span className="mt-1 text-xl font-black leading-snug text-navy-950">{topicTexts[language][topic.id].title}</span>
      <span className="mt-auto flex flex-wrap gap-2 pt-4">
        <span className={step(hasStory)}>{hasStory && '✓ '}{t.story}</span>
        <span className={step(hasQuiz)}>{hasQuiz && '✓ '}{t.quiz}</span>
      </span>
    </span>
  </Link>
}
