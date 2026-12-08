import { Check, Copy, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useLanguage } from '../../i18n/useLanguage'
import { Button, LinkButton } from '../ui/Button'
import { Container } from '../ui/Container'
import { HudFrame } from '../ui/HudFrame'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialLinks } from './SocialLinks'

export function Contact() {
  const { dict } = useLanguage()
  const { status, copy } = useCopyToClipboard()
  const otherLinks = socials.filter((s) => s.kind !== 'email')

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="contact-title" title={dict.contact.title} subtitle={dict.contact.subtitle} />

        <HudFrame size="1.25rem" color="var(--color-shield)" className="bg-surface p-6 sm:p-10">
          <p className="font-display text-2xl font-bold break-all sm:text-4xl">{profile.email}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" />
              {dict.contact.sendEmail}
            </LinkButton>
            <Button variant="ghost" onClick={() => copy(profile.email)}>
              {status === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              {status === 'copied' ? dict.contact.copied : dict.contact.copyEmail}
            </Button>
          </div>
          <p aria-live="polite" className="mt-3 min-h-6 text-sm text-muted">
            {status === 'copied' && dict.contact.copied}
            {status === 'error' && dict.contact.copyFailed}
          </p>

          {otherLinks.length > 0 && (
            <div className="mt-6 border-t border-line pt-6">
              <p className="mb-4 text-muted">{dict.contact.elsewhere}</p>
              <SocialLinks links={otherLinks} />
            </div>
          )}
        </HudFrame>
      </Container>
    </section>
  )
}
