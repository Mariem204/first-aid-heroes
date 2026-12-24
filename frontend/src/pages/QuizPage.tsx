import { Link } from 'react-router-dom'
import { adultTexts } from '../data/adult/texts'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { dailyQuizId } from '../data/quiz'
import { getQuizColor } from '../data/quizColors'
import { topics, topicTexts } from '../data/topics'
import { isMissionOpen, useHeroProfile } from '../data/user'

export function QuizPage() {
  const { language, page, arrow } = useLanguage()
  const profile = useHeroProfile()
  const { quizPoints } = profile
  const t = page.quiz

  return <section className="quiz-paper min-h-[calc(100vh-72px)] px-4 py-10 sm:px-6 sm:py-14">
    <div className="mx-auto max-w-6xl">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-black tracking-tight text-navy-950 sm:text-6xl">{t.title}</h1>
        <p className="mt-3 text-lg font-bold text-[#6b4a2f]">{t.description}</p>
      </header>

      <Link to={`/quiz/${dailyQuizId}`} className="group mt-9 flex flex-col items-center gap-5 rounded-[36px] border-[6px] border-white bg-[#ffc93c] p-6 text-center shadow-[0_10px_0_#e09a12] transition hover:-translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-hero-red sm:flex-row sm:p-8 sm:text-start">
        <Icon3D name="trophy" className="shrink-0 text-9xl transition group-hover:rotate-6 group-hover:scale-105" />
        <span className="flex-1"><span className="block text-sm font-black text-[#8a4b00]">{t.daily.eyebrow}</span><span className="mt-1 block text-3xl font-black text-navy-950 sm:text-5xl">{t.daily.title}</span><span className="mt-2 block text-lg font-bold text-[#5c3a00]">{t.daily.description}</span></span>
        <span className="shrink-0 rounded-2xl bg-hero-red px-7 py-4 text-xl font-black text-white shadow-[0_6px_0_#b51b21]"><span dir="ltr">+500</span> {page.common.xp}</span>
      </Link>

      <Link to="/live" className="mt-7 flex items-center justify-center gap-4 rounded-[28px] bg-white p-4 text-lg font-black text-navy-950 shadow-[0_8px_0_#9264d8] transition hover:-translate-y-1 sm:text-xl"><Icon3D name="rocket" className="shrink-0 text-6xl" />{adultTexts[language].live.kidsLink} {arrow}</Link>

      <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {topics.map((topic, index) => {
          const color = getQuizColor(index)
          const stars = Math.round((quizPoints[topic.id] ?? 0) / 100)
          if (!isMissionOpen(profile, index)) return <div key={topic.id} className="flex flex-col rounded-[30px] bg-white/70 p-3 text-center shadow-[0_8px_0_#e6d9bd]">
            <span className="grid h-32 place-items-center rounded-[22px] bg-[#eee6d6] text-7xl sm:h-40 sm:text-8xl"><Icon3D name="lock" /></span>
            <span className="mt-3 text-sm font-black text-slate-600">{t.quizLabel} {index + 1}</span>
            <span className="mt-1 text-base font-black leading-tight text-slate-600 sm:text-xl">{topicTexts[language][topic.id].title}</span>
            <span className="mt-auto pt-3 text-sm font-bold text-[#6b4a2f]">{page.mission.lockedAfter} {index}</span>
          </div>
          return <Link key={topic.id} to={`/quiz/${topic.id}`} style={{ boxShadow: `0 8px 0 ${color.strong}` }} className="group flex flex-col rounded-[30px] bg-white p-3 text-center transition hover:-translate-y-1.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-hero-red">
            <span className="grid h-32 place-items-center rounded-[22px] text-[5.5rem] sm:h-40 sm:text-[7rem]" style={{ background: color.soft }}><Icon3D name={topic.icon} className="transition group-hover:-rotate-6 group-hover:scale-110" /></span>
            <span className="mt-3 text-sm font-black" style={{ color: color.shade }}>{t.quizLabel} {index + 1}</span>
            <span className="mt-1 text-base font-black leading-tight text-navy-950 sm:text-xl">{topicTexts[language][topic.id].title}</span>
            <span role="img" aria-label={`${stars} / 3 ${t.stars}`} className="mt-auto flex justify-center gap-1 pt-3 text-3xl">{[0, 1, 2].map((star) => <Icon3D key={star} name="star" className={star < stars ? '' : 'opacity-25 grayscale'} />)}</span>
            <span className="mt-3 rounded-2xl py-2.5 font-black text-white" style={{ background: color.shade }}>{t.play} {arrow}</span>
          </Link>
        })}
      </div>
      <p className="mt-10 text-center font-bold text-[#6b4a2f]">{t.footer}</p>
    </div>
  </section>
}
