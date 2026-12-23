import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { defaultLanguage, languages, translations, type Language } from '../data/i18n'
import { pageTexts } from '../data/pageTexts'

// Nouvelle clé : l'ancienne enregistrait « fr » automatiquement, sans choix de l'utilisateur.
const storageKey = 'first-aid-language-choice'

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({
  language: defaultLanguage,
  setLanguage: () => undefined,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setCurrentLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem(storageKey)
    return languages.find((item) => item.value === saved)?.value ?? defaultLanguage
  })

  const setLanguage = (next: Language) => {
    localStorage.setItem(storageKey, next)
    setCurrentLanguage(next)
  }

  useEffect(() => {
    const current = languages.find((item) => item.value === language) ?? languages[0]
    document.documentElement.lang = current.locale
    document.documentElement.dir = current.direction
    document.title = pageTexts[language].common.siteName.join(' ')
  }, [language])

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext)
  const isRtl = language === 'ar'
  return { language, setLanguage, text: translations[language], page: pageTexts[language], arrow: isRtl ? '←' : '→', backArrow: isRtl ? '→' : '←' }
}
