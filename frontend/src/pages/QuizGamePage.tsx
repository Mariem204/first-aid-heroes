import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { GuestNotice } from '../components/GuestNotice'
import { Icon3D } from '../components/Icon3D'
import { LockedMission } from '../components/LockedMission'
import { useLanguage } from '../contexts/LanguageContext'
import { getQuizColor } from '../data/quizColors'
import { buildRound, dailyQuizId, quizPointsKey } from '../data/quiz'
import { topics, topicTexts } from '../data/topics'
import { awardQuizPoints, getMissionProgress, isMissionOpen, useHeroProfile } from '../data/user'
import { isMusicOn, playQuizSong, saveMusicOn } from '../utils/quizSong'
import { PlaceholderPage } from './PlaceholderPage'

const secondsPerQuestion = 30
const xpPerAnswer = 100
const letters = { fr: ['A', 'B', 'C'], en: ['A', 'B', 'C'], ar: ['أ', 'ب', 'ج'] }

function MusicButton() {
  const { page } = useLanguage()
  const [isOn, setIsOn] = useState(isMusicOn)
  useEffect(() => (isOn ? playQuizSong() : undefined), [isOn])
  const toggle = () => {
    saveMusicOn(!isOn)
    setIsOn(!isOn)
  }
  const label = isOn ? page.game.musicOff : page.game.musicOn
  return <button type="button" onClick={toggle} aria-label={label} title={label} className="fixed bottom-4 start-4 z-20 grid h-16 w-16 place-items-center rounded-full bg-white shadow-[0_5px_0_#ecd3a6] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#8a56e8]">
    <Icon3D name="music" className={`text-5xl ${isOn ? 'quiz-music-on' : 'opacity-50 grayscale'}`} />
    {!isOn && <span aria-hidden="true" className="absolute h-1.5 w-14 -rotate-45 rounded-full bg-hero-red ring-2 ring-white" />}
  </button>
}

