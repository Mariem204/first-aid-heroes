import { Link } from 'react-router-dom'
import { PlaceholderIllustration } from '../components/PlaceholderIllustration'

const benefits = [
  ['✚', 'Sûr & adapté', 'aux enfants'],
  ['★', 'Apprends en', "t'amusant"],
  ['🏆', 'Gagne des badges', 'et deviens un héros'],
  ['♥', 'Approuvé par', 'des experts'],
]

export function HomePage() {
  return <div className="bg-[#edf8ff] px-3 py-3 sm:px-5 lg:px-7 lg:py-5">
    <section className="mx-auto max-w-[1260px] overflow-hidden rounded-b-[18px] bg-white shadow-[0_9px_28px_rgba(25,88,137,0.13)]">
      <div className="grid lg:grid-cols-[0.94fr_1.06fr]">
        <div className="flex min-h-[330px] flex-col justify-center px-7 py-11 sm:min-h-[410px] sm:px-12 lg:px-14">
          <h1 className="max-w-md text-[34px] font-black leading-[1.02] tracking-[-0.045em] text-navy-950 sm:text-[48px]">Deviens un<br /><span className="text-[1.18em] text-hero-red">HÉR<span className="inline-grid h-[0.75em] w-[0.75em] translate-y-[-0.02em] place-items-center rounded-full bg-hero-red text-[0.68em] text-white">+</span>S</span><br />des Premiers Secours !</h1>
          <p className="mt-5 max-w-[350px] text-[13px] font-bold leading-6 text-navy-800 sm:text-sm">Apprends les bons gestes en t'amusant avec des histoires, des quiz et des activités créatives.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Link to="/create-hero" className="rounded-xl bg-hero-red px-5 py-3 text-center text-[11px] font-black text-white shadow-md shadow-red-200 transition hover:bg-red-700">Commencer l'aventure</Link><Link to="/missions" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-[11px] font-black text-navy-900 shadow-md ring-1 ring-slate-100 transition hover:bg-slate-50"><span className="grid h-5 w-5 place-items-center rounded-full bg-hero-red text-[9px] text-white">▶</span>Regarder la vidéo</Link></div>
        </div>
        <PlaceholderIllustration />
      </div>
      <div className="relative z-10 mx-4 -mt-1 grid gap-2 rounded-xl bg-white p-2 shadow-lg shadow-slate-400/15 sm:mx-7 sm:grid-cols-2 lg:-mt-14 lg:grid-cols-4">
        {benefits.map(([icon, title, subtitle], index) => <article key={title} className="flex items-center gap-3 rounded-lg px-3 py-3 text-navy-900 lg:border-r lg:border-slate-100 last:border-0"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-lg ${index === 0 ? 'bg-sky-100 text-hero-red' : index === 1 ? 'bg-amber-100 text-amber-500' : index === 2 ? 'bg-orange-100' : 'bg-red-100 text-hero-red'}`}>{icon}</span><p className="text-[10px] font-black leading-4">{title}<br />{subtitle}</p></article>)}
      </div>
    </section>
  </div>
}
