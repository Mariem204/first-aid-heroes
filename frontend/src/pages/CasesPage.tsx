import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CaseCard } from '../components/CaseCard'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessons, adultLessonTexts } from '../data/adult/lessons'
import type { Audience } from '../data/adult/bank'
import { adultPage, card, errorBox, field, mainButton } from '../data/adult/styles'
import { adultTexts, errorText, type AdultTexts } from '../data/adult/texts'
import { api, errorCode, useMember, type VisitorCase } from '../data/api'
import { topics, topicTexts } from '../data/topics'

type CaseTexts = AdultTexts['cases']
const emptyCase = { chapter: 'other', situation: '', reaction: '', anonymous: true }

function CaseForm({ audience, t, onSent }: { audience: Audience; t: CaseTexts; onSent: () => void }) {
  const { language } = useLanguage()
  const isKids = audience === 'kids'
  const chapters = isKids ? topics.map(({ id }) => [id, topicTexts[language][id].title]) : adultLessons.map(({ id }) => [id, adultLessonTexts[language][id].title])
  const [values, setValues] = useState(emptyCase)
  const [message, setMessage] = useState<'sent' | string>('')
  const [isBusy, setIsBusy] = useState(false)
  const send = async (event: FormEvent) => {
    event.preventDefault()
    setIsBusy(true)
    try {
      await api('POST', '/cases', { ...values, audience })
      setValues(emptyCase)
      setMessage('sent')
      onSent()
    } catch (problem) {
      setMessage(errorCode(problem))
    }
    setIsBusy(false)
  }
  return <form onSubmit={send} className="mt-4 space-y-4">
    <label className="block font-black text-navy-950">{t.chapter}<select value={values.chapter} onChange={(event) => setValues({ ...values, chapter: event.target.value })} className={field}><option value="other">{t.other}</option>{chapters.map(([id, title]) => <option key={id} value={id}>{title}</option>)}</select></label>
    <label className="block font-black text-navy-950">{t.situation}<textarea required minLength={10} maxLength={2000} rows={4} value={values.situation} onChange={(event) => setValues({ ...values, situation: event.target.value })} className={field} /></label>
    <label className="block font-black text-navy-950">{t.reaction}<textarea required minLength={3} maxLength={2000} rows={4} value={values.reaction} onChange={(event) => setValues({ ...values, reaction: event.target.value })} className={field} /></label>
    <p className="font-bold text-navy-800">{t.privacy}</p>
    {!isKids && <label className="flex items-center gap-3 font-black text-navy-950"><input type="checkbox" checked={values.anonymous} onChange={(event) => setValues({ ...values, anonymous: event.target.checked })} className="h-5 w-5 accent-hero-red" />{t.anonymous}</label>}
    {message && <p role="status" className={message === 'sent' ? 'rounded-2xl bg-green-50 px-4 py-3 font-bold text-green-900' : errorBox}>{message === 'sent' ? t.sent : errorText(language, message)}</p>}
    <button type="submit" disabled={isBusy} className={mainButton}>{t.send}</button>
  </form>
}

/** Les histoires des petits et les cas des grands ne sont jamais mélangés. */
export function CasesPage({ audience }: { audience: Audience }) {
  const { language } = useLanguage()
  const texts = adultTexts[language]
  const isKids = audience === 'kids'
  const t = isKids ? { ...texts.cases, ...texts.kidCases } : texts.cases
  const member = useMember()
  const [published, setPublished] = useState<VisitorCase[] | null>(null)
  const [mine, setMine] = useState<VisitorCase[]>([])
  const [error, setError] = useState('')
  const isMember = member !== null

  const loadMine = useCallback(() => { api<VisitorCase[]>('GET', `/cases/mine?audience=${audience}`).then(setMine, () => undefined) }, [audience])
  useEffect(() => { api<VisitorCase[]>('GET', `/cases?audience=${audience}`).then(setPublished, (problem) => setError(errorCode(problem))) }, [audience])
  useEffect(() => { if (isMember) loadMine() }, [isMember, loadMine])

  return <section className={adultPage}><div className="mx-auto max-w-3xl">
    {isKids && <Icon3D name="megaphone" className="text-8xl" />}
    <h1 className="text-3xl font-black text-navy-950 sm:text-5xl">{t.title}</h1>
    <p className="mt-3 text-lg font-bold leading-8 text-navy-800">{t.text}</p>
    <p className="mt-5 rounded-2xl bg-red-50 p-4 font-black leading-7 text-red-900 ring-2 ring-red-200">{t.urgent}</p>

    <section className={`${card} mt-6`}><h2 className="text-2xl font-black text-navy-950">{t.tell}</h2>{isMember ? <CaseForm audience={audience} t={t} onSent={loadMine} /> : <><p className="mb-4 mt-2 font-bold text-navy-800">{t.login}</p><Link to="/login" state={{ from: isKids ? '/stories' : '/cases' }} className={mainButton}>{texts.live.login}</Link></>}</section>

    {isMember && mine.length > 0 && <section className="mt-8"><h2 className="text-2xl font-black text-navy-950">{t.mine}</h2><div className="mt-4 space-y-5">{mine.map((item) => <CaseCard key={item.id} item={item} showStatus />)}</div></section>}
    <section className="mt-8"><h2 className="text-2xl font-black text-navy-950">{t.published}</h2>
      {error && <p role="alert" className={`${errorBox} mt-4`}>{errorText(language, error)}</p>}
      {published?.length === 0 && <p className={`${card} mt-4 font-bold text-navy-800`}>{t.empty}</p>}
      <div className="mt-4 space-y-5">{published?.map((item) => <CaseCard key={item.id} item={item} />)}</div>
    </section>
  </div></section>
}
