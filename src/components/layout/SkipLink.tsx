import { useLanguage } from '../../i18n/useLanguage'

export function SkipLink() {
  const { dict } = useLanguage()
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-shield focus:px-4 focus:py-2 focus:font-semibold focus:text-bg"
    >
      {dict.a11y.skipToContent}
    </a>
  )
}
