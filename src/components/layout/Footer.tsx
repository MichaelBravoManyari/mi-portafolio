import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import { Container } from '../ui/Container'

export function Footer() {
  const { dict } = useLanguage()
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {profile.name}. {dict.footer.builtWith}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-text">
          <ArrowUp size={16} aria-hidden="true" />
          {dict.footer.backToTop}
        </a>
      </Container>
    </footer>
  )
}
