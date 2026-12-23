import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { HeroAvatar } from '../components/HeroAvatar'
import { getHeroProfile, saveHeroProfile } from '../data/user'

type HeroId = 'hero-boy' | 'hero-girl'
const choices: Array<{ id: HeroId; label: 'boy' | 'girl'; emoji: string; color: string }> = [
  { id: 'hero-boy', label: 'boy', emoji: '🧑🏻‍🚒', color: '#2677df' },
  { id: 'hero-girl', label: 'girl', emoji: '👩🏻‍⚕️', color: '#f35ca4' },
]
const colors = ['#ef3d44', '#2677df', '#ffbd2e', '#36bb75', '#8d57dc']

export function CreateHeroPage() {
  const { page, arrow } = useLanguage()
  const t = page.createHero
  const navigate = useNavigate()
  const profile = getHeroProfile()
  const existingHero = choices.some((item) => item.id === profile.avatarId) ? profile.avatarId as HeroId : undefined
  const [selected, setSelected] = useState<HeroId | undefined>(existingHero)
  const [heroName, setHeroName] = useState(profile.heroName ?? '')
  const [color, setColor] = useState(profile.heroColor ?? '#ef3d44')
  const [step, setStep] = useState<'choose' | 'customize'>(existingHero ? 'customize' : 'choose')
  const validName = heroName.trim().length > 0
  const hero = choices.find((item) => item.id === selected)

  const continueToCustomize = () => {
    if (!selected || !validName) return
    saveHeroProfile({ ...profile, avatarId: selected, heroName: heroName.trim(), heroColor: color })
    setStep('customize')
  }
  const saveHero = () => {
    if (!selected || !validName) return
    saveHeroProfile({ ...profile, avatarId: selected, heroName: heroName.trim(), heroColor: color })
    navigate('/profile')
  }

  return <main className="min-h-[calc(100vh-72px)] overflow-hidden bg-[#082b73] px-4 py-8 text-white sm:px-6 sm:py-12">
    <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(45deg,transparent_49%,#8bb8ff_50%,transparent_51%),linear-gradient(-45deg,transparent_49%,#8bb8ff_50%,transparent_51%)] [background-size:34px_34px]" />
    <section className="relative mx-auto max-w-5xl text-center">
      <p className="text-xs font-black uppercase tracking-[.24em] text-sky-200">First Aid Heroes</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">{step === 'choose' ? t.choose : t.customize}</h1>
      {step === 'choose' ? <>
        <p className="mt-3 font-bold text-sky-100">{t.pick}</p>
        <div className="mx-auto mt-7 grid max-w-4xl items-center gap-5 md:grid-cols-[170px_1fr_170px]">
          {choices.map((choice) => <button key={choice.id} type="button" onClick={() => setSelected(choice.id)} aria-pressed={selected === choice.id} className={`order-2 rounded-[28px] border-4 p-3 text-center transition ${choice.id === 'hero-girl' ? 'md:order-3' : 'md:order-1'} ${selected === choice.id ? 'border-yellow-300 bg-white/20 shadow-[0_0_0_5px_rgba(255,213,51,.18)]' : 'border-white/40 bg-white/10 hover:-translate-y-1 hover:bg-white/20'}`}>
            <span className="grid aspect-square place-items-center rounded-2xl bg-white/90 text-6xl shadow-inner">{choice.emoji}</span><span className="mt-2 block font-black">{t[choice.label]}</span>
          </button>)}
          <div className="order-1 md:order-2"><HeroAvatar avatarId={selected} color={hero?.color ?? color} className="mx-auto" /><p className="mt-3 text-sm font-black text-yellow-200">{hero ? t[hero.label] : t.chooseOne}</p></div>
        </div>
        <div className="mx-auto mt-7 max-w-sm">
          <h2 className="text-2xl font-black leading-tight">{t.nameQuestion}</h2>
          <label className="mt-4 block rounded-[22px] border-2 border-white/70 bg-white p-1 text-start shadow-[0_10px_0_rgba(3,23,68,.28)] transition focus-within:-translate-y-1 focus-within:ring-4 focus-within:ring-yellow-300/65">
            <span className="sr-only">{t.nameLabel}</span><input value={heroName} onChange={(event) => setHeroName(event.target.value.slice(0, 16))} maxLength={16} placeholder={t.namePlaceholder} className="w-full rounded-[17px] bg-sky-50 px-5 py-4 text-center text-lg font-black text-navy-950 outline-none placeholder:text-sky-500" />
          </label>
          <p className="mt-2 text-xs font-black text-sky-200"><span dir="ltr">{heroName.length}/16</span></p>
        </div>
        <button type="button" onClick={continueToCustomize} disabled={!selected || !validName} className="mt-6 rounded-2xl bg-[#ffca28] px-8 py-4 text-base font-black text-navy-950 shadow-[0_7px_0_#d79300] transition enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40">{t.next} {arrow}</button>
      </> : <div className="mx-auto mt-8 max-w-xl rounded-[34px] border border-white/35 bg-white/12 p-6 shadow-2xl backdrop-blur sm:p-8"><HeroAvatar avatarId={selected} color={color} className="mx-auto" /><h2 className="mt-5 text-3xl font-black">{heroName || t.myHero}</h2><p className="mt-2 font-bold text-sky-100">{t.badgeText}</p><div className="mt-6 flex justify-center gap-3">{colors.map((item) => <button key={item} type="button" onClick={() => setColor(item)} aria-label={`${t.badgeColor} ${item}`} aria-pressed={color === item} className={`h-11 w-11 rounded-full border-4 border-white transition ${color === item ? 'scale-110 ring-4 ring-yellow-300' : 'hover:scale-105'}`} style={{ backgroundColor: item }} />)}</div><button type="button" onClick={saveHero} className="mt-8 rounded-2xl bg-[#ffca28] px-8 py-4 font-black text-navy-950 shadow-[0_7px_0_#d79300] transition hover:-translate-y-0.5">{t.save} ✓</button><button type="button" onClick={() => setStep('choose')} className="ms-4 font-black text-sky-100 underline underline-offset-4">{t.editName}</button></div>}
    </section>
  </main>
}
