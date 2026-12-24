import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GuestNotice } from '../components/GuestNotice'
import { LineIcon } from '../components/LineIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { logOut } from '../data/account'
import { adultLessons, adultLessonTexts } from '../data/adult/lessons'
import { getAdultResults, getAdultScores, getCurrentAdultLesson, isAdultLessonOpen } from '../data/adult/progress'
import { adultPage, card, lightButton, mainButton } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'
import { refreshMember, useMember } from '../data/api'
import { isConnected, useHeroProfile } from '../data/user'

/** « Mon compte » pour les grands : leurs leçons et leurs scores, sans héros ni pièces. */
export function AdultAccountPage() {
  const { language, page, arrow } = useLanguage()
  const navigate = useNavigate()
  const member = useMember()
  useHeroProfile() // La page se met à jour à la connexion et à la déconnexion.
  useEffect(() => { void refreshMember() }, [])
  const { account: t, nav, home, live } = adultTexts[language]
  const lessonTexts = adultLessonTexts[language]
  const scores = getAdultScores()
  const { passed, perfect, answers, questions } = getAdultResults(scores)
  const next = getCurrentAdultLesson(scores)
  const isDone = passed === adultLessons.length
  const figures = [[t.passed, passed, adultLessons.length], [t.perfect, perfect, adultLessons.length], [t.answers, answers, questions]] as const
  const activities = [
    { to: '/cases', icon: 'speech', title: nav.cases, text: home.casesText },
    { to: '/live/create', icon: 'people', title: live.create, text: member ? t.premium[member.premium] : t.premium.none },
  ] as const

  return <section className={adultPage}><div className="mx-auto max-w-5xl">
    <header className="flex flex-wrap items-center gap-4 sm:gap-6">
      <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-navy-950 text-5xl text-white"><LineIcon name="person" /></span>
      <div className="min-w-0 flex-1">
        <h1 className="break-words text-3xl font-black text-navy-950 sm:text-4xl">{member?.name || nav.account}</h1>
        {member && <p className="mt-1 break-all font-bold text-navy-800"><bdi dir="ltr">{member.email}</bdi></p>}
      </div>
      {isConnected() && <button type="button" onClick={() => { logOut(); navigate('/adults') }} className={lightButton}>{page.account.logOut}</button>}
    </header>
    <GuestNotice className="mt-6" />

    <section className="mt-8 rounded-3xl bg-navy-950 p-5 text-white sm:p-8">
      <h2 className="text-2xl font-black">{t.progress}</h2>
      <dl className="mt-5 grid gap-3 sm:grid-cols-3">{figures.map(([label, value, total]) => <div key={label} className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-5 py-4 sm:flex-col-reverse sm:items-start sm:justify-end"><dt className="font-bold text-sky-100">{label}</dt><dd className="text-3xl font-black text-yellow-300"><bdi dir="ltr">{value} / {total}</bdi></dd></div>)}</dl>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg font-black">{isDone ? t.done : <>{home.chapter} {adultLessons.indexOf(next) + 1} : {lessonTexts[next.id].title}</>}</p>
        {!isDone && <Link to={`/adults/lessons/${next.id}`} className={mainButton}>{t.next} <span aria-hidden="true">{arrow}</span></Link>}
      </div>
    </section>

    <section className="mt-10">
      <h2 className="text-2xl font-black text-navy-950">{t.scores}</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">{adultLessons.map(({ id, icon }, position) => {
        const score = scores[id]
        const { title, quiz } = lessonTexts[id]
        const isOpen = isAdultLessonOpen(scores, position)
        const row = <><LineIcon name={isOpen ? icon : 'lock'} className="text-3xl" /><span className="flex-1 font-black leading-snug">{position + 1}. {title}</span>{score === undefined ? isOpen && <span className="text-sm font-black text-sky-700">{t.todo}</span> : <bdi dir="ltr" className="font-black text-green-700">{score} / {quiz.length}</bdi>}</>
        return <li key={id}>{isOpen
          ? <Link to={`/adults/quiz/${id}`} className="flex h-full items-center gap-4 rounded-2xl bg-white px-5 py-4 text-navy-950 shadow-[0_6px_16px_rgba(18,63,112,.08)] transition hover:bg-sky-100">{row}</Link>
          : <div className="flex h-full items-center gap-4 rounded-2xl bg-slate-200/70 px-5 py-4 text-slate-600">{row}</div>}</li>
      })}</ol>
    </section>

    <section className="mt-10">
      <h2 className="text-2xl font-black text-navy-950">{t.activity}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">{activities.map(({ to, icon, title, text }) => <Link key={to} to={to} className={`${card} flex items-center gap-4 transition hover:-translate-y-1`}><LineIcon name={icon} className="text-5xl text-navy-800" /><span className="flex-1"><strong className="block text-lg font-black text-navy-950">{title}</strong><span className="font-bold text-navy-800">{text}</span></span><span aria-hidden="true" className="text-xl font-black text-hero-red">{arrow}</span></Link>)}</div>
    </section>
  </div></section>
}
