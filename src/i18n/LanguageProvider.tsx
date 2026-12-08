import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LanguageContext, type LanguageContextValue } from './LanguageContext'
import { LOCALES, type Locale, type Localized } from './types'
import { es } from './es'
import { en } from './en'

const STORAGE_KEY = 'portfolio:locale'
const dictionaries = { es, en }

function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

function getInitialLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isLocale(stored)) return stored
  } catch {
    // localStorage puede no estar disponible (modo privado); se usa el idioma del navegador.
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)
  const dict = dictionaries[locale]

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignorado: la preferencia solo dura esta sesión.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = dict.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', dict.meta.description)
  }, [locale, dict])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      dict,
      t: <T,>(localized: Localized<T>) => localized[locale],
    }),
    [locale, setLocale, dict],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
