import type { SocialLink } from '../../data/types'
import { SocialIcon } from '../icons/SocialIcon'
import { ExternalLink } from '../ui/ExternalLink'

const linkClass =
  'inline-flex min-h-11 items-center gap-2.5 border border-line px-4 py-2 transition-colors hover:border-shield hover:text-shield'

export function SocialLinks({ links, className = '' }: { links: SocialLink[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap content-start gap-3 ${className}`}>
      {links.map((link) => (
        <li key={link.kind}>
          {link.kind === 'email' ? (
            <a href={link.href} className={linkClass}>
              <SocialIcon kind={link.kind} />
              {link.label}
            </a>
          ) : (
            <ExternalLink href={link.href} className={linkClass}>
              <SocialIcon kind={link.kind} />
              {link.label}
            </ExternalLink>
          )}
        </li>
      ))}
    </ul>
  )
}
