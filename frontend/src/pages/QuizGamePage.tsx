import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Answer = { id: string; label: string; icon: string; color: string; correct?: boolean }

const answers: Answer[] = [
  { id: 'clean', label: 'Nettoyer la petite plaie', icon: '●', color: 'from-[#f45c5c] to-[#da3138]', correct: true },
  { id: 'dirt', label: 'Mettre de la terre dessus', icon: '▲', color: 'from-[#3c9ddd] to-[#2276c2]' },
  { id: 'play', label: 'Continuer à jouer sans rien faire', icon: '■', color: 'from-[#f4bc3c] to-[#e79a25]' },
  { id: 'scratch', label: 'Gratter la blessure', icon: '◆', color: 'from-[#46b47d] to-[#198f61]' },
]

function SituationIllustration() {
  return <div className="relative min-h-48 overflow-hidden rounded-[26px] bg-[linear-gradient(145deg,#8ed8f5,#c8efff_62%,#9fc979_63%,#6da154)] sm:min-h-56" aria-label="Illustration placeholder d'un enfant avec une petite coupure au doigt" role="img">
    <div className="absolute bottom-0 left-1/2 h-36 w-28 -translate-x-1/2 rounded-t-[48%] bg-[#3c87ce]" />
    <div className="absolute bottom-28 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full border-4 border-white/50 bg-amber-200" />
    <div className="absolute bottom-[8.5rem] left-1/2 h-7 w-24 -translate-x-1/2 rounded-[50%] bg-amber-900" />
    <span className="absolute bottom-12 left-[calc(50%+35px)] rotate-[-25deg] text-4xl">🩹</span>
    <span className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-black text-navy-900">Un petit geste peut beaucoup aider</span>
  </div>
}

export function QuizGamePage() {
  const [seconds, setSeconds] = useState(15)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    if (selected || seconds === 0) return
    const timer = window.setInterval(() => setSeconds((value) => value - 1), 1000)
    return () => window.clearInterval(timer)
  }, [seconds, selected])

  const selectedAnswer = answers.find((answer) => answer.id === selected)

  return <section className="min-h-[calc(100vh-72px)] bg-[radial-gradient(circle_at_50%_0%,#1c6cac_0%,#0c417e_43%,#061d42_100%)] px-4 py-7 sm:px-6 sm:py-10">
    <div className="mx-auto max-w-5xl">
      <div className="flex items-center justify-between gap-3 text-white">
        <Link to="/quiz" className="rounded-xl bg-white/10 px-4 py-2 text-xs font-black transition hover:bg-white/20">← Les quiz</Link>
        <div className="text-center"><p className="text-xs font-black uppercase tracking-[0.14em] text-sky-200">Question 3 / 10</p><div className="mt-2 h-2 w-32 overflow-hidden rounded-full bg-white/20 sm:w-48"><div className="h-full w-[30%] rounded-full bg-[#55d37b]" /></div></div>
        <div className="rounded-xl bg-white px-3 py-2 text-sm font-black text-navy-900">⭐ 240 XP</div>
      </div>

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1fr_165px]">
        <article className="rounded-[30px] bg-white p-5 shadow-[0_18px_45px_rgba(2,18,52,0.34)] sm:p-8">
          <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-black uppercase tracking-[0.16em] text-sky-600">Petits bobos</p><h1 className="mt-2 max-w-2xl text-2xl font-black leading-tight text-navy-950 sm:text-3xl">Tom s’est coupé le doigt en bricolant. Quel est le bon réflexe ?</h1></div><div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 border-[#ffdc69] bg-[#fff7c9] text-2xl font-black text-hero-red shadow-md">{seconds}</div></div>
          <div className="mt-6"><SituationIllustration /></div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {answers.map((answer) => {
              const isSelected = selected === answer.id
              const showCorrect = selected !== null && answer.correct
              const resultClass = showCorrect ? 'ring-4 ring-[#34b86d] brightness-110' : isSelected ? 'ring-4 ring-white/80 opacity-80' : ''
              return <button key={answer.id} type="button" onClick={() => setSelected(answer.id)} disabled={selected !== null} className={`min-h-22 rounded-2xl bg-gradient-to-br ${answer.color} p-4 text-left text-white shadow-lg transition duration-150 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 disabled:cursor-default ${resultClass}`}><span className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/20 text-xl font-black">{answer.icon}</span><span className="text-base font-black leading-tight">{answer.label}</span>{showCorrect && <span className="ml-auto text-xl">✓</span>}</span></button>
            })}
          </div>
        </article>

        <aside className="rounded-[26px] bg-white/10 p-4 text-center text-white ring-1 ring-white/15 lg:mt-20">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-[22px] bg-hero-red text-3xl shadow-lg">✚</div>
          <p className="mt-3 text-sm font-black">Série de héros</p><p className="mt-1 text-xs font-bold text-sky-100">3 bonnes réponses d’affilée 🔥</p>
          <div className="mt-5 border-t border-white/15 pt-4"><p className="text-xs font-black text-yellow-200">Badge presque débloqué !</p><div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full w-3/4 rounded-full bg-yellow-300" /></div></div>
        </aside>
      </div>

      {selectedAnswer && <div className={`mx-auto mt-5 max-w-2xl rounded-2xl border p-4 text-center shadow-lg ${selectedAnswer.correct ? 'border-green-200 bg-[#edfff3] text-[#12703e]' : 'border-yellow-200 bg-[#fff9df] text-[#725414]'}`}><p className="text-lg font-black">{selectedAnswer.correct ? 'Bravo ! 🎉 +100 XP' : 'Presque ! 💪'}</p><p className="mt-1 text-sm font-bold">{selectedAnswer.correct ? 'Excellent réflexe : on nettoie doucement une petite plaie.' : 'Découvre le bon réflexe : il faut nettoyer doucement la petite plaie.'}</p></div>}
    </div>
  </section>
}
