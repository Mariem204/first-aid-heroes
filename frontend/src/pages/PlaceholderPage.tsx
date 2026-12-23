import { useLanguage } from '../contexts/LanguageContext'

type PlaceholderPageProps = { name: 'dashboard' | 'about' | 'notFound' }

export function PlaceholderPage({ name }: PlaceholderPageProps) {
  const { page } = useLanguage()
  const description = name === 'notFound' ? page.placeholder.notFoundText : page.placeholder.soon

  return <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8"><div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-sky-100 sm:p-12"><p className="text-sm font-extrabold uppercase tracking-widest text-red-500">{page.common.siteName.join(' ')}</p><h1 className="mt-3 text-3xl font-black text-navy-900 sm:text-4xl">{page.placeholder[name]}</h1><p className="mx-auto mt-4 max-w-xl text-slate-600">{description}</p></div></section>
}
