import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CaseCard } from '../components/CaseCard'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons, adultLessonTexts } from '../data/adult/lessons'
import { adultPage, card, errorBox, field, mainButton } from '../data/adult/styles'
import { adultTexts, errorText } from '../data/adult/texts'
import { api, errorCode, useMember, type VisitorCase } from '../data/api'

const emptyCase = { chapter: 'other', situation: '', reaction: '', anonymous: true }

function CaseForm({ onSent }: { onSent: () => void }) {
  const { language } = useLanguage()
  const t = adultTexts[language].cases
  const [values, setValues] = useState(emptyCase)
  const [message, setMessage] = useState<'sent' | string>('')
  const [isBusy, setIsBusy] = useState(false)
  const send = async (event: FormEvent) => {
    event.preventDefault()
    setIsBusy(true)
    try {
      await api('POST', '/cases', values)
      setValues(emptyCase)
      setMessage('sent')
      onSent()
    } catch (problem) {
      setMessage(errorCode(problem))
    }
    setIsBusy(false)
  }
  return <form onSubmit={send} className="mt-4 space-y-4">
    <label className="block font-black text-navy-950">{t.chapter}<select value={values.chapter} onChange={(event) => setValues({ ...values, chapter: event.target.value })} className={field}><option value="other">{t.other}</option>{adultLessons.map(({ id }) => <option key={id} value={id}>{adultLessonTexts[language][id].title}</option>)}</select></label>
    <label className="block font-black text-navy-950">{t.situation}<textarea required minLength={10} maxLength={2000} rows={4} value={values.situation} onChange={(event) => setValues({ ...values, situation: event.target.value })} className={field} /></label>
    <label className="block font-black text-navy-950">{t.reaction}<textarea required minLength={3} maxLength={2000} rows={4} value={values.reaction} onChange={(event) => setValues({ ...values, reaction: event.target.value })} className={field} /></label>
    <p className="font-bold text-navy-800">{t.privacy}</p>
    <label className="flex items-center gap-3 font-black text-navy-950"><input type="checkbox" checked={values.anonymous} onChange={(event) => setValues({ ...values, anonymous: event.target.checked })} className="h-5 w-5 accent-hero-red" />{t.anonymous}</label>
    {message && <p role="status" className={message === 'sent' ? 'rounded-2xl bg-green-50 px-4 py-3 font-bold text-green-900' : errorBox}>{message === 'sent' ? t.sent : errorText(language, message)}</p>}
    <button type="submit" disabled={isBusy} className={mainButton}>{t.send}</button>
  </form>
}

export function CasesPage() {
  const { language } = useLanguage()
  const texts = adultTexts[language]
  const t = texts.cases
  const member = useMember()
  const [published, setPublished] = useState<VisitorCase[] | null>(null)
  const [mine, setMine] = useState<VisitorCase[]>([])
  const [error, setError] = useState('')
  const isMember = member !== null

  const loadMine = () => { api<VisitorCase[]>('GET', '/cases/mine').then(setMine, () => undefined) }
  useEffect(() => { api<VisitorCase[]>('GET', '/cases').then(setPublished, (problem) => setError(errorCode(problem))) }, [])
  useEffect(() => { if (isMember) loadMine() }, [isMember])

  return <section className={adultPage}><div className="mx-auto max-w-3xl">
    <h1 className="text-3xl font-black text-navy-950 sm:text-5xl">{t.title}</h1>
    <p className="mt-3 text-lg font-bold leading-8 text-navy-800">{t.text}</p>
    <p className="mt-5 rounded-2xl bg-red-50 p-4 font-black leading-7 text-red-900 ring-2 ring-red-200">{t.urgent}</p>

    <section className={`${card} mt-6`}><h2 className="text-2xl font-black text-navy-950">{t.tell}</h2>{isMember ? <CaseForm onSent={loadMine} /> : <><p className="mb-4 mt-2 font-bold text-navy-800">{t.login}</p><Link to="/login" state={{ from: '/cases' }} className={mainButton}>{texts.live.login}</Link></>}</section>

    {isMember && mine.length > 0 && <section className="mt-8"><h2 className="text-2xl font-black text-navy-950">{t.mine}</h2><div className="mt-4 space-y-5">{mine.map((item) => <CaseCard key={item.id} item={item} showStatus />)}</div></section>}
    <section className="mt-8"><h2 className="text-2xl font-black text-navy-950">{t.published}</h2>
      {error && <p role="alert" className={`${errorBox} mt-4`}>{errorText(language, error)}</p>}
      {published?.length === 0 && <p className={`${card} mt-4 font-bold text-navy-800`}>{t.empty}</p>}
      <div className="mt-4 space-y-5">{published?.map((item) => <CaseCard key={item.id} item={item} />)}</div>
    </section>
  </div></section>
}