function QuizRound({ quizId, onRestart }: { quizId: string; onRestart: () => void }) {
  const { language, page, arrow, backArrow } = useLanguage()
  const t = page.game
  const [round] = useState(() => buildRound(quizId))
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [seconds, setSeconds] = useState(secondsPerQuestion)
  const [reward, setReward] = useState(0)
  const profile = useHeroProfile()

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

  const shell = 'quiz-paper min-h-[calc(100vh-72px)] px-4 py-7 sm:px-6 sm:py-10'

  if (isFinished) {
    const isPerfect = score === round.length
    const position = topics.findIndex((item) => item.id === quizId)
    const nextTopic = position < 0 ? undefined : topics[position + 1]
    const { hasStory, isDone } = getMissionProgress(profile, quizId)
    return <section className={shell}><div className="mx-auto max-w-xl rounded-[36px] bg-white p-8 text-center shadow-[0_10px_0_#ffc93c] sm:p-10">
      {isPerfect ? <Icon3D name="trophy" className="mx-auto text-9xl" /> : <div aria-hidden="true" className="flex justify-center gap-1 text-6xl">{round.map((_, index) => <Icon3D key={index} name="star" className={index < score ? '' : 'opacity-25 grayscale'} />)}</div>}
      <h1 className="mt-4 text-3xl font-black text-navy-950 sm:text-4xl">{isPerfect ? t.perfect : t.finished}</h1>
      <p className="mt-4 text-lg font-bold text-navy-800">{t.score} <strong dir="ltr" className="text-2xl text-hero-red">{score} / {round.length}</strong></p>
      <p className="mt-1 text-xl font-black text-[#2f7a33]">{score > 0 && reward === 0 ? t.alreadyEarned : <><span dir="ltr">+{reward}</span> {page.common.xp}</>}</p>
      {nextTopic && isDone && <div className="mt-6 rounded-3xl bg-[#fff1d6] p-5"><p className="text-xl font-black text-navy-950">{page.mission.opened}</p><Link to={`/missions/${nextTopic.id}`} className="mt-3 inline-flex items-center gap-2 font-black text-hero-red underline underline-offset-4"><Icon3D name={nextTopic.icon} className="text-4xl" />{topicTexts[language][nextTopic.id].title} {arrow}</Link></div>}
      {nextTopic && !hasStory && <p className="mt-6 rounded-3xl bg-[#fff1d6] p-5 font-black text-navy-950">{page.mission.watchToOpen}</p>}
      <p className="mt-5"><Link to="/create-hero" className="inline-flex items-center gap-2 font-black text-hero-red underline underline-offset-4"><Icon3D name="coin" className="text-3xl" />{page.shop.open} {arrow}</Link></p>
      <GuestNotice className="mt-6" />
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button type="button" onClick={onRestart} className="rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21]">{t.again}</button>
        <Link to={quizId === dailyQuizId ? '/missions' : `/missions/${quizId}`} className="rounded-2xl bg-[#ffca28] px-6 py-4 font-black text-navy-950 shadow-[0_7px_0_#d79300]">{t.lesson}</Link>
      </div>
      <Link to="/quiz" className="mt-8 inline-block font-black text-[#8a4b00]">{backArrow} {t.back}</Link>
    </div></section>
  }

  const { topicId, index, order } = round[current]
  const position = topics.findIndex((item) => item.id === topicId)
  const topic = topics[position]
  const color = getQuizColor(position)
  const text = topicTexts[language][topicId]
  const question = text.quiz[index]
  const isRight = selected === 0

  return <section className={shell}>
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between gap-3">
        <Link to="/quiz" className="rounded-2xl bg-white px-4 py-2.5 text-sm font-black text-navy-950 shadow-[0_4px_0_#ecd3a6] transition hover:-translate-y-0.5">{backArrow} {t.back}</Link>
        <div className="flex gap-2" role="img" aria-label={`${t.question} ${current + 1} / ${round.length}`}>{round.map((_, index) => <span key={index} className={`h-3.5 rounded-full transition-all ${index === current ? 'w-9' : 'w-3.5'}`} style={{ background: index <= current ? color.strong : '#ecd3a6' }} />)}</div>
        <div className="rounded-2xl bg-white px-3 py-2 text-sm font-black text-navy-950 shadow-[0_4px_0_#ecd3a6]"><Icon3D name="coin" className="inline-block align-middle text-xl" /> {score * xpPerAnswer} {page.common.xp}</div>
      </div>

      <article className="mt-6 overflow-hidden rounded-[36px] bg-white" style={{ boxShadow: `0 10px 0 ${color.strong}` }}>
        <div className="relative grid h-44 place-items-center sm:h-52" style={{ background: color.soft }}>
          <Icon3D name={topic.icon} className="text-[9rem] sm:text-[11rem]" />
          <div role="timer" aria-label={t.time} className="absolute end-4 top-4 grid h-16 w-16 place-items-center rounded-full p-1.5" style={{ background: `conic-gradient(${seconds > 10 ? color.strong : '#e9251b'} ${(seconds / secondsPerQuestion) * 360}deg, #ffffff 0deg)` }}><span className="grid h-full w-full place-items-center rounded-full bg-white text-xl font-black text-navy-950">{seconds}</span></div>
        </div>
        <div className="p-5 sm:p-8">
          <p className="text-center font-black" style={{ color: color.shade }}>{text.title}</p>
          <h1 className="mt-2 text-center text-2xl font-black leading-tight text-navy-950 sm:text-3xl">{question.question}</h1>
          <div className="mt-6 grid gap-4">
            {order.map((answer, slot) => {
              const showCorrect = isAnswered && answer === 0
              const showWrong = isAnswered && selected === answer && !isRight
              const result = showCorrect ? 'border-[#34a853] bg-[#e4f9e6]' : showWrong ? 'border-[#e9251b] bg-[#ffe8e4]' : isAnswered ? 'border-[#f1e3c8] bg-white opacity-60' : 'border-[#f1e3c8] bg-[#fffaf0] shadow-[0_5px_0_#f1e3c8] hover:-translate-y-0.5 hover:border-[#ffc93c] active:translate-y-1 active:shadow-none'
              return <button key={answer} type="button" onClick={() => choose(answer)} disabled={isAnswered} className={`flex items-center gap-4 rounded-3xl border-[3px] p-3.5 text-start transition disabled:cursor-default ${result}`}><span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl font-black text-white" style={{ background: color.shade }}>{letters[language][slot]}</span><span className="text-lg font-extrabold leading-snug text-navy-950">{question.answers[answer]}</span>{showCorrect && <Icon3D name="check" className="ms-auto shrink-0 text-4xl" />}{showWrong && <Icon3D name="cross" className="ms-auto shrink-0 text-4xl" />}</button>
            })}
          </div>
        </div>
      </article>

      {isAnswered && <div role="status" className={`mt-8 rounded-[30px] border-4 p-5 text-center ${isRight ? 'border-green-200 bg-[#edfff3] text-[#12703e]' : 'border-yellow-200 bg-[#fff9df] text-[#725414]'}`}>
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
  const profile = useHeroProfile()
  if (id !== dailyQuizId && !topics.some((topic) => topic.id === id)) return <PlaceholderPage name="notFound" />
  if (!isMissionOpen(profile, topics.findIndex((topic) => topic.id === id))) return <LockedMission />
  return <>
    <QuizRound key={`${id}-${attempt}`} quizId={id} onRestart={() => setAttempt((value) => value + 1)} />
    <MusicButton />
  </>
}
