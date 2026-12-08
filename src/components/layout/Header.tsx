import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Container } from '../ui/Container'
import { LanguageToggle } from './LanguageToggle'
import { SECTION_IDS, navLabel } from './navigation'

export function Header() {
  const { dict } = useLanguage()
  const active = useActiveSection(SECTION_IDS)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 768 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const links = SECTION_IDS.map((id) => (
    <li key={id}>
      <a
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? 'location' : undefined}
        className="relative block py-2 text-muted transition-colors hover:text-text aria-[current]:text-text md:py-1"
      >
        {navLabel(dict, id)}
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 left-0 h-0.5 bg-shield transition-all duration-300 ${
            active === id ? 'w-full' : 'w-0'
          }`}
        />
      </a>
    </li>
  ))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold">
          <span aria-hidden="true" className="size-2.5 bg-xp" />
          {profile.name}
        </a>

        <nav aria-label={dict.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-7">{links}</ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center border border-line text-text md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <nav
        id="mobile-nav"
        aria-label={dict.a11y.mainNav}
        hidden={!open}
        className="border-t border-line bg-bg md:hidden"
      >
        <Container>
          <ul className="flex flex-col py-3 text-lg">{links}</ul>
        </Container>
      </nav>
    </header>
  )
}
