import { useCallback, useEffect, useState } from 'react'
import { CaseCard } from '../components/CaseCard'
import { useLanguage } from '../contexts/LanguageContext'
import { adultPage, card, errorBox, field, lightButton, mainButton } from '../data/adult/styles'
import { adultTexts, errorText } from '../data/adult/texts'
import { api, errorCode, useMember, type Member, type VisitorCase } from '../data/api'

type Row = Pick<Member, 'name' | 'email' | 'premium'> & { id: number }
type AdminData = { cases: VisitorCase[]; members: Row[] }
type Run = (action: () => Promise<unknown>) => Promise<boolean>

function CaseEditor({ item, run }: { item: VisitorCase; run: Run }) {
  const { language } = useLanguage()
  const t = adultTexts[language].admin
  const [reply, setReply] = useState(item.reply)
  const [isSaved, setIsSaved] = useState(false)
  const save = async (status: VisitorCase['status']) => setIsSaved(await run(() => api('PATCH', `/admin/cases/${item.id}`, { status, reply })))
  return <CaseCard item={item} showStatus showReply={false}>
    <p className="mt-4 w-fit rounded-full bg-navy-950 px-3 py-1 text-sm font-black text-white">{t[item.audience]}</p>
    <label className="mt-5 block font-black text-navy-950">{t.reply}<textarea rows={4} maxLength={3000} value={reply} onChange={(event) => { setReply(event.target.value); setIsSaved(false) }} className={field} /></label>
    <div className="mt-4 flex flex-wrap items-center gap-3"><button type="button" onClick={() => void save('published')} className={mainButton}>{t.publish}</button><button type="button" onClick={() => void save('hidden')} className={lightButton}>{t.hide}</button><button type="button" onClick={() => { if (window.confirm(t.deleteAsk)) void run(() => api('DELETE', `/admin/cases/${item.id}`)) }} className="font-black text-red-700 underline underline-offset-4">{t.delete}</button>{isSaved && <span role="status" className="font-black text-green-800">{t.saved}</span>}</div>
  </CaseCard>
}

function AdminPanel() {
  const { language } = useLanguage()
  const t = adultTexts[language].admin
  const [data, setData] = useState<AdminData>({ cases: [], members: [] })
  const [error, setError] = useState('')
  const load = useCallback(async () => setData(await api<AdminData>('GET', '/admin')), [])
  useEffect(() => { api<AdminData>('GET', '/admin').then(setData, (problem) => setError(errorCode(problem))) }, [])
  const run: Run = async (action) => {
    try {
      await action()
      await load()
      setError('')
      return true
    } catch (problem) {
      setError(errorCode(problem))
      return false
    }
  }
  return <div className="mx-auto max-w-4xl">
    <h1 className="text-3xl font-black text-navy-950 sm:text-5xl">{t.title}</h1>
    {error && <p role="alert" className={`${errorBox} mt-4`}>{errorText(language, error)}</p>}
    <h2 className="mt-8 text-2xl font-black text-navy-950">{t.cases} ({data.cases.length})</h2>
    {data.cases.length === 0 && <p className={`${card} mt-4 font-bold text-navy-800`}>{t.noCases}</p>}
    <div className="mt-4 space-y-5">{data.cases.map((item) => <CaseEditor key={item.id} item={item} run={run} />)}</div>
    <h2 className="mt-10 text-2xl font-black text-navy-950">{t.members} ({data.members.length})</h2>
    <ul className={`${card} mt-4 divide-y divide-sky-100`}>{data.members.length === 0 && <li className="font-bold text-navy-800">{t.noMembers}</li>}{data.members.map((row) => <li key={row.id} className="flex flex-wrap items-center gap-3 py-3"><span className="min-w-0 flex-1 font-black text-navy-950">{row.name}<bdi className="block break-all text-sm font-bold text-navy-800">{row.email}</bdi></span>{row.premium === 'requested' && <span className="rounded-full bg-yellow-200 px-3 py-1 text-sm font-black text-navy-950">{t.requested}</span>}<button type="button" onClick={() => void run(() => api('PATCH', `/admin/members/${row.id}`, { premium: row.premium !== 'active' }))} className={lightButton}>{row.premium === 'active' ? t.deactivate : t.activate}</button></li>)}</ul>
  </div>
}

export function AdminPage() {
  const { language } = useLanguage()
  const member = useMember()
  return <section className={adultPage}>{member?.role === 'admin' ? <AdminPanel /> : <p className={`${card} mx-auto max-w-xl text-center font-black text-navy-950`}>{adultTexts[language].admin.forbidden}</p>}</section>
}
