import { Link } from 'react-router-dom'
import { CreditedPhoto } from '../components/CreditedPhoto'
import { EmergencyNumbers } from '../components/EmergencyNumbers'
import { LineIcon } from '../components/LineIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { adultLessonTexts } from '../data/adult/lessons'
import { countPassedLessons, getAdultScores, getCurrentAdultLesson } from '../data/adult/progress'
import { card, lightButton, mainButton } from '../data/adult/styles'
import { adultTexts } from '../data/adult/texts'
import type { LineIconName } from '../data/adult/lineIcons'

const stepIcons: LineIconName[] = ['book', 'question', 'unlock']
const ruleIcons: LineIconName[] = ['shield', 'phone', 'kit']
const heading = 'text-center text-3xl font-black leading-tight text-navy-950 sm:text-5xl'

/** Accueil de l'espace adultes. */
export function AdultHomePage() {
  const { language, arrow } = useLanguage()
  const texts = adultTexts[language]
  const t = texts.landing
  const scores = getAdultScores()
  const current = getCurrentAdultLesson(scores)
  const startLabel = countPassedLessons(scores) > 0 ? adultLessonTexts[language][current.id].title : t.start
  const links = [['/live', 'people', texts.home.liveTitle, texts.home.liveText], ['/cases', 'speech', texts.home.casesTitle, texts.home.casesText]] as const

  return <div className="overflow-hidden bg-white">
    <section className="bg-[linear-gradient(160deg,#061d42,#103d75_60%,#1f6fb5)] px-5 pb-10 pt-52 text-white sm:px-8 sm:pt-44 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-center lg:self-center lg:text-start">
          <p className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-black text-sky-100">{t.badge}</p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">{t.title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg font-bold leading-8 text-sky-100 lg:mx-0">{t.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-4 lg:justify-start"><Link to={`/adults/lessons/${current.id}`} className={`${mainButton} text-lg`}>{startLabel} {arrow}</Link><Link to="/adults/quiz" className={`${lightButton} text-lg`}>{t.quiz}</Link></div>
        </div>
        <CreditedPhoto id="asleep" isDark className="mx-auto w-full max-w-lg" />
      </div>
      <div className="mx-auto mt-8 max-w-6xl"><h2 className="text-lg font-black">{t.numbers}</h2><EmergencyNumbers className="mt-3" /></div>
    </section>

    <section className="px-5 py-16 sm:px-8 sm:py-20"><h2 className={heading}>{t.howTitle}</h2>
      <ol className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">{t.steps.map(([title, text], index) => <li key={title} className="rounded-3xl bg-sky-50 p-6 text-center"><LineIcon name={stepIcons[index]} className="mx-auto text-6xl text-navy-800" /><h3 className="mt-3 text-2xl font-black text-navy-950">{index + 1}. {title}</h3><p className="mt-2 text-lg font-bold leading-7 text-navy-800">{text}</p></li>)}</ol>
    </section>

    <section className="bg-[#fff6d3] px-5 py-16 sm:px-8 sm:py-20"><h2 className={heading}>{t.rulesTitle}</h2>
      <ol className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">{t.rules.map(([title, text], index) => <li key={title} className={`${card} flex items-center gap-4 md:block`}><LineIcon name={ruleIcons[index]} className="text-6xl text-hero-red" /><div><h3 className="text-2xl font-black text-hero-red md:mt-3">{title}</h3><p className="mt-1 text-lg font-bold leading-7 text-navy-900">{text}</p></div></li>)}</ol>
    </section>

    <section className="bg-sky-50 px-5 py-16 sm:px-8 sm:py-20"><h2 className={heading}>{t.together}</h2>
      <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">{links.map(([to, icon, title, text]) => <Link key={to} to={to} className={`${card} flex items-center gap-5 transition hover:-translate-y-1`}><LineIcon name={icon} className="text-6xl text-navy-800" /><span className="flex-1"><strong className="block text-2xl font-black text-navy-950">{title}</strong><span className="mt-1 block text-lg font-bold leading-7 text-navy-800">{text}</span></span><span aria-hidden="true" className="text-xl font-black text-hero-red">{arrow}</span></Link>)}</div>
    </section>

    <section className="bg-navy-950 px-5 py-16 text-center sm:px-8 sm:py-20"><h2 className="text-3xl font-black text-white sm:text-5xl">{t.finalTitle}</h2><Link to="/adults/lessons" className={`${mainButton} mt-7 text-lg`}>{t.start} {arrow}</Link><p className="mx-auto mt-10 max-w-3xl text-sm font-bold leading-6 text-sky-100">{texts.home.source}</p></section>
  </div>
}
