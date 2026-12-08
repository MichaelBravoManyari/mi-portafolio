import { profile } from '../../data/profile'
import { socials } from '../../data/socials'
import { useLanguage } from '../../i18n/useLanguage'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialLinks } from './SocialLinks'

export function About() {
  const { dict, t } = useLanguage()
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="about-title" title={dict.about.title} subtitle={dict.about.subtitle} />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,68ch)_1fr]">
          <div className="space-y-5 text-justify text-lg leading-relaxed hyphens-auto">
            {t(profile.about).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <SocialLinks links={socials} className="lg:justify-self-end" />
        </div>
      </Container>
    </section>
  )
}
