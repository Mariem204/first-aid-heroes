import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AreaIcon } from '../components/AreaIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { savePlayer } from '../data/adult/players'
import { adultPage, card, errorBox, field, mainButton } from '../data/adult/styles'
import { adultTexts, errorText } from '../data/adult/texts'
import { api, errorCode } from '../data/api'

export function LiveJoinPage() {
  const { language, arrow } = useLanguage()
  const t = adultTexts[language].live
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [code, setCode] = useState((params.get('code') ?? '').replace(/\D/g, '').slice(0, 6))
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const join = async (event: FormEvent) => {
    event.preventDefault()
    try {
      const { player } = await api<{ player: string }>('POST', `/games/${code}/join`, { name })
      savePlayer(code, player)
      navigate(`/live/${code}`)
    } catch (problem) {
      setError(errorCode(problem))
    }
  }

  return <section className={adultPage}><div className="mx-auto max-w-md">
    <div className={`${card} text-center`}>
      <AreaIcon kids="rocket" adults="people" className="mx-auto text-8xl" />
      <h1 className="mt-2 text-3xl font-black text-navy-950 sm:text-4xl">{t.title}</h1>
      <p className="mt-2 font-bold text-navy-800">{t.text}</p>
      <form onSubmit={join} className="mt-6 space-y-4 text-start">
        <label className="block font-black text-navy-950">{t.code}<input required dir="ltr" inputMode="numeric" autoComplete="off" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))} className={`${field} text-center text-3xl tracking-[.25em]`} /></label>
        <label className="block font-black text-navy-950">{t.name}<input required maxLength={20} autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} className={field} /><span className="mt-1 block text-sm font-bold text-navy-800">{t.nameHelp}</span></label>
        {error && <p role="alert" className={errorBox}>{errorText(language, error)}</p>}
        <button type="submit" className={`${mainButton} w-full text-lg`}>{t.join}</button>
      </form>
    </div>
    <Link to="/live/create" className={`${card} mt-5 flex items-center gap-4 transition hover:-translate-y-1`}><AreaIcon kids="crayon" adults="pencil" className="text-6xl" /><span className="flex-1"><strong className="flex flex-wrap items-center gap-2 text-lg font-black text-navy-950">{t.create}<span className="rounded-full bg-yellow-300 px-3 py-0.5 text-sm">{t.premium}</span></strong><span className="font-bold text-navy-800">{t.createText}</span></span><span aria-hidden="true" className="font-black text-hero-red">{arrow}</span></Link>
  </div></section>
}
