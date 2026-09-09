import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const missions = [
  ['🩹', 'Petits bobos', 'Les gestes doux pour les petits accidents.', 'Terminée', 'bg-green-500'],
  ['🔥', 'Brûlures', 'Les premiers réflexes à connaître.', 'En cours', 'bg-hero-red'],
  ['🆘', "Appeler à l’aide", 'Savoir demander de l’aide au bon moment.', 'À venir', 'bg-sky-500'],
  ['♥', 'Gestes qui sauvent', 'Découvrir les grands réflexes des héros.', 'Verrouillée', 'bg-slate-400'],
  ['🏆', 'Mission du héros', 'Le défi final pour devenir un héros.', 'Verrouillée', 'bg-amber-500'],
]

export function MissionJourney() {
  const { text } = useLanguage()
  return <section className="relative overflow-hidden bg-[#f6fbff] px-4 py-20 sm:px-6 sm:py-28"><div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-sky-100 blur-3xl" />
    <div className="relative mx-auto max-w-5xl"><div className="text-center"><p className="text-xs font-black uppercase tracking-[0.2em] text-sky-600">{text.missions.eyebrow}</p><h2 className="mt-3 text-4xl font-black tracking-tight text-navy-950 sm:text-5xl">{text.missions.title}</h2><p className="mt-4 text-base font-bold text-navy-800">{text.missions.description}</p></div>
      <div className="relative mx-auto mt-14 max-w-3xl before:absolute before:bottom-8 before:left-7 before:top-8 before:w-2 before:rounded-full before:bg-[repeating-linear-gradient(180deg,#b9def2_0_14px,transparent_14px_27px)] sm:before:left-1/2 sm:before:-translate-x-1/2">{missions.map(([icon, , , , color], index) => <article key={text.missions.items[index][0]} className={`reveal-on-scroll relative mb-7 flex items-center gap-5 ${index % 2 === 0 ? 'sm:mr-auto sm:pr-12' : 'sm:ml-auto sm:flex-row-reverse sm:pl-12'} sm:w-[52%]`}><span className={`z-10 grid h-14 w-14 shrink-0 place-items-center rounded-[19px] ${color} text-2xl shadow-lg ring-4 ring-[#f6fbff]`}>{icon}</span><div className="flex-1 rounded-2xl bg-white p-5 shadow-[0_10px_25px_rgba(28,91,140,0.10)]"><div className="flex items-center justify-between gap-3"><h3 className="text-xl font-black text-navy-950">{text.missions.items[index][0]}</h3><span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-black text-navy-800">{text.missions.items[index][2]}</span></div><p className="mt-2 text-sm font-bold leading-5 text-navy-800">{text.missions.items[index][1]}</p></div></article>)}</div>
      <div className="text-center"><Link to="/missions" className="inline-flex rounded-2xl bg-navy-900 px-7 py-4 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-navy-800">{text.missions.button} →</Link></div>
    </div>
  </section>
}
