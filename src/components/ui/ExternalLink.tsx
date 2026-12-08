import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useLanguage } from '../../i18n/useLanguage'

/** Enlace externo seguro que anuncia a lectores de pantalla que abre otra pestaña. */
export function ExternalLink({
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) {
  const { dict } = useLanguage()
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> {dict.a11y.opensInNewTab}</span>
    </a>
  )
}
