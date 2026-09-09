function ChildHero({ className, shirt, small = false }: { className: string; shirt: string; small?: boolean }) {
  return <div className={`absolute bottom-0 ${className}`} aria-hidden="true">
    <div className={`mx-auto rounded-full border-4 border-white/50 bg-amber-200 shadow-md ${small ? 'h-[3.25rem] w-[3.25rem]' : 'h-20 w-20'}`} />
    <div className={`mx-auto -mt-4 rounded-[50%] bg-[#62351f] ${small ? 'h-5 w-16' : 'h-8 w-24'}`} />
    <div className={`relative -mt-1 rounded-t-[48%] shadow-lg ${shirt} ${small ? 'h-28 w-20' : 'h-44 w-[7.5rem]'}`}>
      <span className={`absolute left-1/2 grid -translate-x-1/2 place-items-center rounded-lg bg-white font-black text-hero-red ${small ? 'top-6 h-8 w-8 text-2xl' : 'top-10 h-13 w-13 text-4xl'}`}>+</span>
      {!small && <><span className="absolute -left-4 top-16 h-20 w-7 rotate-12 rounded-full bg-amber-200" /><span className="absolute -right-4 top-16 h-20 w-7 -rotate-12 rounded-full bg-amber-200" /></>}
    </div>
    <div className={`mx-auto flex justify-between ${small ? 'w-16' : 'w-24'}`}><span className={`rounded-t-xl bg-navy-900 ${small ? 'h-[4.5rem] w-7' : 'h-28 w-10'}`} /><span className={`rounded-t-xl bg-navy-900 ${small ? 'h-[4.5rem] w-7' : 'h-28 w-10'}`} /></div>
  </div>
}

export function PlaceholderIllustration() {
  return <div className="relative h-[330px] w-full overflow-hidden sm:h-[390px] lg:h-[440px]" role="img" aria-label="Illustration placeholder d'enfants héros découvrant les premiers secours dans un parc">
    <div className="absolute bottom-[22%] left-0 right-0 h-24 bg-[#6ea95d] [clip-path:polygon(0_42%,11%_59%,20%_35%,31%_57%,44%_18%,54%_50%,67%_26%,80%_55%,90%_24%,100%_44%,100%_100%,0_100%)]" />
    <div className="absolute bottom-0 left-0 right-0 h-28 bg-[#4c944c] [clip-path:polygon(0_35%,14%_50%,27%_25%,39%_48%,51%_30%,66%_52%,80%_22%,100%_48%,100%_100%,0_100%)]" />
    <div className="absolute bottom-0 left-0 right-0 h-14 bg-[#57a14e]" />
    <div className="absolute bottom-10 left-[7%] h-28 w-6 rounded-t-full bg-[#8a5a35]" /><div className="absolute bottom-32 left-[2%] h-24 w-24 rounded-full bg-[#4c994c] shadow-[45px_10px_0_#4c994c,25px_-18px_0_#5eab55]" />
    <div className="absolute bottom-10 right-[9%] h-28 w-6 rounded-t-full bg-[#8a5a35]" /><div className="absolute bottom-32 right-[3%] h-24 w-24 rounded-full bg-[#4c994c] shadow-[-45px_10px_0_#4c994c,-25px_-18px_0_#5eab55]" />
    <div className="absolute bottom-5 left-1/2 h-[4.5rem] w-24 -translate-x-1/2 rounded-t-full border-[7px] border-white/60 bg-[#e65248]" />
    <ChildHero className="left-[14%] scale-70 sm:left-[20%] sm:scale-90" shirt="bg-[#f2bb3d]" small />
    <ChildHero className="left-1/2 z-10 -translate-x-1/2 scale-95 sm:scale-110" shirt="bg-white" />
    <ChildHero className="right-[13%] scale-70 sm:right-[20%] sm:scale-90" shirt="bg-[#e84c48]" small />
    <span className="absolute bottom-10 left-[31%] text-2xl">🌼</span><span className="absolute bottom-12 right-[30%] text-xl">🌻</span><span className="absolute bottom-5 left-[41%] rounded-md bg-white/85 px-2 py-1 text-sm shadow">🧰</span>
  </div>
}
