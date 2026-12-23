import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { ColoringSheetArt } from '../components/ColoringSheetArt'
import { coloringSheets, type ColoringSheet } from '../data/coloring'

export function ColoringPage() {
  const { page } = useLanguage()
  const t = page.coloring
  const [searchParams] = useSearchParams()
  const [selected, setSelected] = useState<ColoringSheet | null>(() => coloringSheets.find((sheet) => sheet.id === searchParams.get('sheet') && sheet.access === 'free') ?? null)
  const [notice, setNotice] = useState('')
  const isAvailable = (sheet: ColoringSheet) => sheet.access === 'free'
  const buy = (sheet: ColoringSheet) => {
    setNotice(`${t.notice} ${t.titles[sheet.id]}`)
  }

  return <main className="min-h-[calc(100vh-72px)] bg-[radial-gradient(circle_at_15%_0%,#d8f6ff_0,transparent_29%),linear-gradient(180deg,#75cdfa_0%,#eaf8ff_42%,#f9fcff_100%)] px-4 py-9 sm:px-6 sm:py-12">
    <div className="mx-auto max-w-6xl">
      <header className="text-center"><p className="text-xs font-black uppercase tracking-[.24em] text-sky-800">First Aid Heroes</p><h1 className="mt-2 text-4xl font-black tracking-tight text-navy-950 sm:text-6xl">{t.title}</h1><p className="mx-auto mt-3 max-w-xl font-bold text-navy-800">{t.description}</p></header>
      {notice && <p role="status" className="mx-auto mt-6 max-w-md rounded-2xl bg-white px-5 py-3 text-center text-sm font-black text-navy-800 shadow">{notice}</p>}
      <section className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{coloringSheets.map((sheet) => { const available = isAvailable(sheet); return <article key={sheet.id} className="rounded-[28px] bg-white/85 p-4 shadow-[0_15px_30px_rgba(28,94,143,.16)] ring-1 ring-white"><button type="button" onClick={() => available ? setSelected(sheet) : undefined} className={`mx-auto block w-full max-w-[250px] rounded-md bg-white p-2 shadow-[0_8px_14px_rgba(13,58,94,.2)] transition ${available ? 'hover:-translate-y-1' : 'cursor-default'}`} aria-label={`${t.preview} ${t.titles[sheet.id]}`}><div className="aspect-[210/297]"><ColoringSheetArt sheet={sheet} /></div></button><h2 className="mt-4 text-center text-lg font-black text-navy-950">{t.titles[sheet.id]}</h2><div className="mt-3 flex items-center justify-between gap-3"><span className={`rounded-full px-3 py-1 text-xs font-black ${sheet.access === 'free' ? 'bg-green-100 text-green-700' : available ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-800'}`}>{sheet.access === 'free' ? page.common.free : page.common.price}</span>{available ? <button type="button" onClick={() => setSelected(sheet)} className="rounded-xl bg-hero-red px-4 py-2 text-sm font-black text-white shadow-[0_4px_0_#b51b21]">{t.print}</button> : <button type="button" onClick={() => buy(sheet)} className="rounded-xl bg-[#ffca28] px-4 py-2 text-sm font-black text-navy-950 shadow-[0_4px_0_#d79300]">{t.buy}</button>}</div></article> })}</section>
      {selected && <div className="fixed inset-0 z-50 grid place-items-center bg-navy-950/70 p-4"><section role="dialog" aria-modal="true" aria-label={t.dialog} className="no-print max-h-[94vh] w-full max-w-3xl overflow-auto rounded-[30px] bg-sky-50 p-5 shadow-2xl sm:p-8"><button type="button" onClick={() => setSelected(null)} className="float-end rounded-lg bg-white px-3 py-2 font-black text-navy-900">{t.close}</button><div className="clear-both grid gap-6 sm:grid-cols-[minmax(210px,300px)_1fr]"><div className="mx-auto w-full max-w-[300px] bg-white p-3 shadow-lg"><div className="aspect-[210/297]"><ColoringSheetArt sheet={selected} printable /></div></div><div className="self-center"><p className="text-xs font-black uppercase tracking-[.2em] text-sky-700">{t.sheet}</p><h2 className="mt-2 text-3xl font-black text-navy-950">{t.titles[selected.id]}</h2><p className="mt-3 font-bold text-navy-800">{t.ready}</p><button type="button" onClick={() => window.print()} className="mt-6 rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21]">{t.printPage}</button></div></div></section><section className="print-coloring-sheet hidden"><h1>{t.titles[selected.id]}</h1><ColoringSheetArt sheet={selected} printable /></section></div>}
    </div>
  </main>
}
