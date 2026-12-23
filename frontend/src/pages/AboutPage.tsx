import { Link } from 'react-router-dom'
import { Icon3D } from '../components/Icon3D'
import { ShareSite } from '../components/ShareSite'
import { useLanguage } from '../contexts/LanguageContext'
import { avatarUrl } from '../data/avatars'
import { aboutTexts, hadith, reasonIcons, talkIcons } from '../data/aboutTexts'

const heading = 'text-center text-3xl font-black leading-tight text-navy-950 sm:text-5xl'

export function AboutPage() {
  const { language, page, arrow } = useLanguage()
  const t = aboutTexts[language]

  return <main className="overflow-hidden bg-[#f7fcff]">
    <section className="bg-[linear-gradient(180deg,#bfeaff,#f7fcff)] px-5 pb-12 pt-14 text-center sm:px-8">
      <p className="text-sm font-black uppercase tracking-[.2em] text-sky-800">{t.eyebrow}</p>
      <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-black leading-tight text-navy-950 sm:text-6xl">{t.title}</h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg font-bold leading-8 text-navy-800">{t.intro}</p>
      <div className="mt-6 flex justify-center">{(['hero-boy', 'hero-girl'] as const).map((id) => <img key={id} src={avatarUrl(id)} alt="" width={640} height={800} className="h-56 w-auto sm:h-72" />)}</div>
    </section>

    <section className="px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-[32px] bg-[linear-gradient(160deg,#fff6d3,#ffe9c2)] p-7 text-center shadow-[0_18px_30px_rgba(150,110,30,.16)] sm:p-12">
        <Icon3D name="heart" className="mx-auto text-7xl" />
        <h2 className="mt-4 text-3xl font-black text-navy-950 sm:text-5xl">{t.charity.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg font-bold leading-8 text-navy-800">{t.charity.text}</p>
        <figure className="mt-7 rounded-3xl bg-white/80 p-6">
          <blockquote>
            <p lang="ar" dir="rtl" className="text-xl font-black leading-10 text-navy-950 sm:text-2xl sm:leading-[3rem]">«{hadith}»</p>
            {t.charity.translation && <p className="mt-4 font-bold leading-7 text-navy-800">{t.charity.translation}</p>}
          </blockquote>
          <figcaption className="mt-4 text-sm font-black text-amber-800">{t.charity.source}</figcaption>
        </figure>
      </div>
    </section>

    <section className="px-5 py-12 sm:px-8">
      <h2 className={heading}>{t.why.title}</h2>
      <ul className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2">{t.why.cards.map(([title, text], index) => <li key={title} className="flex items-start gap-5 rounded-[28px] bg-white p-6 shadow-[0_14px_26px_rgba(37,97,138,.12)]">
        <Icon3D name={reasonIcons[index]} className="shrink-0 text-6xl" />
        <div><h3 className="text-xl font-black leading-snug text-navy-950">{title}</h3><p className="mt-2 font-bold leading-7 text-navy-800">{text}</p></div>
      </li>)}</ul>
    </section>

    <section className="bg-[linear-gradient(180deg,#f7fcff,#e4f8d6)] px-5 py-14 sm:px-8">
      <h2 className={heading}>{t.talk.title}</h2>
      <p className="mt-4 text-center text-lg font-bold text-navy-800">{t.talk.text}</p>
      <ul className="mx-auto mt-8 grid max-w-2xl gap-4">{t.talk.questions.map((question, index) => <li key={question} className="flex items-center gap-4 rounded-3xl bg-white px-5 py-4 text-lg font-black leading-7 text-navy-950 shadow-sm"><Icon3D name={talkIcons[index]} className="shrink-0 text-5xl" />{question}</li>)}</ul>
    </section>

    <section className="bg-[linear-gradient(180deg,#e4f8d6,#ffe1d2)] px-5 py-14 text-center sm:px-8">
      <Icon3D name="megaphone" className="mx-auto text-7xl" />
      <h2 className={`mt-3 ${heading}`}>{t.share.title}</h2>
      <p className="mx-auto mb-8 mt-4 max-w-xl text-lg font-bold leading-8 text-navy-800">{t.share.text}</p>
      <ShareSite />
      <Link to="/missions" className="mt-6 inline-flex rounded-2xl bg-yellow-300 px-8 py-4 font-black text-navy-950 shadow-[0_7px_0_#d79300] transition hover:-translate-y-1">{t.start} {arrow}</Link>
      <p className="mx-auto mt-10 max-w-2xl text-sm font-bold leading-6 text-navy-800">{page.lessons.source}</p>
    </section>
  </main>
}
