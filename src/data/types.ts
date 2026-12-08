import type { Localized } from '../i18n/types'

export type ProjectCategory = 'android' | 'backend' | 'frontend'
export type SkillLevel = 'mastered' | 'using' | 'learning'
export type SocialKind = 'github' | 'linkedin' | 'email' | 'website'

export interface Profile {
  name: string
  role: Localized
  tagline: Localized
  /** Párrafos de la sección "Perfil". */
  about: Localized<string[]>
  mainStack: string[]
  email: string
  location?: Localized
  available: boolean
  /** Ruta a un PDF en /public, p. ej. '/cv.pdf'. Si se omite, no se muestra el botón. */
  resumeUrl?: string
}

export interface Project {
  id: string
  title: string
  description: Localized
  category: ProjectCategory
  tech: string[]
  repoUrl?: string
  demoUrl?: string
  /** Ruta a una captura en /public, p. ej. '/projects/mi-app.webp'. */
  image?: string
}

export interface Skill {
  name: string
  level: SkillLevel
}

export interface SkillGroup {
  id: string
  title: Localized
  skills: Skill[]
}

export interface Service {
  id: string
  icon: 'smartphone' | 'globe' | 'server'
  title: Localized
  description: Localized
  stack: string[]
}

export interface SocialLink {
  kind: SocialKind
  label: string
  href: string
}
