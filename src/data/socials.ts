import type { SocialLink } from './types'
import { profile } from './profile'

export const socials: SocialLink[] = [
  { kind: 'github', label: 'GitHub', href: 'https://github.com/MichaelBravoManyari' },
  { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/michael-nick-bravo-manyari-9a09761b3/' },
  { kind: 'email', label: 'Email', href: `mailto:${profile.email}` },
]

export const githubUrl = socials.find((s) => s.kind === 'github')?.href
