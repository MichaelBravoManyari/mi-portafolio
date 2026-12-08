import { Globe, Server, Smartphone, type LucideIcon } from 'lucide-react'
import { services } from '../../data/services'
import type { Service } from '../../data/types'
import { useLanguage } from '../../i18n/useLanguage'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { TechTag } from '../ui/TechTag'

const ICONS: Record<Service['icon'], LucideIcon> = {
  smartphone: Smartphone,
  globe: Globe,
  server: Server,
}

export function Services() {
  const { dict, t } = useLanguage()
  return (
    <section id="services" aria-labelledby="services-title" className="border-y border-line bg-surface/40 py-20 sm:py-28">
      <Container>
        <SectionHeading id="services-title" title={dict.services.title} subtitle={dict.services.subtitle} />
        <ul className="grid gap-px bg-line md:grid-cols-3">
          {services.map((service) => {
            const Icon = ICONS[service.icon]
            return (
              <li key={service.id} className="flex flex-col bg-bg p-7 sm:p-8">
                <Icon size={28} strokeWidth={1.75} className="text-shield" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-bold">{t(service.title)}</h3>
                <p className="mt-3 text-justify leading-relaxed hyphens-auto text-muted">{t(service.description)}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {service.stack.map((tech) => (
                    <TechTag key={tech} name={tech} />
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
