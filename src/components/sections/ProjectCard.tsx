import { ExternalLink as ExternalLinkIcon } from 'lucide-react'
import type { Project } from '../../data/types'
import { useLanguage } from '../../i18n/useLanguage'
import { GithubIcon } from '../icons/BrandIcons'
import { ExternalLink } from '../ui/ExternalLink'
import { HudFrame } from '../ui/HudFrame'
import { TechTag } from '../ui/TechTag'

const actionClass = 'inline-flex min-h-11 items-center gap-2 font-semibold text-shield hover:text-text transition-colors'

export function ProjectCard({ project }: { project: Project }) {
  const { dict, t } = useLanguage()
  return (
    <HudFrame
      as="article"
      size="0.75rem"
      className="flex h-full flex-col bg-surface transition-colors duration-200 hover:bg-surface-2"
    >
      {project.image && (
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="aspect-video w-full border-b border-line object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-display text-sm font-semibold text-xp">{dict.projects.filters[project.category]}</p>
        <h3 className="mt-1 font-display text-2xl font-bold">{project.title}</h3>
        <p className="mt-3 text-justify leading-relaxed hyphens-auto text-muted">{t(project.description)}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tech.map((tech) => (
            <TechTag key={tech} name={tech} />
          ))}
        </ul>
        {(project.repoUrl || project.demoUrl) && (
          <div className="mt-auto flex gap-6 pt-6">
            {project.repoUrl && (
              <ExternalLink href={project.repoUrl} className={actionClass}>
                <GithubIcon size={18} />
                {dict.projects.code}
                <span className="sr-only">: {project.title}</span>
              </ExternalLink>
            )}
            {project.demoUrl && (
              <ExternalLink href={project.demoUrl} className={actionClass}>
                <ExternalLinkIcon size={18} aria-hidden="true" />
                {dict.projects.demo}
                <span className="sr-only">: {project.title}</span>
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </HudFrame>
  )
}
