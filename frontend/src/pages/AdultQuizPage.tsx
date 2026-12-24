import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AdultLocked } from '../components/AdultLocked'
import { GuestNotice } from '../components/GuestNotice'
import { LineIcon } from '../components/LineIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons, adultLessonTexts, findAdultLesson, type AdultLessonId } from '../data/adult/lessons'
import { getAdultScores, isAdultLessonOpen, saveAdultScore } from '../data/adult/progress'
import { adultPage, card, lightButton, mainButton } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'
import { shuffle } from '../data/quiz'
import { PlaceholderPage } from './PlaceholderPage'

const mixId = 'mix'
const mixCount = 10

/** Sans leçon, le quiz mélange les questions de toutes les leçons. */
function buildAdultRound(lessonId?: AdultLessonId) {
  const lessons = lessonId ? [lessonId] : adultLessons.map(({ id }) => id)
  const questions = lessons.flatMap((id) => adultLessonTexts.fr[id].quiz.map((_, index) => ({ id, index, order: shuffle([0, 1, 2]) })))
  return lessonId ? questions : shuffle(questions).slice(0, mixCount)
}

function Round({ lessonId, onRestart }: { lessonId?: AdultLessonId; onRestart: () => void }) {
  const { language, arrow, backArrow } = useLanguage()
  const t = adultTexts[language]
  const lessons = adultLessonTexts[language]
  const title = lessonId ? lessons[lessonId].title : t.quizzes.mixTitle
  const [round] = useState(() => buildAdultRound(lessonId))
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  if (current === round.length) {
    const position = adultLessons.findIndex(({ id }) => id === lessonId)
    const next = position < 0 ? undefined : adultLessons[position + 1]
    const isNextOpen = isAdultLessonOpen(getAdultScores(), position + 1)
    return <div className={`${card} mx-auto max-w-xl text-center`}>
      <LineIcon name={score === round.length ? 'trophy' : 'check'} className="mx-auto text-7xl text-navy-800" />
      <h1 className="mt-3 text-2xl font-black text-navy-950">{title}</h1>
      <p className="mt-2 text-xl font-black text-navy-800">{t.quiz.score} : <bdi dir="ltr" className="text-hero-red">{score} / {round.length}</bdi></p>
      {next && <div className="mt-5 rounded-2xl bg-[#fff3cd] p-4 font-black text-navy-950">{isNextOpen ? <><p>{t.lock.opened}</p><Link to={`/adults/lessons/${next.id}`} className="mt-2 inline-flex items-center gap-2 text-hero-red underline underline-offset-4"><LineIcon name={next.icon} className="text-3xl" />{lessons[next.id].title} {arrow}</Link></> : <p>{t.lock.retry}</p>}</div>}
      <GuestNotice className="mt-5" />
      <div className="mt-6 flex flex-wrap justify-center gap-4"><button type="button" onClick={onRestart} className={mainButton}>{t.quiz.again}</button>{lessonId && <Link to={`/adults/lessons/${lessonId}`} className={lightButton}>{t.quiz.review}</Link>}<Link to="/adults/quiz" className={lightButton}>{t.quizzes.back}</Link></div>
    </div>
  }

  const { id, index, order } = round[current]
  const item = lessons[id].quiz[index]
  const choose = (answer: number) => {
    setSelected(answer)
    if (answer === 0) setScore((value) => value + 1)
  }
  const goNext = () => {
    if (lessonId && current + 1 === round.length) saveAdultScore(lessonId, score)
    setCurrent((value) => value + 1)
    setSelected(null)
  }
  return <div className="mx-auto max-w-2xl">
    <Link to="/adults/quiz" className="font-black text-sky-800 hover:text-hero-red">{backArrow} {t.quizzes.back}</Link>
    <div className={`${card} mt-4`}>
      <p className="font-black text-sky-700">{lessons[id].title} · {t.quiz.question} <bdi dir="ltr">{current + 1} / {round.length}</bdi></p>
      <h1 className="mt-2 text-2xl font-black leading-snug text-navy-950">{item.question}</h1>
      <div className="mt-5 grid gap-3">{order.map((answer) => {
        const color = selected === null ? 'border-sky-200 bg-white hover:border-sky-500' : answer === 0 ? 'border-green-600 bg-green-50' : answer === selected ? 'border-red-600 bg-red-50' : 'border-sky-100 bg-white opacity-60'
        return <button key={answer} type="button" disabled={selected !== null} onClick={() => choose(answer)} className={`flex items-center justify-between gap-3 rounded-2xl border-[3px] p-4 text-start text-lg font-bold leading-snug text-navy-950 transition ${color}`}>{item.answers[answer]}{selected !== null && (answer === 0 || answer === selected) && <LineIcon name={answer === 0 ? 'check' : 'cross'} className={`text-3xl ${answer === 0 ? 'text-green-700' : 'text-red-700'}`} />}</button>
      })}</div>
      {selected !== null && <div role="status" className="mt-5 rounded-2xl bg-sky-50 p-4"><p className="text-lg font-black text-navy-950">{selected === 0 ? t.quiz.right : t.quiz.wrong}</p><p className="mt-1 font-bold leading-7 text-navy-800">{item.why}</p><button type="button" onClick={goNext} className={`${mainButton} mt-4`}>{current + 1 === round.length ? t.quiz.result : t.quiz.next} {arrow}</button></div>}
    </div>
  </div>
}

export function AdultQuizPage() {
  const { id = '' } = useParams()
  const [attempt, setAttempt] = useState(0)
  const lesson = findAdultLesson(id)
  if (!lesson && id !== mixId) return <PlaceholderPage name="notFound" />
  if (lesson && !isAdultLessonOpen(getAdultScores(), adultLessons.indexOf(lesson))) return <AdultLocked />
  return <section className={adultPage}><Round key={`${id}-${attempt}`} lessonId={lesson?.id} onRestart={() => setAttempt((value) => value + 1)} /></section>
}
