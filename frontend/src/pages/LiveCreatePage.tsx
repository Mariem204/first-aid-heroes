import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AreaIcon } from '../components/AreaIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { questionBank, type Audience, type BankQuestion } from '../data/adult/bank'
import { forgetPlayer } from '../data/adult/players'
import { adultPage, card, errorBox, field, lightButton, mainButton } from '../data/adult/styles'
import { adultTexts, errorText } from '../data/adult/texts'
import { api, errorCode, isPremium, refreshMember, requestPremium, useMember } from '../data/api'
import { shuffle } from '../data/quiz'

type SavedQuiz = { id: number; title: string; count: number }
const maxQuestions = 30

function PremiumGate() {
  const { language } = useLanguage()
  const t = adultTexts[language].live
  const member = useMember()
  const [error, setError] = useState('')
  return <div className={`${card} mx-auto max-w-xl text-center`}>
    <AreaIcon kids="lock" adults="lock" className="mx-auto text-8xl" />
    <h1 className="mt-3 text-2xl font-black text-navy-950 sm:text-3xl">{t.premiumTitle}</h1>
    <p className="mt-3 font-bold leading-7 text-navy-800">{t.premiumText}</p>
    <div className="mt-6">
      {!member && <><p className="mb-4 font-bold text-navy-800">{t.loginText}</p><Link to="/login" state={{ from: '/live/create' }} className={mainButton}>{t.login}</Link></>}
      {member?.premium === 'none' && <button type="button" onClick={() => requestPremium().catch((problem) => setError(errorCode(problem)))} className={mainButton}>{t.premiumAsk}</button>}
      {member?.premium === 'requested' && <><p role="status" className="mb-4 rounded-2xl bg-green-50 p-4 font-black text-green-800">{t.premiumWait}</p><button type="button" onClick={() => void refreshMember()} className={lightButton}>{t.refresh}</button></>}
      {error && <p role="alert" className={`${errorBox} mt-4`}>{errorText(language, error)}</p>}
    </div>
  </div>
}

function OwnQuestion({ onAdd, isFull }: { onAdd: (question: BankQuestion) => void; isFull: boolean }) {
  const { language } = useLanguage()
  const t = adultTexts[language].live
  const [values, setValues] = useState(['', '', '', ''])
  const labels = [t.ownQuestion, t.ownRight, `${t.ownWrong} 1`, `${t.ownWrong} 2`]
  const add = (event: FormEvent) => {
    event.preventDefault()
    const same = (value: string) => ({ fr: value.trim(), en: value.trim(), ar: value.trim() })
    onAdd({ id: crypto.randomUUID(), question: same(values[0]), answers: values.slice(1).map(same), why: same('') })
    setValues(['', '', '', ''])
  }
  return <details className={card}><summary className="cursor-pointer text-lg font-black text-navy-950">{t.own}</summary><form onSubmit={add} className="mt-4 grid gap-3 sm:grid-cols-2">
    {labels.map((label, index) => <label key={label} className={`font-black text-navy-950 ${index === 0 ? 'sm:col-span-2' : ''}`}>{label}<input required pattern=".*\S.*" maxLength={index === 0 ? 300 : 200} value={values[index]} onChange={(event) => setValues(values.map((value, slot) => (slot === index ? event.target.value : value)))} className={field} /></label>)}
    <button type="submit" disabled={isFull} className={`${lightButton} self-end`}>{t.add}</button>
  </form></details>
}

