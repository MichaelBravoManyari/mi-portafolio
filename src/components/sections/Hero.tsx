import { Download } from 'lucide-react'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import { Container } from '../ui/Container'
import { HudFrame } from '../ui/HudFrame'
import { LinkButton } from '../ui/Button'

export function Hero() {
  const { dict, t } = useLanguage()

  return (
    <section id="top" aria-labelledby="hero-name" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Único gradiente del sitio: un brillo tenue detrás de la ficha. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklab,var(--color-shield)_14%,transparent),transparent_65%)]"
      />
      <Container className="relative">
        <HudFrame animated size="1.75rem" color="var(--color-shield)" className="p-6 sm:p-10 lg:p-14">
          <div className="grid animate-hud-content gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <p className="font-display text-lg font-semibold text-shield">{t(profile.role)}</p>
              <h1
                id="hero-name"
                className="mt-3 font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl"
              >
                {profile.name}
              </h1>
              <p className="mt-6 text-justify max-w-[54ch] text-lg leading-relaxed hyphens-auto text-muted sm:text-xl">{t(profile.tagline)}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <LinkButton href="#projects">{dict.hero.ctaProjects}</LinkButton>
                <LinkButton href="#contact" variant="ghost">
                  {dict.hero.ctaContact}
                </LinkButton>
                {profile.resumeUrl && (
                  <LinkButton href={profile.resumeUrl} variant="ghost" download>
                    <Download size={18} aria-hidden="true" />
                    {dict.hero.downloadCv}
                  </LinkButton>
                )}
              </div>
            </div>

            <PlayerStats />
          </div>
        </HudFrame>
      </Container>
    </section>
  )
}

/** Ficha de jugador: datos reales del perfil presentados como pantalla de selección. */
function PlayerStats() {
  const { dict, t } = useLanguage()
  const rowLabel = 'font-display text-sm font-semibold text-muted'

  return (
    <dl className="grid gap-5 border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
      <div>
        <dt className={rowLabel}>{dict.hero.classLabel}</dt>
        <dd className="mt-1 text-lg">{t(profile.role)}</dd>
      </div>
      <div>
        <dt className={rowLabel}>{dict.hero.stackLabel}</dt>
        <dd className="mt-2">
          <ul className="flex flex-wrap gap-1.5">
            {profile.mainStack.map((tech) => (
              <li key={tech} className="bg-surface-2 px-2.5 py-1 text-sm">
                {tech}
              </li>
            ))}
          </ul>
        </dd>
      </div>
      <div>
        <dt className={rowLabel}>{dict.hero.statusLabel}</dt>
        <dd className="mt-1 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`size-2.5 ${profile.available ? 'bg-xp shadow-[0_0_10px_var(--color-xp)]' : 'bg-muted'}`}
          />
          {profile.available ? dict.hero.available : dict.hero.unavailable}
        </dd>
      </div>
      {profile.location && (
        <div>
          <dt className={rowLabel}>{dict.hero.locationLabel}</dt>
          <dd className="mt-1">{t(profile.location)}</dd>
        </div>
      )}
    </dl>
  )
}
