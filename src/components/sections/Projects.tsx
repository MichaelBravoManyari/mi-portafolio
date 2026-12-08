import { useMemo, useState } from 'react'
import { projects } from '../../data/projects'
import { githubUrl } from '../../data/socials'
import { useLanguage } from '../../i18n/useLanguage'
import { GithubIcon } from '../icons/BrandIcons'
import { Container } from '../ui/Container'
import { HudFrame } from '../ui/HudFrame'
import { LinkButton } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCard } from './ProjectCard'
import { ProjectFilter, type ProjectFilterValue } from './ProjectFilter'

export function Projects() {
  const { dict } = useLanguage()
  const [filter, setFilter] = useState<ProjectFilterValue>('all')

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="projects-title" title={dict.projects.title} subtitle={dict.projects.subtitle} />

        {projects.length === 0 ? (
          <HudFrame className="border border-dashed border-line px-6 py-12 sm:px-10">
            <h3 className="font-display text-2xl font-bold">{dict.projects.emptyTitle}</h3>
            <p className="mt-3 max-w-[60ch] text-muted">{dict.projects.emptyBody}</p>
            {githubUrl && (
              <LinkButton href={githubUrl} target="_blank" rel="noopener noreferrer" className="mt-7">
                <GithubIcon size={18} />
                {dict.projects.emptyCta}
                <span className="sr-only"> {dict.a11y.opensInNewTab}</span>
              </LinkButton>
            )}
          </HudFrame>
        ) : (
          <>
            <ProjectFilter value={filter} onChange={setFilter} />
            <p aria-live="polite" className="sr-only">
              {visible.length} / {projects.length}
            </p>
            {visible.length === 0 ? (
              <p className="text-muted">{dict.projects.emptyFilter}</p>
            ) : (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visible.map((project) => (
                  <li key={project.id}>
                    <ProjectCard project={project} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </Container>
    </section>
  )
}
