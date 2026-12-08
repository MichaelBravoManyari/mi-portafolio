import { useLanguage } from '../../i18n/useLanguage'
import { LOCALES } from '../../i18n/types'

export function LanguageToggle() {
  const { locale, setLocale, dict } = useLanguage()
  return (
    <div role="group" aria-label={dict.a11y.changeLanguage} className="flex border border-line">
      {LOCALES.map((code) => {
        const active = code === locale
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={`min-h-9 min-w-10 px-2 font-display text-sm font-semibold transition-colors ${
              active ? 'bg-line text-text' : 'text-muted hover:text-text'
            }`}
          >
            {code.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
