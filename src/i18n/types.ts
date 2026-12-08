export const LOCALES = ['es', 'en'] as const
export type Locale = (typeof LOCALES)[number]

/** Texto que debe existir en todos los idiomas. TypeScript obliga a rellenar ambos. */
export type Localized<T = string> = Record<Locale, T>

export interface Dictionary {
  meta: { title: string; description: string }
  a11y: {
    skipToContent: string
    mainNav: string
    openMenu: string
    closeMenu: string
    changeLanguage: string
    opensInNewTab: string
  }
  nav: {
    about: string
    skills: string
    projects: string
    services: string
    contact: string
  }
  hero: {
    classLabel: string
    stackLabel: string
    statusLabel: string
    locationLabel: string
    available: string
    unavailable: string
    ctaProjects: string
    ctaContact: string
    downloadCv: string
  }
  about: { title: string; subtitle: string }
  skills: {
    title: string
    subtitle: string
    levels: { mastered: string; using: string; learning: string }
    legend: string
  }
  projects: {
    title: string
    subtitle: string
    filterLabel: string
    filters: { all: string; android: string; backend: string; frontend: string }
    code: string
    demo: string
    emptyTitle: string
    emptyBody: string
    emptyCta: string
    emptyFilter: string
  }
  services: { title: string; subtitle: string }
  contact: {
    title: string
    subtitle: string
    sendEmail: string
    copyEmail: string
    copied: string
    copyFailed: string
    elsewhere: string
  }
  footer: { builtWith: string; backToTop: string }
}
