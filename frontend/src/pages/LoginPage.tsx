import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const demoAccount = { email: 'test@gmail.com', password: 'test' }

export function LoginPage() {
  const { text, page } = useLanguage()
  const navigate = useNavigate()
  const [email, setEmail] = useState(demoAccount.email)
  const [password, setPassword] = useState(demoAccount.password)
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (email.trim().toLowerCase() !== demoAccount.email || password !== demoAccount.password) {
      setMessage(page.login.wrong)
      return
    }
    localStorage.setItem('first-aid-connected', 'true')
    setMessage(text.login.success)
    window.setTimeout(() => navigate('/dashboard'), 500)
  }

  return <main className="min-h-[calc(100vh-72px)] bg-[linear-gradient(135deg,#edf8ff_0%,#f7fbff_56%,#dff3ff_100%)] px-4 py-12 sm:px-6 sm:py-16">
    <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
      <div className="hidden lg:block">
        <div className="relative mx-auto flex h-[430px] max-w-md items-end justify-center overflow-hidden rounded-[42px] bg-[radial-gradient(circle_at_50%_18%,#ffffff_0%,#c8efff_46%,#8dca8a_47%,#5ca260_100%)] shadow-[0_24px_50px_rgba(18,74,118,.16)]">
          <span className="absolute left-14 top-14 text-4xl">✚</span>
          <span className="absolute right-14 top-20 text-4xl">⭐</span>
          <span className="absolute bottom-28 left-14 text-3xl">🩹</span>
          <div className="relative h-64 w-44 rounded-t-[45%] bg-white shadow-xl">
            <div className="absolute -top-24 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full border-4 border-white/60 bg-amber-200" />
            <div className="absolute -top-[5.8rem] left-1/2 h-10 w-32 -translate-x-1/2 rounded-[50%] bg-[#63381f]" />
            <span className="absolute left-1/2 top-16 grid h-20 w-20 -translate-x-1/2 place-items-center rounded-3xl bg-hero-red text-6xl font-black text-white">+</span>
            <span className="absolute -right-10 top-8 text-5xl">🛡</span>
          </div>
        </div>
      </div>

      <section className="mx-auto w-full max-w-lg rounded-[32px] bg-white p-6 shadow-[0_20px_45px_rgba(18,74,118,.12)] ring-1 ring-sky-100 sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-hero-red text-3xl font-black text-white shadow-md">+</div>
          <p className="mt-5 text-xs font-black uppercase tracking-[.2em] text-sky-600">First Aid Heroes</p>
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
            <input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 font-bold text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:bg-white" />
          </label>
          <div className="text-end"><button type="button" onClick={() => setMessage(text.login.forgotMessage)} className="text-sm font-black text-sky-700 transition hover:text-hero-red">{text.login.forgot}</button></div>
          <button type="submit" className="w-full rounded-2xl bg-hero-red px-6 py-4 text-base font-black text-white shadow-[0_7px_0_#b51b21] transition hover:-translate-y-0.5 hover:bg-red-700 active:translate-y-1 active:shadow-[0_3px_0_#b51b21]">{text.login.submit}</button>
          {message && <p role="status" className="rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-black text-green-700">{message}</p>}
        </form>
        <p className="mt-8 text-center text-sm font-bold text-slate-600">{text.login.noAccount} <Link to="/register" className="font-black text-hero-red hover:underline">{text.login.create}</Link></p>
      </section>
    </div>
  </main>
}
