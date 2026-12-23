import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { HeroAvatar } from '../components/HeroAvatar'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { buildRound, dailyQuizId, quizPointsKey } from '../data/quiz'
import { topics, topicTexts } from '../data/topics'
import { awardQuizPoints } from '../data/user'
import { PlaceholderPage } from './PlaceholderPage'

const secondsPerQuestion = 30
const xpPerAnswer = 100
const styles = [
  { icon: '●', color: 'from-[#f45c5c] to-[#da3138]' },
  { icon: '▲', color: 'from-[#3c9ddd] to-[#2276c2]' },
  { icon: '■', color: 'from-[#f0a92e] to-[#d98412]' },
]

function QuizRound({ quizId, onRestart }: { quizId: string; onRestart: () => void }) {
  const { language, page, arrow, backArrow } = useLanguage()
  const t = page.game
  const [round] = useState(() => buildRound(quizId))
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [seconds, setSeconds] = useState(secondsPerQuestion)
  const [reward, setReward] = useState<ReturnType<typeof awardQuizPoints> | null>(null)

  const isFinished = current >= round.length
  const isAnswered = selected !== null || seconds === 0

  useEffect(() => {
    if (isAnswered || isFinished) return
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [seconds, isAnswered, isFinished])

  const choose = (answer: number) => {
    setSelected(answer)
    if (answer === 0) setScore((value) => value + 1)
  }
  const goNext = () => {
    if (current + 1 === round.length) setReward(awardQuizPoints(quizPointsKey(quizId), score * xpPerAnswer))
    setCurrent((value) => value + 1)
    setSelected(null)
    setSeconds(secondsPerQuestion)
  }

  const shell = 'min-h-[calc(100vh-72px)] bg-[radial-gradient(circle_at_50%_0%,#1c6cac_0%,#0c417e_43%,#061d42_100%)] px-4 py-7 sm:px-6 sm:py-10'

  if (isFinished) {
    const isPerfect = score === round.length
    return <section className={shell}><div className="mx-auto max-w-xl rounded-[32px] bg-white p-8 text-center shadow-2xl sm:p-10">
      <Icon3D name={isPerfect ? 'trophy' : 'star'} className="mx-auto text-9xl" />
      <h1 className="mt-4 text-3xl font-black text-navy-950 sm:text-4xl">{isPerfect ? t.perfect : t.finished}</h1>
      <p className="mt-4 text-lg font-bold text-navy-800">{t.score} <strong dir="ltr" className="text-2xl text-hero-red">{score} / {round.length}</strong></p>
      <p className="mt-1 font-black text-sky-700">{score > 0 && reward?.gained === 0 ? t.alreadyEarned : <><span dir="ltr">+{reward?.gained ?? 0}</span> {page.common.xp}</>}</p>
      {reward && reward.unlocked.length > 0 && <div className="mt-6 rounded-3xl bg-[linear-gradient(180deg,#e6f3ff,#ffe6f1)] p-5"><p className="text-xl font-black text-navy-950">{t.unlocked}</p><div className="mt-3 flex justify-center gap-4">{reward.unlocked.map((avatar) => <div key={avatar.id}><HeroAvatar avatarId={avatar.id} className="hero-pop !h-48" /><p className="mt-1 font-black text-navy-950">{avatar.name[language]}</p></div>)}</div><Link to="/create-hero" className="mt-4 inline-block font-black text-hero-red underline underline-offset-4">{t.pickHero} {arrow}</Link></div>}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button type="button" onClick={onRestart} className="rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21]">{t.again}</button>
        <Link to={quizId === dailyQuizId ? '/lessons' : `/lessons/${quizId}`} className="rounded-2xl bg-[#ffca28] px-6 py-4 font-black text-navy-950 shadow-[0_7px_0_#d79300]">{t.lesson}</Link>
      </div>
      <Link to="/quiz" className="mt-8 inline-block font-black text-sky-700">{backArrow} {t.back}</Link>
    </div></section>
  }

  const { topicId, index, order } = round[current]
  const topic = topics.find((item) => item.id === topicId) ?? topics[0]
  const text = topicTexts[language][topicId]
  const question = text.quiz[index]
  const isRight = selected === 0

  return <section className={shell}>
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between gap-3 text-white">
        <Link to="/quiz" className="rounded-xl bg-white/10 px-4 py-2 text-xs font-black transition hover:bg-white/20">{backArrow} {t.back}</Link>
        <div className="text-center"><p className="text-xs font-black text-sky-200">{t.question} <span dir="ltr">{current + 1} / {round.length}</span></p><div className="mt-2 h-2 w-32 overflow-hidden rounded-full bg-white/20 sm:w-48"><div className="h-full rounded-full bg-[#55d37b] transition-all" style={{ width: `${((current + 1) / round.length) * 100}%` }} /></div></div>
        <div className="rounded-xl bg-white px-3 py-2 text-sm font-black text-navy-900"><Icon3D name="star" className="inline-block align-middle text-xl" /> {score * xpPerAnswer} {page.common.xp}</div>
      </div>

      <article className="mt-6 rounded-[30px] bg-white p-5 shadow-[0_18px_45px_rgba(2,18,52,0.34)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-sm font-black text-sky-600">{text.title}</p><h1 className="mt-2 text-2xl font-black leading-tight text-navy-950 sm:text-3xl">{question.question}</h1></div>
          <div role="timer" aria-label={t.time} className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 border-[#ffdc69] bg-[#fff7c9] text-2xl font-black text-hero-red shadow-md">{seconds}</div>
        </div>
        <div aria-hidden="true" className={`mt-6 grid h-36 place-items-center rounded-[26px] bg-gradient-to-br text-9xl sm:h-44 ${topic.accent}`}><Icon3D name={topic.icon} /></div>
        <div className="mt-6 grid gap-3">
          {order.map((answer, slot) => {
            const showCorrect = isAnswered && answer === 0
            const resultClass = showCorrect ? 'ring-4 ring-[#34b86d]' : isAnswered ? 'opacity-55' : 'hover:-translate-y-0.5 hover:shadow-xl'
            return <button key={answer} type="button" onClick={() => choose(answer)} disabled={isAnswered} className={`rounded-2xl bg-gradient-to-br p-4 text-start text-white shadow-lg transition disabled:cursor-default ${styles[slot].color} ${resultClass}`}><span className="flex items-center gap-3"><span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/20 text-xl font-black">{styles[slot].icon}</span><span className="text-base font-black leading-snug">{question.answers[answer]}</span>{showCorrect && <Icon3D name="check" className="ms-auto shrink-0 text-3xl" />}{selected === answer && !isRight && <Icon3D name="cross" className="ms-auto shrink-0 text-3xl" />}</span></button>
          })}
        </div>
      </article>

      {isAnswered && <div role="status" className={`mt-5 rounded-2xl border p-5 text-center shadow-lg ${isRight ? 'border-green-200 bg-[#edfff3] text-[#12703e]' : 'border-yellow-200 bg-[#fff9df] text-[#725414]'}`}>
        <p className="flex items-center justify-center gap-2 text-xl font-black"><Icon3D name={isRight ? 'medal' : selected === null ? 'clock' : 'heart'} className="text-4xl" />{isRight ? <>{t.right} <span dir="ltr">+{xpPerAnswer}</span> {page.common.xp}</> : selected === null ? t.timeUp : t.wrong}</p>
        <p className="mt-2 font-bold leading-7">{question.why}</p>
        <button type="button" onClick={goNext} className="mt-4 rounded-2xl bg-hero-red px-7 py-3 font-black text-white shadow-[0_5px_0_#b51b21]">{current + 1 === round.length ? t.result : t.next} {arrow}</button>
      </div>}
    </div>
  </section>
}

export function QuizGamePage() {
  const { id = '' } = useParams()
  const [attempt, setAttempt] = useState(0)
  if (id !== dailyQuizId && !topics.some((topic) => topic.id === id)) return <PlaceholderPage name="notFound" />
  return <QuizRound key={`${id}-${attempt}`} quizId={id} onRestart={() => setAttempt((value) => value + 1)} />
}
