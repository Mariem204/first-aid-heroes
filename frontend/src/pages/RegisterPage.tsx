import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { createParentAccount, openChildAccount } from '../data/account'
import { useIsAdultArea } from '../utils/area'

const accountTypes = ['child', 'parent'] as const
type AccountType = typeof accountTypes[number]

export function RegisterPage() {
  const { text, page } = useLanguage()
  const navigate = useNavigate()
  const from: unknown = useLocation().state?.from
  const isAdult = useIsAdultArea()
  const [step, setStep] = useState(1)
  const [accountType, setAccountType] = useState<AccountType | null>(null)
  const [parentDetails, setParentDetails] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', confirmation: '', childName: '', childAge: '' })
  const [error, setError] = useState('')

  const totalSteps = accountType === 'parent' ? 3 : 1
  const updateParentDetails = (field: keyof typeof parentDetails, value: string) => {
    setParentDetails((current) => ({ ...current, [field]: value }))
    setError('')
  }

  const chooseAccount = (type: AccountType) => {
    setAccountType(type)
    setError('')
    if (type === 'child') {
      openChildAccount()
      navigate('/create-hero')
      return
    }
    setStep(2)
  }

  const continueParent = () => {
    if (step === 2 && (!parentDetails.firstName || !parentDetails.lastName || !/^\S+@\S+\.\S+$/.test(parentDetails.email.trim()))) {
      setError(text.register.required)
      return
    }
    setStep(3)
  }

  const submitParent = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (parentDetails.password.length < 6 || parentDetails.password !== parentDetails.confirmation) {
      setError(text.register.passwordError)
      return
    }
    if (!(await createParentAccount(parentDetails.email, parentDetails.password, parentDetails.childName, `${parentDetails.firstName} ${parentDetails.lastName}`.trim()))) {
      setError(page.account.emailTaken)
      return
    }
    navigate(typeof from === 'string' ? from : isAdult ? '/adults' : '/missions')
  }

  return <main className="min-h-[calc(100vh-72px)] bg-[linear-gradient(135deg,#edf8ff_0%,#f8fbff_58%,#dff3ff_100%)] px-4 py-10 sm:px-6 sm:py-16">
    <div className="mx-auto max-w-3xl">
      <section className="rounded-[32px] bg-white p-6 shadow-[0_20px_45px_rgba(18,74,118,.12)] ring-1 ring-sky-100 sm:p-10">
        <div className="mx-auto max-w-xl text-center">
          <Icon3D name="rescue" className="mx-auto text-8xl" />
          <p className="mt-5 text-xs font-black uppercase tracking-[.2em] text-sky-600">{page.common.siteName.join(' ')}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-navy-950">{text.register.title}</h1>
          <p className="mt-3 text-base font-bold leading-7 text-navy-800">{text.register.description}</p>
          <div className="mt-7 flex items-center gap-3 text-start">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-sky-100"><div className="h-full rounded-full bg-hero-red transition-all duration-300" style={{ width: `${(step / totalSteps) * 100}%` }} /></div>
            <span className="shrink-0 text-xs font-black text-navy-800">{text.register.step} {step} {text.register.of} {totalSteps}</span>
          </div>
        </div>

        {step === 1 && <div className="mx-auto mt-10 grid max-w-xl gap-4 sm:grid-cols-2">
          {accountTypes.map((type) => <button key={type} type="button" onClick={() => chooseAccount(type)} className="group rounded-3xl border-2 border-sky-100 bg-sky-50/60 p-6 text-start transition hover:-translate-y-1 hover:border-sky-400 hover:bg-white hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-sky-200">
            <span className="flex h-24 w-fit items-end overflow-hidden rounded-2xl bg-white px-1 text-8xl shadow-sm">{type === 'child' ? <Icon3D name="face-hero-boy" /> : <><Icon3D name="face-mom" /><Icon3D name="face-man" className="-ms-6" /></>}</span>
            <h2 className="mt-5 text-xl font-black text-navy-950">{text.register.options[type].title}</h2>
            <p className="mt-2 text-sm font-bold leading-5 text-navy-800">{text.register.options[type].description}</p>
          </button>)}
        </div>}

        {step === 2 && <div className="mx-auto mt-10 max-w-xl">
          <h2 className="text-2xl font-black text-navy-950">{text.register.parentStepOne}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-black text-navy-900">{text.register.firstName}<input required value={parentDetails.firstName} onChange={(event) => updateParentDetails('firstName', event.target.value)} className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 outline-none focus:border-sky-400 focus:bg-white" /></label>
            <label className="text-sm font-black text-navy-900">{text.register.lastName}<input required value={parentDetails.lastName} onChange={(event) => updateParentDetails('lastName', event.target.value)} className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 outline-none focus:border-sky-400 focus:bg-white" /></label>
          </div>
          <label className="mt-5 block text-sm font-black text-navy-900">{text.register.email}<input required type="email" value={parentDetails.email} onChange={(event) => updateParentDetails('email', event.target.value)} className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 outline-none focus:border-sky-400 focus:bg-white" /></label>
          <button type="button" onClick={continueParent} className="mt-7 w-full rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21] transition hover:-translate-y-0.5 hover:bg-red-700 active:translate-y-1">{text.register.continue}</button>
        </div>}

        {step === 3 && <form onSubmit={submitParent} className="mx-auto mt-10 max-w-xl">
          <h2 className="text-2xl font-black text-navy-950">{text.register.parentStepTwo}</h2>
          <label className="mt-6 block text-sm font-black text-navy-900">{text.register.phone}<span className="ms-2 font-bold text-slate-400">{text.register.optional}</span><input type="tel" value={parentDetails.phone} onChange={(event) => updateParentDetails('phone', event.target.value)} className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 outline-none focus:border-sky-400 focus:bg-white" /></label>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-black text-navy-900">{text.register.password}<input required minLength={6} type="password" value={parentDetails.password} onChange={(event) => updateParentDetails('password', event.target.value)} className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 outline-none focus:border-sky-400 focus:bg-white" /></label>
            <label className="text-sm font-black text-navy-900">{text.register.confirmPassword}<input required minLength={6} type="password" value={parentDetails.confirmation} onChange={(event) => updateParentDetails('confirmation', event.target.value)} className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 outline-none focus:border-sky-400 focus:bg-white" /></label>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-black text-navy-900">{text.register.childName}<span className="ms-2 font-bold text-slate-400">{text.register.optional}</span><input value={parentDetails.childName} onChange={(event) => updateParentDetails('childName', event.target.value)} className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 outline-none focus:border-sky-400 focus:bg-white" /></label>
            <label className="text-sm font-black text-navy-900">{text.register.childAge}<span className="ms-2 font-bold text-slate-400">{text.register.optional}</span><input value={parentDetails.childAge} onChange={(event) => updateParentDetails('childAge', event.target.value)} placeholder="6–8" className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-sky-50/50 px-4 py-3.5 outline-none focus:border-sky-400 focus:bg-white" /></label>
          </div>
          <button type="submit" className="mt-7 w-full rounded-2xl bg-hero-red px-6 py-4 font-black text-white shadow-[0_7px_0_#b51b21] transition hover:-translate-y-0.5 hover:bg-red-700 active:translate-y-1">{text.register.finish}</button>
        </form>}

        {error && <p role="alert" className="mx-auto mt-5 max-w-xl rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-black text-hero-red">{error}</p>}
        <p className="mt-8 text-center text-sm font-bold text-slate-600">{text.register.already} <Link to="/login" className="font-black text-hero-red hover:underline">{text.register.login}</Link></p>
      </section>
    </div>
  </main>
}
