import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { aboutTexts } from '../data/aboutTexts'

const button = 'rounded-2xl px-6 py-4 font-black transition hover:-translate-y-1'

export function ShareSite() {
  const { language, page } = useLanguage()
  const t = aboutTexts[language].share
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)
  const url = `${window.location.origin}/`

  // Si la personne ferme la fenêtre de partage, il n'y a rien à faire.
  const share = () => navigator.share({ title: page.common.siteName.join(' '), text: t.message, url }).catch(() => undefined)
  const copy = () => {
    if (!navigator.clipboard) return setResult('failed')
    navigator.clipboard.writeText(url).then(() => setResult('copied'), () => setResult('failed'))
  }

  return <div>
    <div className="flex flex-wrap justify-center gap-4">
      {'share' in navigator && <button type="button" onClick={share} className={`${button} bg-hero-red text-white shadow-[0_7px_0_#b51b21]`}>{t.button}</button>}
      <a href={`https://wa.me/?text=${encodeURIComponent(`${t.message}\n${url}`)}`} target="_blank" rel="noreferrer" className={`${button} bg-[#1f8f4e] text-white shadow-[0_7px_0_#13643a]`}>{t.whatsapp}</a>
      <button type="button" onClick={copy} className={`${button} bg-white text-navy-950 shadow-[0_7px_0_#c5d9ea]`}>{t.copy}</button>
    </div>
    <p role="status" className="mt-5 min-h-6 font-black text-navy-950">{result === 'copied' && t.copied}{result === 'failed' && <>{t.failed} <span dir="ltr" className="select-all">{url}</span></>}</p>
  </div>
}
