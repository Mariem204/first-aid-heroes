import { useLanguage } from '../contexts/LanguageContext'
import { adultTexts } from '../data/adult/texts'

export function EmergencyNumbers({ className = '' }: { className?: string }) {
  const { language } = useLanguage()
  return <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-4 ${className}`}>{adultTexts[language].home.numbers.map(([number, name]) => <li key={number}><a href={`tel:${number}`} className="block h-full rounded-2xl bg-white/10 px-4 py-3 text-white transition hover:bg-white/20"><strong className="block text-3xl font-black text-yellow-300">{number}</strong><span className="font-bold">{name}</span></a></li>)}</ul>
}
