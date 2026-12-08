import { skillGroups } from '../../data/skills'
import type { SkillLevel } from '../../data/types'
import { useLanguage } from '../../i18n/useLanguage'
import { Container } from '../ui/Container'
import { LevelBadge } from '../ui/LevelBadge'
import { SectionHeading } from '../ui/SectionHeading'

const LEVELS: SkillLevel[] = ['mastered', 'using', 'learning']

export function Skills() {
  const { dict, t } = useLanguage()
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-line bg-surface/40 py-20 sm:py-28">
      <Container>
        <SectionHeading id="skills-title" title={dict.skills.title} subtitle={dict.skills.subtitle} />

        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2" aria-label={dict.skills.legend} role="note">
          {LEVELS.map((level) => (
            <LevelBadge key={level} level={level} />
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.id} className="border border-line bg-surface p-6">
              <h3 className="font-display text-xl font-bold">{t(group.title)}</h3>
              <ul className="mt-5 space-y-3">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center justify-between gap-3">
                    <span>{skill.name}</span>
                    <LevelBadge level={skill.level} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
