import { useLanguage } from '../contexts/LanguageContext'

const steps = [
  ['👀', "J’observe", 'Je regarde ce qu’il se passe et je reste calme.'],
  ['🧠', 'Je réfléchis', 'Je me souviens des bons réflexes.'],
  ['🆘', "J’appelle à l’aide", "Je demande l’aide d’un adulte quand il le faut."],
]

export function StorySection() {
  const { text } = useLanguage()
  return <section className="relative overflow-hidden bg-[linear-gradient(180deg,#70ae65_0%,#a6d581_18%,#eef9e8_100%)] px-4 py-20 sm:px-6 sm:py-28">
    <div className="absolute left-[7%] top-12 text-4xl opacity-35" aria-hidden="true">🌼</div><div className="absolute right-[7%] top-24 text-4xl opacity-35" aria-hidden="true">🩹</div>
    <div className="mx-auto max-w-6xl"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-black uppercase tracking-[0.2em] text-green-700">{text.story.eyebrow}</p><h2 className="mt-3 text-4xl font-black tracking-tight text-navy-950 sm:text-5xl">{text.story.title}</h2><p className="mt-4 text-base font-bold leading-7 text-navy-800">{text.story.description}</p></div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">{steps.map(([icon], index) => <article key={text.story.steps[index][0]} className="reveal-on-scroll relative rounded-[30px] bg-white/90 p-7 text-center shadow-[0_15px_30px_rgba(35,96,52,0.15)]"><span className="absolute -top-4 left-1/2 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full bg-navy-900 text-sm font-black text-white">{index + 1}</span><span className="mx-auto grid h-20 w-20 place-items-center rounded-[26px] bg-sky-100 text-4xl">{icon}</span><h3 className="mt-5 text-2xl font-black text-navy-950">{text.story.steps[index][0]}</h3><p className="mt-3 text-sm font-bold leading-6 text-navy-800">{text.story.steps[index][1]}</p></article>)}</div>
    </div>
  </section>
}
