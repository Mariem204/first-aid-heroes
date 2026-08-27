import { NavLink } from 'react-router-dom'

const links = [['Accueil', '/'], ['Missions', '/missions'], ['Quiz', '/quiz'], ['Coloriages', '/coloring-books'], ['Boutique', '/shop'], ['À propos', '/about']] as const

function Brand() {
  return <NavLink to="/" className="flex shrink-0 items-center gap-2.5" aria-label="First Aid Heroes, accueil">
    <span className="relative grid h-10 w-9 place-items-center rounded-[45%_45%_50%_50%] bg-hero-red text-2xl font-black text-white shadow-sm">+</span>
    <span className="text-[13px] font-black leading-[0.92] tracking-tight text-navy-900">FIRST AID<br /><span className="text-hero-red">HEROES</span></span>
  </NavLink>
}

export function Header() {
  return <header className="bg-white shadow-[0_2px_10px_rgba(18,63,112,0.08)]">
    <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
      <Brand />
      <nav aria-label="Navigation principale" className="order-3 flex w-full justify-between gap-4 overflow-x-auto text-[11px] font-extrabold text-navy-950 md:order-none md:w-auto md:justify-start md:gap-7">
        {links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `relative whitespace-nowrap py-2 ${isActive ? 'text-hero-red after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-hero-red' : 'hover:text-hero-red'}`}>{label}</NavLink>)}
      </nav>
      <div className="flex items-center gap-2 text-[11px] font-extrabold">
        <NavLink to="/login" className="rounded-lg border border-sky-300 px-4 py-2 text-navy-800 transition hover:bg-sky-50">Connexion</NavLink>
        <NavLink to="/register" className="rounded-lg bg-hero-red px-4 py-2 text-white shadow-sm transition hover:bg-red-700">S'inscrire</NavLink>
      </div>
    </div>
  </header>
}
