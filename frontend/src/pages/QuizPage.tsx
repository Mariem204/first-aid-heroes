import { Link } from 'react-router-dom'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import type { IconName } from '../data/icons'
import { dailyQuizId } from '../data/quiz'
import { topics, topicTexts } from '../data/topics'

function FloatingDecorations() {
  return <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <span className="absolute left-[7%] top-[12%] rotate-[-20deg] text-6xl opacity-60"><Icon3D name="bandage" /></span>
    <span className="absolute right-[8%] top-[16%] text-6xl opacity-60"><Icon3D name="heart" /></span>
    <span className="absolute left-[14%] top-[52%] rotate-12 text-5xl opacity-60"><Icon3D name="stethoscope" /></span>
    <span className="absolute right-[14%] top-[55%] rotate-12 text-5xl opacity-60"><Icon3D name="star" /></span>
    <span className="absolute bottom-[10%] left-[7%] text-6xl opacity-60"><Icon3D name="kit" /></span>
    <span className="absolute bottom-[14%] right-[7%] -rotate-12 text-6xl opacity-60"><Icon3D name="shield" /></span>
    <div className="absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl" />
    <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-red-400/10 blur-3xl" />
  </div>
}

export function QuizPage() {
  const { language, page, arrow } = useLanguage()
  const quizzes = [
    { id: dailyQuizId, icon: 'bolt' as IconName, xp: 500, accent: 'from-[#ff655c] via-[#ef3e3d] to-[#d71f37]', ...page.quiz.daily },
    ...topics.map((topic, index) => ({ id: topic.id as string, icon: topic.icon as IconName, xp: 300, accent: topic.accent, eyebrow: `${page.quiz.quizLabel} ${index + 1}`, title: topicTexts[language][topic.id].title, description: page.quiz.count })),
  ]

  return <section className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#1765a2_0%,#0d3e78_38%,#061d42_100%)] px-4 py-12 sm:px-6 sm:py-16">
    <FloatingDecorations />
    <div className="relative mx-auto max-w-6xl">
      <div className="mx-auto max-w-2xl text-center text-white">
        <Icon3D name="trophy" className="mx-auto text-8xl drop-shadow-xl" />
        <p className="mt-5 text-xs font-black uppercase tracking-[0.24em] text-sky-200">First Aid Heroes</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">{page.quiz.title}</h1>
        <p className="mt-3 text-base font-bold text-sky-100 sm:text-lg">{page.quiz.description}</p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((mission) => <Link key={mission.id} to={`/quiz/${mission.id}`} className={`group relative min-h-[255px] overflow-hidden rounded-[30px] bg-gradient-to-br ${mission.accent} p-6 text-white shadow-[0_18px_30px_rgba(2,18,52,0.32)] transition duration-200 hover:-translate-y-2 hover:scale-[1.015] hover:shadow-[0_26px_40px_rgba(2,18,52,0.48)] focus:outline-none focus:ring-4 focus:ring-white/60`}>
          <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/15" />
          <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-navy-950/10" />
          <span className="absolute end-5 top-5 rounded-full bg-yellow-300 px-3 py-1.5 text-xs font-black text-navy-950 shadow-sm"><span dir="ltr">+{mission.xp}</span> {page.common.xp}</span>
          <div className="relative grid h-20 w-20 place-items-center rounded-[26px] bg-white text-6xl shadow-lg transition duration-200 group-hover:scale-110"><Icon3D name={mission.icon} /></div>
          <div className="relative mt-5 max-w-[330px]"><p className="text-[10px] font-black tracking-[0.18em] text-white/75">{mission.eyebrow}</p><h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{mission.title}</h2><p className="mt-2 text-sm font-bold leading-5 text-white/90">{mission.description}</p></div>
          <span className="absolute bottom-5 end-5 grid h-10 w-10 place-items-center rounded-full bg-white text-lg font-black text-navy-900 transition duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{arrow}</span>
        </Link>)}
      </div>
      <p className="mt-8 text-center text-sm font-bold text-sky-200">{page.quiz.footer}</p>
    </div>
  </section>
}
