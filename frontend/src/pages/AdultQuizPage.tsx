import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessonTexts, findAdultLesson, type AdultLessonId } from '../data/adult/lessons'
import { saveAdultScore } from '../data/adult/progress'
import { adultPage, card, lightButton, mainButton } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'
import { shuffle } from '../data/quiz'
import { PlaceholderPage } from './PlaceholderPage'

function Round({ lessonId, onRestart }: { lessonId: AdultLessonId; onRestart: () => void }) {
  const { language, arrow, backArrow } = useLanguage()
  const t = adultTexts[language]
  const { title, quiz } = adultLessonTexts[language][lessonId]
  const [orders] = useState(() => quiz.map(() => shuffle([0, 1, 2])))
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  if (current === quiz.length) return <div className={`${card} mx-auto max-w-xl text-center`}>
    <Icon3D name={score === quiz.length ? 'trophy' : 'medal'} className="mx-auto text-9xl" />
    <h1 className="mt-3 text-2xl font-black text-navy-950">{title}</h1>
    <p className="mt-2 text-xl font-black text-navy-800">{t.quiz.score} : <bdi dir="ltr" className="text-hero-red">{score} / {quiz.length}</bdi></p>
    <div className="mt-6 flex flex-wrap justify-center gap-4"><button type="button" onClick={onRestart} className={mainButton}>{t.quiz.again}</button><Link to={`/adults/${lessonId}`} className={lightButton}>{t.quiz.review}</Link><Link to="/adults" className={lightButton}>{t.lesson.back}</Link></div>
  </div>

  const item = quiz[current]
  const choose = (answer: number) => {
    setSelected(answer)
    if (answer === 0) setScore((value) => value + 1)
  }
  const goNext = () => {
    if (current + 1 === quiz.length) saveAdultScore(lessonId, score)
    setCurrent((value) => value + 1)
    setSelected(null)
  }
  return <div className="mx-auto max-w-2xl">
    <Link to={`/adults/${lessonId}`} className="font-black text-sky-800 hover:text-hero-red">{backArrow} {title}</Link>
    <div className={`${card} mt-4`}>
      <p className="font-black text-sky-700">{t.quiz.question} <bdi dir="ltr">{current + 1} / {quiz.length}</bdi></p>
      <h1 className="mt-2 text-2xl font-black leading-snug text-navy-950">{item.question}</h1>
      <div className="mt-5 grid gap-3">{orders[current].map((answer) => {
        const color = selected === null ? 'border-sky-200 bg-white hover:border-sky-500' : answer === 0 ? 'border-green-600 bg-green-50' : answer === selected ? 'border-red-600 bg-red-50' : 'border-sky-100 bg-white opacity-60'
        return <button key={answer} type="button" disabled={selected !== null} onClick={() => choose(answer)} className={`flex items-center justify-between gap-3 rounded-2xl border-[3px] p-4 text-start text-lg font-bold leading-snug text-navy-950 transition ${color}`}>{item.answers[answer]}{selected !== null && (answer === 0 || answer === selected) && <Icon3D name={answer === 0 ? 'check' : 'cross'} className="text-3xl" />}</button>
      })}</div>
      {selected !== null && <div role="status" className="mt-5 rounded-2xl bg-sky-50 p-4"><p className="text-lg font-black text-navy-950">{selected === 0 ? t.quiz.right : t.quiz.wrong}</p><p className="mt-1 font-bold leading-7 text-navy-800">{item.why}</p><button type="button" onClick={goNext} className={`${mainButton} mt-4`}>{current + 1 === quiz.length ? t.quiz.result : t.quiz.next} {arrow}</button></div>}
    </div>
  </div>
}

export function AdultQuizPage() {
  const { id = '' } = useParams()
  const [attempt, setAttempt] = useState(0)
  const lesson = findAdultLesson(id)
  if (!lesson) return <PlaceholderPage name="notFound" />
  return <section className={adultPage}><Round key={`${id}-${attempt}`} lessonId={lesson.id} onRestart={() => setAttempt((value) => value + 1)} /></section>
}