function Builder() {
  const { language } = useLanguage()
  const t = adultTexts[language].live
  const navigate = useNavigate()
  const [title, setTitle] = useState(t.defaultTitle)
  const [audience, setAudience] = useState<Audience>('adults')
  const [selected, setSelected] = useState<BankQuestion[]>([])
  const [saved, setSaved] = useState<SavedQuiz[]>([])
  const [error, setError] = useState('')
  const [isBusy, setIsBusy] = useState(false)
  const isFull = selected.length >= maxQuestions

  useEffect(() => { api<SavedQuiz[]>('GET', '/quizzes').then(setSaved, (problem) => setError(errorCode(problem))) }, [])

  const run = async (action: () => Promise<void>) => {
    setIsBusy(true)
    setError('')
    await action().catch((problem) => setError(errorCode(problem)))
    setIsBusy(false)
  }
  const launch = async (quizId: number) => {
    const { code } = await api<{ code: string }>('POST', '/games', { quizId })
    forgetPlayer(code)
    navigate(`/live/${code}`)
  }
  const save = () => run(async () => {
    const questions = selected.map(({ question, answers, why }) => ({ question, answers, why }))
    const { id } = await api<{ id: number }>('POST', '/quizzes', { title, questions })
    await launch(id)
  })
  const remove = (id: number) => {
    if (!window.confirm(t.deleteAsk)) return
    void run(async () => {
      await api('DELETE', `/quizzes/${id}`)
      setSaved((list) => list.filter((quiz) => quiz.id !== id))
    })
  }
  const toggle = (question: BankQuestion) => setSelected((list) => (list.some(({ id }) => id === question.id) ? list.filter(({ id }) => id !== question.id) : list.length < maxQuestions ? [...list, question] : list))

  return <div className="mx-auto max-w-4xl space-y-5">
    <header><h1 className="text-3xl font-black text-navy-950 sm:text-5xl">{t.create}</h1><p className="mt-2 text-lg font-bold text-navy-800">{t.createText} {t.timer}.</p></header>
    {saved.length > 0 && <section className={card}><h2 className="text-xl font-black text-navy-950">{t.myQuizzes}</h2><ul className="mt-3 divide-y divide-sky-100">{saved.map((quiz) => <li key={quiz.id} className="flex flex-wrap items-center gap-3 py-3"><span className="flex-1 font-black text-navy-950">{quiz.title} <span className="font-bold text-navy-800">({quiz.count} {t.count})</span></span><button type="button" disabled={isBusy} onClick={() => run(() => launch(quiz.id))} className={lightButton}>{t.launch}</button><button type="button" disabled={isBusy} onClick={() => remove(quiz.id)} className="font-black text-red-700 underline underline-offset-4">{t.delete}</button></li>)}</ul></section>}

    <section className={card}><label className="block text-lg font-black text-navy-950">{t.quizTitle}<input maxLength={80} value={title} onChange={(event) => setTitle(event.target.value)} className={field} /></label></section>

    <section className={card}>
      <h2 className="text-xl font-black text-navy-950">{t.suggestions}</h2>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div role="group" className="flex rounded-2xl bg-sky-100 p-1">{(['adults', 'kids'] as const).map((item) => <button key={item} type="button" aria-pressed={audience === item} onClick={() => setAudience(item)} className={`rounded-xl px-5 py-2 font-black ${audience === item ? 'bg-navy-950 text-white' : 'text-navy-950'}`}>{t[item]}</button>)}</div>
        <button type="button" onClick={() => setSelected(shuffle(questionBank[audience].flatMap(({ questions }) => questions)).slice(0, 10))} className={lightButton}>{t.suggest}</button>
      </div>
      <div className="mt-5 space-y-2">{questionBank[audience].map((chapter) => {
        const chosen = chapter.questions.filter(({ id }) => selected.some((item) => item.id === id)).length
        return <details key={chapter.id} className="rounded-2xl bg-sky-50 px-4 py-3"><summary className="cursor-pointer font-black text-navy-950">{chapter.title[language]}{chosen > 0 && <span className="ms-2 rounded-full bg-hero-red px-2.5 py-0.5 text-sm text-white">{chosen}</span>}</summary><ul className="mt-2 space-y-1">{chapter.questions.map((item) => {
          const isChecked = selected.some(({ id }) => id === item.id)
          return <li key={item.id}><label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 font-bold leading-6 text-navy-950 hover:bg-white"><input type="checkbox" checked={isChecked} disabled={isFull && !isChecked} onChange={() => toggle(item)} className="mt-0.5 h-5 w-5 shrink-0 accent-hero-red" />{item.question[language]}</label></li>
        })}</ul></details>
      })}</div>
    </section>
    <OwnQuestion isFull={isFull} onAdd={toggle} />

    {selected.length > 0 && <section className={card}><h2 className="text-xl font-black text-navy-950">{selected.length} {t.selected}</h2>{isFull && <p className="font-bold text-navy-800">{t.limit}</p>}<ol className="mt-3 space-y-2">{selected.map((item, index) => <li key={item.id} className="flex items-start gap-3 font-bold leading-6 text-navy-950"><span className="font-black text-sky-700">{index + 1}.</span><span className="flex-1 break-words">{item.question[language]}</span><button type="button" onClick={() => toggle(item)} className="font-black text-red-700 underline underline-offset-4">{t.remove}</button></li>)}</ol></section>}
    <div className="sticky bottom-3 rounded-3xl bg-white p-4 text-center shadow-[0_8px_30px_rgba(18,63,112,.25)]">
      {error && <p role="alert" className={`${errorBox} mb-3`}>{errorText(language, error)}</p>}
      <button type="button" disabled={isBusy || selected.length === 0 || !title.trim()} onClick={save} className={`${mainButton} w-full sm:w-auto`}>{t.save} (<bdi>{selected.length}</bdi>)</button>
    </div>
  </div>
}

export function LiveCreatePage() {
  const member = useMember()
  useEffect(() => { void refreshMember() }, [])
  return <section className={adultPage}>{isPremium(member) ? <Builder /> : <PremiumGate />}</section>
}
