import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Coins } from '../components/Coins'
import { ColoringSheetArt } from '../components/ColoringSheetArt'
import { GuestNotice } from '../components/GuestNotice'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { coloringSheets, type ColoringSheet } from '../data/coloring'
import { buyItem, getCoins, ownsItem, useHeroProfile } from '../data/user'

const mats = ['bg-[#ffd9d2]', 'bg-[#ffe9a8]', 'bg-[#d5f1c9]', 'bg-[#e6dbff]', 'bg-[#ffd8ea]', 'bg-[#c9f0e8]']

export function ColoringPage() {
  const { page } = useLanguage()
  const t = page.coloring
  const { shop } = page
  const profile = useHeroProfile()
  const coins = getCoins(profile)
  const [searchParams] = useSearchParams()
  const [selected, setSelected] = useState<ColoringSheet | null>(() => coloringSheets.find((sheet) => sheet.id === searchParams.get('sheet')) ?? null)

  const isOpen = selected !== null && ownsItem(profile, selected.id)
  const missing = selected ? selected.price - coins : 0

  return <main className="min-h-[calc(100vh-72px)] bg-[linear-gradient(180deg,#fff1d6_0%,#fffaf0_45%,#ffeef0_100%)] px-4 py-9 sm:px-6 sm:py-12">
    <div className="mx-auto max-w-6xl">
      <header className="text-center"><Icon3D name="crayon" className="mx-auto text-8xl" /><h1 className="mt-3 text-4xl font-black tracking-tight text-navy-950 sm:text-6xl">{t.title}</h1><p className="mx-auto mt-3 max-w-xl text-lg font-bold text-navy-800">{t.description}</p><p className="mt-4 flex justify-center"><Coins amount={coins} className="rounded-full bg-yellow-200 px-5 py-1.5 text-xl" /></p></header>
      <GuestNotice className="mt-6" />
      <section className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {coloringSheets.map((sheet, index) => { const isOwned = ownsItem(profile, sheet.id); return <article key={sheet.id} className={`rounded-[32px] p-5 ${mats[index % mats.length]}`}>
          <button type="button" onClick={() => setSelected(sheet)} aria-label={`${t.preview} ${t.titles[sheet.id]}`} className="relative mx-auto block w-full max-w-[270px] rounded-xl bg-white p-1.5 shadow-[0_12px_22px_rgba(90,50,20,.18)] transition hover:-translate-y-1 hover:rotate-1"><span className={`block aspect-[300/424] ${isOwned ? '' : 'opacity-35'}`}><ColoringSheetArt sheet={sheet} /></span>{!isOwned && <Icon3D name="lock" className="absolute inset-0 m-auto text-8xl" />}</button>
          <div className="mt-4 flex items-center justify-between gap-3"><h2 className="text-lg font-black leading-tight text-navy-950">{t.titles[sheet.id]}</h2>{isOwned ? <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-black text-green-700">{sheet.price === 0 ? page.common.free : `✓ ${shop.owned}`}</span> : <Coins amount={sheet.price} className="shrink-0 rounded-full bg-yellow-200 px-3 py-0.5" />}</div>
          <button type="button" onClick={() => setSelected(sheet)} className="mt-3 w-full rounded-2xl bg-hero-red px-4 py-3 font-black text-white shadow-[0_5px_0_#b51b21] transition hover:-translate-y-0.5">{isOwned ? t.print : shop.buy}</button>
        </article> })}
      </section>
      {selected && <div className="fixed inset-0 z-50 grid place-items-center bg-navy-950/70 p-4"><section role="dialog" aria-modal="true" aria-label={t.dialog} className="no-print max-h-[94vh] w-full max-w-3xl overflow-auto rounded-[30px] bg-[#fff6e5] p-5 shadow-2xl sm:p-8"><button type="button" onClick={() => setSelected(null)} className="float-end rounded-lg bg-white px-3 py-2 font-black text-navy-900">{t.close}</button><div className="clear-both grid gap-6 sm:grid-cols-[minmax(210px,340px)_1fr]"><div className="mx-auto w-full max-w-[340px] rounded-xl bg-white p-2 shadow-lg"><div className="aspect-[300/424]"><ColoringSheetArt sheet={selected} /></div></div><div className="self-center text-center sm:text-start"><p className="font-black text-[#c2551d]">{t.sheet}</p><h2 className="mt-2 text-3xl font-black text-navy-950">{t.titles[selected.id]}</h2>{isOpen
        ? <><p className="mt-3 font-bold text-navy-800">{t.ready}</p><button type="button" onClick={() => window.print()} className="mt-6 rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21]">{t.printPage}</button></>
        : missing <= 0
          ? <button type="button" onClick={() => buyItem(selected.id)} className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21]">{shop.buy} <Coins amount={selected.price} className="rounded-full bg-yellow-200 px-3 py-0.5" /></button>
          : <><p className="mt-4 flex flex-wrap items-center justify-center gap-2 font-black text-navy-950 sm:justify-start">{shop.missing} <Coins amount={missing} /></p><Link to="/missions" className="mt-5 inline-flex rounded-2xl bg-[#ffca28] px-6 py-4 font-black text-navy-950 shadow-[0_7px_0_#d79300]">{shop.earn}</Link></>}</div></div></section>{isOpen && <section className="print-coloring-sheet hidden"><ColoringSheetArt sheet={selected} /></section>}</div>}
    </div>
  </main>
}
