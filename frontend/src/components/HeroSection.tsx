import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { PlaceholderIllustration } from './PlaceholderIllustration'
import { useLanguage } from '../contexts/LanguageContext'

const floatingItems = [
  ['🩹', 'left-[8%] top-[29%] -rotate-12'],
  ['♥', 'right-[9%] top-[27%] rotate-12'],
  ['✚', 'left-[18%] top-[53%] rotate-12'],
  ['★', 'right-[18%] top-[52%] -rotate-12'],
  ['🛡', 'right-[5%] bottom-[20%] rotate-12'],
] as const

export function HeroSection() {
  const { text } = useLanguage()
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!hero || reducedMotion.matches) return

    let animationFrame = 0
    const updateParallax = () => {
      if (animationFrame) return
      animationFrame = window.requestAnimationFrame(() => {
        const distance = Math.max(0, Math.min(window.innerHeight, -hero.getBoundingClientRect().top))
        hero.style.setProperty('--hero-copy-shift', `${Math.max(-72, distance * -0.12)}px`)
        hero.style.setProperty('--hero-copy-opacity', `${Math.max(0.58, 1 - distance / 900)}`)
        hero.style.setProperty('--hero-cloud-shift', `${Math.min(42, distance * 0.07)}px`)
        hero.style.setProperty('--hero-items-shift', `${Math.min(60, distance * 0.1)}px`)
        hero.style.setProperty('--hero-scene-shift', `${Math.min(86, distance * 0.14)}px`)
        animationFrame = 0
      })
    }

    updateParallax()
    window.addEventListener('scroll', updateParallax, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateParallax)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return <section ref={heroRef} className="hero-parallax relative isolate min-h-screen overflow-hidden bg-[linear-gradient(180deg,#dff5ff_0%,#bceaff_42%,#95cd98_43%,#70ae65_100%)]">
    <div className="hero-cloud hero-cloud-one hero-parallax-cloud" aria-hidden="true" />
    <div className="hero-cloud hero-cloud-two hero-parallax-cloud" aria-hidden="true" />
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {floatingItems.map(([icon, position]) => <span key={icon} className={`hero-parallax-items absolute hidden text-3xl text-white/80 drop-shadow-sm sm:block ${position}`}>{icon}</span>)}
      <div className="hero-parallax-sky absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-white/25 blur-3xl" />
      <div className="hero-parallax-sky absolute -right-28 top-1/4 h-72 w-72 rounded-full bg-sky-300/40 blur-3xl" />
    </div>

    <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-0 pt-36 sm:px-6 sm:pt-40 lg:px-8 lg:pt-36">
      <div className="hero-parallax-copy mx-auto max-w-3xl text-center">
        <p className="story-enter story-delay-1 inline-flex rounded-full border border-white/90 bg-white/80 px-4 py-2 text-[10px] font-black tracking-[0.14em] text-navy-800 shadow-sm sm:text-xs">{text.hero.badge}</p>
        <h1 className="story-enter story-delay-2 mt-5 text-4xl font-black leading-[0.98] tracking-[-0.055em] text-navy-950 sm:text-6xl lg:text-7xl">{text.hero.title}</h1>
        <p className="story-enter story-delay-3 mx-auto mt-5 max-w-xl text-base font-bold leading-7 text-navy-800 sm:text-lg">{text.hero.description}</p>
        <div className="story-enter story-delay-4 mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/create-hero" className="rounded-2xl bg-hero-red px-7 py-4 text-center text-sm font-black text-white shadow-[0_8px_0_#b51b21,0_12px_20px_rgba(184,35,37,0.24)] transition hover:-translate-y-0.5 hover:bg-red-700 active:translate-y-1 active:shadow-[0_3px_0_#b51b21]">{text.hero.start}</Link><Link to="/quiz" className="rounded-2xl border-2 border-white bg-white/80 px-7 py-4 text-center text-sm font-black text-navy-900 shadow-md transition hover:-translate-y-0.5 hover:bg-white">{text.hero.quiz}</Link></div>
      </div>
      <div className="hero-parallax-scene relative mt-8 flex min-h-[330px] flex-1 items-end sm:mt-10 sm:min-h-[390px] lg:min-h-[440px]">
        <div className="story-enter story-delay-4 w-full"><PlaceholderIllustration /></div>
      </div>
    </div>
  </section>
}
