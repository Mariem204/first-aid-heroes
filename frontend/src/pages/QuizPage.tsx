import { Link } from 'react-router-dom'

type QuizMission = {
  id: string
  eyebrow: string
  title: string
  description: string
  xp?: string
  icon: string
  accent: string
  iconClass: string
}

const missions: QuizMission[] = [
  { id: 'defi-du-jour', eyebrow: 'MISSION SPÉCIALE', title: 'Défi du jour', description: 'Relève le défi et gagne des XP !', xp: '+100 XP', icon: '⚡', accent: 'from-[#ff655c] via-[#ef3e3d] to-[#d71f37]', iconClass: 'bg-yellow-300 text-[#d84a2c]' },
  { id: 'petits-bobos', eyebrow: 'MISSION 1', title: 'Petits bobos', description: 'Coupures, bosses, brûlures et petits accidents.', icon: '🩹', accent: 'from-[#4bb9ed] via-[#278ddd] to-[#1667b8]', iconClass: 'bg-white text-[#e54846]' },
  { id: 'appeler-a-laide', eyebrow: 'MISSION 2', title: "J'appelle à l'aide", description: "Sais-tu quoi faire quand quelqu'un a besoin d'aide ?", icon: '☎', accent: 'from-[#ffc85c] via-[#f29b38] to-[#e76b32]', iconClass: 'bg-white text-[#e65038]' },
  { id: 'defis-du-heros', eyebrow: 'MISSION 3', title: 'Défis du héros', description: 'Des situations surprises pour tester tes réflexes !', icon: '🛡', accent: 'from-[#7bc975] via-[#39a76a] to-[#187e64]', iconClass: 'bg-white text-[#24805e]' },
]

function FloatingDecorations() {
  return <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <span className="absolute left-[7%] top-[12%] rotate-[-20deg] text-3xl opacity-25">🩹</span>
    <span className="absolute right-[8%] top-[16%] text-3xl opacity-25">✚</span>
    <span className="absolute left-[14%] top-[52%] rotate-12 text-2xl opacity-20">♥</span>
    <span className="absolute right-[14%] top-[55%] rotate-12 text-3xl opacity-20">★</span>
    <span className="absolute bottom-[10%] left-[7%] text-3xl opacity-20">🧰</span>
    <span className="absolute bottom-[14%] right-[7%] -rotate-12 text-3xl opacity-20">🛡</span>
    <div className="absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl" />
    <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-red-400/10 blur-3xl" />
  </div>
}

export function QuizPage() {
  return <section className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#1765a2_0%,#0d3e78_38%,#061d42_100%)] px-4 py-12 sm:px-6 sm:py-16">
    <FloatingDecorations />
    <div className="relative mx-auto max-w-6xl">
      <div className="mx-auto max-w-2xl text-center text-white">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-[22px] border-4 border-white/40 bg-hero-red text-3xl shadow-xl shadow-navy-950/30">✚</div>
        <p className="mt-5 text-xs font-black uppercase tracking-[0.24em] text-sky-200">First Aid Heroes</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Quiz des héros</h1>
        <p className="mt-3 text-base font-bold text-sky-100 sm:text-lg">Prêt à tester tes réflexes de super secouriste ?</p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {missions.map((mission) => <Link key={mission.id} to={`/quiz/${mission.id}`} className={`group relative min-h-[255px] overflow-hidden rounded-[30px] bg-gradient-to-br ${mission.accent} p-6 text-white shadow-[0_18px_30px_rgba(2,18,52,0.32)] transition duration-200 hover:-translate-y-2 hover:scale-[1.015] hover:shadow-[0_26px_40px_rgba(2,18,52,0.48)] focus:outline-none focus:ring-4 focus:ring-white/60`}>
          <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/15" />
          <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-navy-950/10" />
          {mission.xp && <span className="absolute right-5 top-5 rounded-full bg-yellow-300 px-3 py-1.5 text-xs font-black text-navy-950 shadow-sm">{mission.xp}</span>}
          <div className={`relative grid h-20 w-20 place-items-center rounded-[26px] text-5xl shadow-lg transition duration-200 group-hover:scale-110 ${mission.iconClass}`}>{mission.icon}</div>
          <div className="relative mt-5 max-w-[330px]"><p className="text-[10px] font-black tracking-[0.18em] text-white/75">{mission.eyebrow}</p><h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{mission.title}</h2><p className="mt-2 text-sm font-bold leading-5 text-white/90">{mission.description}</p></div>
          <span className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-white text-lg font-black text-navy-900 transition duration-200 group-hover:translate-x-1">→</span>
        </Link>)}
      </div>
      <p className="mt-8 text-center text-sm font-bold text-sky-200">Chaque bonne réponse te rapproche de ton prochain badge ! 🏅</p>
    </div>
  </section>
}
