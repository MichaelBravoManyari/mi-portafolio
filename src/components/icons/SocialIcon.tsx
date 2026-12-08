import { Globe, Mail } from 'lucide-react'
import type { SocialKind } from '../../data/types'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export function SocialIcon({ kind, size = 20 }: { kind: SocialKind; size?: number }) {
  switch (kind) {
    case 'github':
      return <GithubIcon size={size} />
    case 'linkedin':
      return <LinkedinIcon size={size} />
    case 'email':
      return <Mail size={size} aria-hidden="true" />
    case 'website':
      return <Globe size={size} aria-hidden="true" />
  }
}
