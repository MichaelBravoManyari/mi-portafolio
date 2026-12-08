import type { ProjectCategory } from '../../data/types'
import { useLanguage } from '../../i18n/useLanguage'

export type ProjectFilterValue = ProjectCategory | 'all'
const FILTERS: ProjectFilterValue[] = ['all', 'android', 'backend', 'frontend']

interface ProjectFilterProps {
  value: ProjectFilterValue
  onChange: (value: ProjectFilterValue) => void
}

export function ProjectFilter({ value, onChange }: ProjectFilterProps) {
  const { dict } = useLanguage()
  return (
    <div role="group" aria-label={dict.projects.filterLabel} className="mb-8 flex flex-wrap gap-2">
      {FILTERS.map((filter) => {
        const active = filter === value
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(filter)}
            className={`min-h-10 border px-4 font-display text-sm font-semibold transition-colors ${
              active ? 'border-shield bg-shield/10 text-shield' : 'border-line text-muted hover:text-text'
            }`}
          >
            {dict.projects.filters[filter]}
          </button>
        )
      })}
    </div>
  )
}
