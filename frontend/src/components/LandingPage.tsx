import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { coloringSheets } from '../data/coloring'
import type { IconName } from '../data/icons'
import { adultTexts } from '../data/adult/texts'
import { Coins } from './Coins'
import { ColoringSheetArt } from './ColoringSheetArt'
import { HeroAvatar } from './HeroAvatar'
import { HeroOrbit } from './HeroOrbit'
import { Icon3D } from './Icon3D'
import { ParallaxLayer } from './ParallaxLayer'

const learnCards: Array<[IconName, string]> = [
  ['bandage', 'from-sky-100 to-white'],
  ['lifebuoy', 'from-amber-100 to-white'],
  ['heart', 'from-pink-100 to-white'],
]

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <header className="relative z-10 mx-auto max-w-2xl text-center"><p className="text-xs font-black uppercase tracking-[.24em] text-sky-700">{eyebrow}</p><h2 className="mt-3 text-4xl font-black leading-[.98] tracking-tight text-navy-950 sm:text-6xl">{title}</h2><p className="mt-4 font-bold leading-7 text-navy-800">{text}</p></header>
}

export function LandingPage() {
  const { language, page, arrow } = useLanguage()
  const t = page.landing
  const stories = adultTexts[language].kidCases
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 640) return
    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax-speed]'))
    let frame = 0
    const update = () => {
      frame = 0
      const viewport = window.innerHeight
      layers.forEach((layer) => {
        const speed = Number(layer.dataset.parallaxSpeed ?? 0)
        const position = layer.getBoundingClientRect().top
        const shift = Math.max(-95, Math.min(95, ((viewport * .58 - position) / viewport) * speed * 130))
        layer.style.setProperty('--parallax-y', `${shift}px`)
      })
    }
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); window.cancelAnimationFrame(frame) }
  }, [])

  return <div className="landing-world overflow-hidden bg-[#eaf8ff]">
    <section className="relative isolate min-h-[calc(100vh-20px)] overflow-hidden bg-[linear-gradient(180deg,#139be8_0%,#72d2ff_47%,#bceaff_65%,#8bc971_66%,#5da95f_100%)] pb-[215px] pt-48 sm:pb-[360px] sm:pt-40 lg:pt-32 short:pb-[245px] short:pt-36 lg:short:pt-[6.75rem]">
      <ParallaxLayer speed={.18} className="absolute inset-x-0 top-8 h-56 opacity-75"><Icon3D name="cloud" className="absolute left-[5%] top-2 text-[9rem]" /><Icon3D name="cloud" className="absolute right-[10%] top-16 text-[7rem]" /><div className="absolute bottom-0 left-[-5%] h-28 w-[48%] rounded-[50%_50%_0_0] bg-sky-200/80" /><div className="absolute bottom-0 right-[-8%] h-40 w-[52%] rounded-[50%_50%_0_0] bg-sky-300/80" /></ParallaxLayer>
      <ParallaxLayer speed={.44} className="absolute inset-x-0 bottom-0 h-[46%]"><Icon3D name="station" className="absolute bottom-20 left-[4%] hidden text-[17rem] sm:block" /><div className="absolute bottom-20 right-[6%] text-[7rem] drop-shadow-lg sm:text-[12rem]"><Icon3D name="ambulance" /></div><Icon3D name="tree" className="absolute bottom-24 right-[27%] hidden text-[9rem] lg:block" /></ParallaxLayer>
      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8"><p className="inline-flex rounded-full border border-white/70 bg-white/75 px-4 py-2 text-[10px] font-black tracking-[.16em] text-navy-900 shadow-sm">{t.badge}</p><h1 className="mx-auto mt-5 max-w-4xl text-5xl font-black leading-[.92] tracking-[-.055em] text-white drop-shadow-[0_5px_0_rgba(9,59,123,.25)] sm:text-7xl short:text-6xl">{t.titleStart}<br /><span className="text-yellow-300">{t.titleHero}</span> {t.titleEnd}</h1><p className="mx-auto mt-5 max-w-xl font-bold leading-7 text-white/95">{t.description}</p><div className="mt-7 flex justify-center"><Link to="/missions" className="rounded-2xl bg-hero-red px-10 py-4 text-lg font-black text-white shadow-[0_8px_0_#b51b21] transition hover:-translate-y-1">{t.start}</Link></div></div>
      <ParallaxLayer speed={.2} className="absolute inset-x-0 bottom-0 z-40 flex justify-center sm:bottom-2"><HeroAvatar avatarId="hero-boy" className="origin-bottom scale-[.62] sm:scale-90 short:scale-[.62]" /><span className="absolute bottom-8 left-[10%] text-5xl sm:left-[29%] sm:text-8xl"><Icon3D name="flower" /></span><span className="absolute bottom-6 right-[10%] text-5xl sm:right-[29%] sm:text-8xl"><Icon3D name="bandage" /></span></ParallaxLayer>
      <ParallaxLayer speed={1} className="absolute inset-x-0 bottom-0 z-30 h-20 bg-[radial-gradient(ellipse_at_center,#aee368_0_34%,transparent_35%)]"><div className="absolute bottom-0 h-12 w-full bg-[#579f58]" /></ParallaxLayer>
    </section>

    <section id="world" className="relative overflow-hidden bg-[linear-gradient(180deg,#d2f3ff,#f7fcff)] px-5 py-24 sm:px-8"><ParallaxLayer speed={.4} className="pointer-events-none absolute left-[5%] top-20 text-6xl opacity-70"><Icon3D name="cloud" /></ParallaxLayer><ParallaxLayer speed={.7} className="pointer-events-none absolute right-[8%] top-36 text-5xl"><Icon3D name="heart" /></ParallaxLayer><SectionHeading {...t.world} /><HeroOrbit /></section>

    <section id="learn" className="relative bg-[linear-gradient(180deg,#f7fcff,#fff7db)] px-5 py-24 sm:px-8"><SectionHeading eyebrow={t.learn.eyebrow} title={t.learn.title} text={t.learn.text} /><div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">{learnCards.map(([icon, gradient], index) => <ParallaxLayer key={icon} speed={[.7, .35, .6][index]}><article className={`h-full rounded-[32px] bg-gradient-to-br ${gradient} p-7 shadow-[0_18px_30px_rgba(37,97,138,.14)] transition hover:-translate-y-2`}><span className="grid h-24 w-24 place-items-center rounded-3xl bg-white text-7xl shadow-sm"><Icon3D name={icon} /></span><h3 className="mt-7 text-2xl font-black text-navy-950">{t.learn.cards[index][0]}</h3><p className="mt-3 font-bold leading-6 text-navy-800">{t.learn.cards[index][1]}</p></article></ParallaxLayer>)}</div></section>

    <section id="play" className="relative overflow-hidden bg-[linear-gradient(135deg,#126ed0,#56c8f7_58%,#96dc79)] px-5 py-24 sm:px-8"><ParallaxLayer speed={.7} className="absolute end-[8%] bottom-8 rounded-2xl bg-white/90 px-4 py-3 text-sm font-black text-navy-950 shadow-xl"><Icon3D name="trophy" className="inline-block align-middle text-3xl" /> <span dir="ltr">+100</span> {page.common.xp}</ParallaxLayer><ParallaxLayer speed={.45} className="absolute end-[8%] top-36 hidden lg:block rounded-2xl bg-yellow-300 px-4 py-3 font-black text-navy-950 shadow-xl"><Icon3D name="star" className="inline-block align-middle text-3xl" /> {t.play.levelUp}</ParallaxLayer><div className="relative mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-2"><div><p className="text-xs font-black uppercase tracking-[.24em] text-sky-100">{t.play.eyebrow}</p><h2 className="mt-3 text-5xl font-black leading-[.98] text-white sm:text-6xl">{t.play.title}</h2><p className="mt-5 max-w-md font-bold leading-7 text-white/90">{t.play.text}</p><Link to="/quiz" className="mt-7 inline-flex rounded-2xl bg-yellow-300 px-7 py-4 font-black text-navy-950 shadow-[0_7px_0_#d79300] transition hover:-translate-y-1">{t.play.button}</Link></div><div className="relative mx-auto min-h-[330px] w-full max-w-md"><ParallaxLayer speed={.35} className="absolute left-1/2 top-4 -translate-x-1/2"><HeroAvatar avatarId="hero-boy" /></ParallaxLayer><ParallaxLayer speed={.9} className="absolute bottom-4 left-0 rounded-2xl bg-white px-4 py-3 font-black text-navy-950 shadow-xl"><Icon3D name="brain" className="inline-block align-middle text-3xl" /> {t.play.quizTime}</ParallaxLayer><ParallaxLayer speed={.72} className="absolute right-0 top-16 rounded-2xl bg-hero-red px-4 py-3 font-black text-white shadow-xl"><Icon3D name="kit" className="inline-block align-middle text-3xl" /> {t.play.rescue}</ParallaxLayer></div></div></section>

    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fff6d3,#ffe1d2)] px-5 py-24 sm:px-8"><SectionHeading eyebrow={t.create.eyebrow} title={t.create.title} text={t.create.text} /><div className="relative mx-auto mt-10 flex max-w-4xl items-center justify-center gap-1 sm:gap-8"><ParallaxLayer speed={.7} className="text-4xl sm:text-6xl"><Icon3D name="backpack" /><Icon3D name="stethoscope" className="mt-3" /></ParallaxLayer><HeroAvatar avatarId="hero-boy" className="scale-[.68] sm:scale-90" /><HeroAvatar avatarId="hero-girl" className="-ms-14 scale-[.68] sm:-ms-8 sm:scale-90" /><ParallaxLayer speed={.55} className="text-4xl sm:text-6xl"><Icon3D name="helmet-red" /><Icon3D name="medal" className="mt-3" /></ParallaxLayer></div><div className="relative z-10 mt-5 text-center"><Link to="/create-hero" className="inline-flex rounded-2xl bg-hero-red px-7 py-4 font-black text-white shadow-[0_7px_0_#b51b21] transition hover:-translate-y-1">{t.create.button}</Link></div></section>

    <section id="coloring" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffded9,#d9f6ff)] px-5 py-24 sm:px-8"><SectionHeading eyebrow={t.coloring.eyebrow} title={t.coloring.title} text={t.coloring.text} /><div className="relative mx-auto mt-12 flex max-w-5xl justify-center gap-3 sm:gap-8">{coloringSheets.slice(0, 3).map((sheet, index) => <ParallaxLayer speed={[.7, .25, .6][index]} key={sheet.id} className={`w-[28%] max-w-[210px] ${index === 1 ? '-mt-5' : 'mt-6'}`}><div className="rotate-[-3deg] bg-white p-2 shadow-[0_15px_25px_rgba(48,86,113,.22)] last:rotate-[3deg]"><div className="aspect-[300/424]"><ColoringSheetArt sheet={sheet} /></div></div><span className="mt-3 flex justify-center">{sheet.price === 0 ? <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-black text-green-700">{page.common.free}</span> : <Coins amount={sheet.price} className="rounded-full bg-yellow-200 px-3 py-0.5 text-sm" />}</span></ParallaxLayer>)}</div><div className="mt-10 text-center"><Link to="/coloring-books" className="inline-flex rounded-2xl bg-hero-red px-7 py-4 font-black text-white shadow-[0_7px_0_#b51b21] transition hover:-translate-y-1">{t.coloring.button}</Link></div></section>

    <section id="stories" className="bg-[#d9f6ff] px-5 py-16 sm:px-8"><div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-[36px] bg-white p-7 text-center shadow-[0_18px_30px_rgba(37,97,138,.14)] sm:flex-row sm:p-10 sm:text-start"><Icon3D name="megaphone" className="text-9xl" /><div><h2 className="text-3xl font-black leading-tight text-navy-950 sm:text-4xl">{stories.title}</h2><p className="mt-3 text-lg font-bold leading-8 text-navy-800">{stories.text}</p><Link to="/stories" className="mt-5 inline-flex rounded-2xl bg-hero-red px-7 py-4 font-black text-white shadow-[0_7px_0_#b51b21] transition hover:-translate-y-1">{stories.open} {arrow}</Link></div></div></section>

    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#d9f6ff,#eefbcf)] px-5 py-24 sm:px-8"><SectionHeading eyebrow={t.progress.eyebrow} title={t.progress.title} text={t.progress.text} /><div className="relative mx-auto mt-14 max-w-5xl"><div className="absolute left-[8%] right-[8%] top-11 h-3 rounded-full bg-sky-200" /><div className="relative grid grid-cols-4 gap-3 text-center">{(['star', 'trophy', 'heart', 'rocket'] as IconName[]).map((icon, index) => <ParallaxLayer speed={[.7,.45,.6,.3][index]} key={icon}><div className="mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-white bg-white text-6xl shadow-lg"><Icon3D name={icon} /></div><p className="mt-3 text-sm font-black text-navy-950">{t.progress.steps[index]}</p></ParallaxLayer>)}</div></div></section>

    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#3358b6,#5c77db_48%,#f58c6b)] px-5 py-24 text-center sm:px-8"><ParallaxLayer speed={.3} className="absolute inset-x-0 top-10 flex justify-around text-5xl opacity-75"><span><Icon3D name="star" /></span><span><Icon3D name="cloud" /></span><span><Icon3D name="heart" /></span><span><Icon3D name="flower" /></span></ParallaxLayer><div className="relative z-10 mx-auto max-w-3xl"><HeroAvatar avatarId="hero-girl" className="mx-auto scale-75" /><h2 className="mt-2 text-5xl font-black leading-[.98] text-white sm:text-6xl">{t.final.title}</h2><p className="mt-5 font-black text-yellow-200">{t.final.text}</p><Link to="/missions" className="mt-8 inline-flex rounded-2xl bg-yellow-300 px-8 py-4 font-black text-navy-950 shadow-[0_7px_0_#d79300] transition hover:-translate-y-1">{t.start} {arrow}</Link></div></section>
  </div>
}
