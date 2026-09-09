import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { languages, translations, type Language } from '../data/i18n'

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({
  language: 'fr',
  setLanguage: () => undefined,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('first-aid-language') as Language | null
    return saved && languages.some((item) => item.value === saved) ? saved : 'fr'
  })

  useEffect(() => {
    const current = languages.find((item) => item.value === language) ?? languages[0]
    localStorage.setItem('first-aid-language', language)
    document.documentElement.lang = language
    document.documentElement.dir = current.direction
  }, [language])

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext)
  return { language, setLanguage, text: translations[language] }
}
