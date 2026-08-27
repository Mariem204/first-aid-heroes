function HeroFigure({ className, accent }: { className: string; accent: string }) {
  return <div className={`absolute bottom-0 ${className}`} aria-hidden="true">
    <div className="mx-auto h-20 w-20 rounded-full border-4 border-white/60 bg-amber-200 shadow-md" />
    <div className="-mt-4 h-7 w-24 rounded-[50%] bg-amber-900" />
    <div className={`relative -mt-1 h-44 w-28 rounded-t-[48%] ${accent} shadow-lg`}>
      <span className="absolute left-1/2 top-9 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-lg bg-white text-4xl font-black text-hero-red">+</span>
      <div className="absolute -left-4 top-16 h-20 w-7 rotate-12 rounded-full bg-amber-200" />
      <div className="absolute -right-4 top-16 h-20 w-7 -rotate-12 rounded-full bg-amber-200" />
    </div>
    <div className="mx-auto flex w-24 justify-between"><span className="h-28 w-10 rounded-t-xl bg-navy-900" /><span className="h-28 w-10 rounded-t-xl bg-navy-900" /></div>
  </div>
}

export function PlaceholderIllustration() {
  return <div className="relative min-h-[330px] overflow-hidden bg-[linear-gradient(180deg,#79cdf4_0%,#bceaff_56%,#8fbe65_57%,#5e9a47_100%)] sm:min-h-[410px]">
    <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(circle_at_14%_23%,white_0_3%,transparent_8%),radial-gradient(circle_at_77%_16%,white_0_3%,transparent_10%)] opacity-70" />
    <div className="absolute bottom-[31%] left-0 right-0 h-14 bg-slate-300/55 [clip-path:polygon(0_70%,12%_45%,22%_70%,33%_27%,47%_72%,59%_36%,72%_68%,84%_25%,100%_66%,100%_100%,0_100%)]" />
    <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#d9b28b] [clip-path:polygon(0_58%,100%_0,100%_100%,0_100%)]" />
    <HeroFigure className="left-[22%] scale-90 sm:left-[28%] sm:scale-100" accent="bg-white" />
    <HeroFigure className="right-[15%] scale-75 sm:right-[23%] sm:scale-90" accent="bg-hero-red" />
    <span className="absolute bottom-5 right-5 rounded-full bg-white/85 px-3 py-1.5 text-[10px] font-extrabold text-navy-900">Illustration originale à venir</span>
  </div>
}
