import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import cloud from '../assets/3d/cloud.webp'
import { Coins } from '../components/Coins'
import { HeroAvatar } from '../components/HeroAvatar'
import { useLanguage } from '../contexts/LanguageContext'
import { avatarUrl, findAvatar, heroAvatars, type HeroAvatar as Hero } from '../data/avatars'
import { accessories, isAvatarId, itemUrl, type Accessory, type AccessorySlot } from '../data/shop'
import { buyItem, getCoins, getHeroProfile, ownsItem, saveHeroProfile, useHeroProfile } from '../data/user'

type ShopTab = 'hero' | AccessorySlot
type ShopItem = Hero | Accessory
const tabs: ShopTab[] = ['hero', 'head', 'eyes', 'bag', 'pet']
const itemsPerPage = 6
const getItems = (tab: ShopTab): ShopItem[] => (tab === 'hero' ? heroAvatars : accessories.filter((item) => item.slot === tab))

export function CreateHeroPage() {
  const { language, page, arrow, backArrow } = useLanguage()
  const t = page.createHero
  const shop = page.shop
  const navigate = useNavigate()
  const profile = useHeroProfile()
  const coins = getCoins(profile)
  const avatarId = findAvatar(profile.avatarId).id
  const [heroName, setHeroName] = useState(profile.heroName ?? '')
  const [tab, setTab] = useState<ShopTab>('hero')
  const [itemPage, setItemPage] = useState(() => Math.floor(heroAvatars.findIndex((avatar) => avatar.id === avatarId) / itemsPerPage))
  // Article pas encore acheté que l'enfant essaie.
  const [trying, setTrying] = useState<ShopItem | null>(null)

  const preview = useRef<HTMLDivElement>(null)

  const items = getItems(tab)
  const pageCount = Math.ceil(items.length / itemsPerPage)
  const shownAvatar = trying && isAvatarId(trying.id) ? trying.id : avatarId
  const shownOutfit = trying && 'slot' in trying ? { ...profile.outfit, [trying.slot]: trying.id } : profile.outfit
  const missing = trying ? trying.price - coins : 0

  const openTab = (next: ShopTab) => {
    setTab(next)
    setItemPage(0)
    setTrying(null)
  }
  const choose = (item: ShopItem) => {
    // Sur téléphone, le héros est au-dessus de la liste : on le ramène à l'écran.
    preview.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    const saved = getHeroProfile()
    if (!ownsItem(saved, item.id)) {
      setTrying(item)
      return
    }
    setTrying(null)
    if (isAvatarId(item.id)) saveHeroProfile({ ...saved, avatarId: item.id })
    else if ('slot' in item) saveHeroProfile({ ...saved, outfit: { ...saved.outfit, [item.slot]: saved.outfit[item.slot] === item.id ? undefined : item.id } })
  }
  const buy = () => {
    if (trying && buyItem(trying.id)) setTrying(null)
  }
  const saveHero = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!heroName.trim()) return
    saveHeroProfile({ ...getHeroProfile(), avatarId, heroName: heroName.trim() })
    navigate('/profile')
  }

  return <main className="min-h-[calc(100vh-72px)] overflow-hidden bg-[radial-gradient(circle_at_18%_12%,#ffffff_0,transparent_38%),radial-gradient(circle_at_80%_70%,#ffd9ec_0,transparent_45%),linear-gradient(180deg,#dcecff_0%,#f1e8ff_55%,#e4dcfb_100%)] px-4 py-8 sm:px-6 sm:py-10">
    <header className="mx-auto max-w-3xl text-center">
      <h1 className="text-3xl font-black tracking-tight text-navy-950 sm:text-5xl">{shop.title}</h1>
      <p className="mt-3 text-lg font-bold leading-8 text-navy-800">{shop.why}</p>
    </header>
    <form onSubmit={saveHero} className="mx-auto mt-6 grid max-w-6xl items-start gap-8 lg:grid-cols-[1fr_1fr]">
      <section className="text-center">
        <label className="mx-auto block max-w-sm font-black text-navy-900">
          {t.nameQuestion}
          <input value={heroName} onChange={(event) => setHeroName(event.target.value)} maxLength={16} required placeholder={t.namePlaceholder} className="mt-2 w-full rounded-2xl border-2 border-violet-200 bg-white px-5 py-3.5 text-center text-lg font-black text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-hero-red focus:ring-4 focus:ring-red-100" />
        </label>

        <div ref={preview}>
        <div className="relative mx-auto mt-4 max-w-xl pb-6 sm:pb-10">
          <img src={cloud} alt="" width={1000} height={420} className="absolute inset-x-0 bottom-0 w-full" />
          <HeroAvatar key={shownAvatar} avatarId={shownAvatar} outfit={shownOutfit} className="hero-pop mx-auto" />
        </div>
        <div aria-live="polite" className="min-h-28">
          <h2 className="text-2xl font-black text-navy-950">{(trying ?? findAvatar(avatarId)).name[language]}</h2>
          {trying && (missing > 0
            ? <p className="mt-2 font-bold text-navy-800">{shop.missing} <strong className="text-hero-red">{missing}</strong> {page.common.xp}. <Link to="/missions" className="font-black text-hero-red underline underline-offset-4">{shop.earn} {arrow}</Link></p>
            : <button type="button" onClick={buy} className="mt-3 inline-flex items-center gap-3 rounded-2xl bg-[#ffca28] px-8 py-3.5 text-lg font-black text-navy-950 shadow-[0_7px_0_#d79300] transition hover:-translate-y-0.5">{shop.buy} <Coins amount={trying.price} /></button>)}
        </div>
        </div>
      </section>

      <section className="rounded-[32px] bg-white p-5 shadow-[0_24px_50px_rgba(86,64,150,.18)] sm:p-7">
        <p className="flex w-fit items-center gap-2 rounded-full bg-yellow-100 px-4 py-1.5 font-black text-navy-950">{shop.coins} <Coins amount={coins} /></p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((item) => <button key={item} type="button" onClick={() => openTab(item)} aria-pressed={tab === item} className={`rounded-full px-4 py-2 font-black transition ${tab === item ? 'bg-hero-red text-white' : 'bg-violet-50 text-navy-900 hover:bg-violet-100'}`}>{shop.tabs[item]}</button>)}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.slice(itemPage * itemsPerPage, (itemPage + 1) * itemsPerPage).map((item) => {
            const isHero = isAvatarId(item.id)
            const isOwned = ownsItem(profile, item.id)
            const isUsed = isHero ? item.id === avatarId : 'slot' in item && profile.outfit[item.slot] === item.id
            const isShown = trying ? trying.id === item.id : isUsed
            return <button key={item.id} type="button" onClick={() => choose(item)} aria-pressed={isShown} className={`relative flex flex-col items-center rounded-3xl border-2 px-2 pb-3 pt-2 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-red-200 ${isShown ? 'border-hero-red bg-red-50 shadow-[0_0_0_4px_rgba(238,53,46,.14)]' : 'border-transparent bg-violet-50/60 hover:-translate-y-1 hover:bg-violet-50'}`}>
              <img src={isHero ? avatarUrl(item.id) : itemUrl(item.id)} alt="" width={isHero ? 640 : 256} height={isHero ? 800 : 256} draggable={false} className="h-28 w-auto object-contain sm:h-32" />
              <span className="mt-1 text-sm font-black leading-tight text-navy-950">{item.name[language]}</span>
              <span className="mt-auto pt-1.5">{isOwned
                ? <span className="rounded-full bg-[#dcf7e3] px-3 py-1 text-xs font-black text-[#17683a]">✓ {item.price === 0 ? shop.free : shop.owned}</span>
                : <Coins amount={item.price} className="rounded-full bg-yellow-200 px-3 py-0.5 text-sm" />}</span>
            </button>
          })}
        </div>
        {pageCount > 1 && <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => setItemPage(itemPage - 1)} disabled={itemPage === 0} aria-label={t.previous} className="grid h-10 w-10 place-items-center rounded-full bg-red-50 text-xl font-black text-hero-red transition enabled:hover:bg-red-100 disabled:opacity-35">{backArrow}</button>
          <button type="button" onClick={() => setItemPage(itemPage + 1)} disabled={itemPage === pageCount - 1} aria-label={t.following} className="grid h-10 w-10 place-items-center rounded-full bg-red-50 text-xl font-black text-hero-red transition enabled:hover:bg-red-100 disabled:opacity-35">{arrow}</button>
        </div>}

        <button type="submit" disabled={!heroName.trim()} className="mx-auto mt-6 block rounded-2xl bg-hero-red px-12 py-4 font-black text-white shadow-[0_7px_0_#b51b21] transition enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40">{t.save}</button>
      </section>
    </form>
  </main>
}
