import { createContext } from 'react'
import type { Dictionary, Locale, Localized } from './types'

export interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  /** Diccionario de textos de la interfaz para el idioma activo. */
  dict: Dictionary
  /** Resuelve un texto localizado de los archivos de datos. */
  t: <T>(value: Localized<T>) => T
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
