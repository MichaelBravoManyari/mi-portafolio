import type { SkillLevel } from '../../data/types'
import { useLanguage } from '../../i18n/useLanguage'

/** Nivel como pips (3 / 2 / 1) + texto, para no depender solo del color. */
const PIPS: Record<SkillLevel, number> = { mastered: 3, using: 2, learning: 1 }

export function LevelBadge({ level }: { level: SkillLevel }) {
  const { dict } = useLanguage()
  const filled = PIPS[level]
  return (
    <span className="inline-flex shrink-0 items-center gap-2 text-sm whitespace-nowrap text-muted">
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`h-2.5 w-1.5 ${n <= filled ? (level === 'learning' ? 'bg-xp' : 'bg-shield') : 'bg-line'}`}
          />
        ))}
      </span>
      {dict.skills.levels[level]}
    </span>
  )
}
