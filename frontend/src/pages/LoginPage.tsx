import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { HeroAvatar } from '../components/HeroAvatar'
import { CreditedPhoto } from '../components/CreditedPhoto'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { demoAccount, logIn } from '../data/account'
import { useIsAdultArea } from '../utils/area'

export function LoginPage() {
  const { text, page } = useLanguage()
  const navigate = useNavigate()
  const from: unknown = useLocation().state?.from
  const isAdult = useIsAdultArea()
  const [email, setEmail] = useState(demoAccount.email)
  const [password, setPassword] = useState(demoAccount.password)
  const [message, setMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = await logIn(email, password)
    if (result !== 'ok') {
      setMessage(result === 'wrong' ? page.login.wrong : page.login.tooMany)
      return
    }
    navigate(typeof from === 'string' ? from : isAdult ? '/adults' : '/missions')
  }

  return <main className="min-h-[calc(100vh-72px)] bg-[linear-gradient(135deg,#edf8ff_0%,#f7fbff_56%,#dff3ff_100%)] px-4 py-12 sm:px-6 sm:py-16">
    <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
      <div className="hidden lg:block">
        {isAdult ? <CreditedPhoto id="asleep" /> : <div className="relative mx-auto flex h-[430px] max-w-md items-end justify-center overflow-hidden rounded-[42px] bg-[radial-gradient(circle_at_50%_18%,#ffffff_0%,#c8efff_46%,#8dca8a_47%,#5ca260_100%)] shadow-[0_24px_50px_rgba(18,74,118,.16)]">
          <Icon3D name="heart" className="absolute left-12 top-12 text-7xl" />
          <Icon3D name="star" className="absolute right-12 top-16 text-7xl" />
          <Icon3D name="bandage" className="absolute bottom-24 left-6 text-7xl" />
          <Icon3D name="shield" className="absolute bottom-24 right-6 text-7xl" />
          <HeroAvatar avatarId="hero-girl" className="relative mb-4" />
        </div>}
      </div>

      <section className="mx-auto w-full max-w-lg rounded-[32px] bg-white p-6 shadow-[0_20px_45px_rgba(18,74,118,.12)] ring-1 ring-sky-100 sm:p-10">
        <div className="mb-8 text-center">
          <Icon3D name="rescue" className="mx-auto text-8xl" />
          <p className="mt-5 text-xs font-black uppercase tracking-[.2em] text-sky-600">{page.common.siteName.join(' ')}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-navy-950">{text.login.title}</h1>
          <p className="mt-3 text-sm font-bold leading-6 text-navy-800">{text.login.description}</p>
          <p className="mt-4 rounded-xl bg-sky-50 px-3 py-2 text-xs font-black text-sky-800">{page.login.testAccount} : <bdi>{demoAccount.email}</bdi> · {page.login.testPassword} : <bdi>{demoAccount.password}</bdi></p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block text-sm font-black text-navy-900">
            {text.login.email}
            <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="hero@email.com" className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 font-bold text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:bg-white" />
          </label>
          <label className="block text-sm font-black text-navy-900">
            {text.login.password}
            <input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 font-bold text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:bg-white" />
          </label>
          <div className="text-end"><button type="button" onClick={() => setMessage(text.login.forgotMessage)} className="text-sm font-black text-sky-700 transition hover:text-hero-red">{text.login.forgot}</button></div>
          <button type="submit" className="w-full rounded-2xl bg-hero-red px-6 py-4 text-base font-black text-white shadow-[0_7px_0_#b51b21] transition hover:-translate-y-0.5 hover:bg-red-700 active:translate-y-1 active:shadow-[0_3px_0_#b51b21]">{text.login.submit}</button>
          {message && <p role="status" className="rounded-xl bg-[#fff2bd] px-4 py-3 text-center text-sm font-black text-[#5c4300]">{message}</p>}
        </form>
        <p className="mt-8 text-center text-sm font-bold text-slate-600">{text.login.noAccount} <Link to="/register" state={{ from }} className="font-black text-hero-red hover:underline">{text.login.create}</Link></p>
      </section>
    </div>
  </main>
}
