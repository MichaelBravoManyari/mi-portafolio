import type { CSSProperties, ElementType, ReactNode } from 'react'

const CORNERS = ['tl', 'tr', 'bl', 'br'] as const

interface HudFrameProps {
  children: ReactNode
  as?: ElementType
  className?: string
  /** Tamaño de cada esquina. */
  size?: string
  /** Color de las esquinas (una variable CSS o un color). */
  color?: string
  /** Anima las esquinas al montar (solo se usa en el hero). */
  animated?: boolean
}

/** Contenedor con esquinas de mira de HUD. Es la firma visual del sitio. */
export function HudFrame({
  children,
  as: Tag = 'div',
  className = '',
  size = '1rem',
  color = 'var(--color-line)',
  animated = false,
}: HudFrameProps) {
  const style = { '--hud-size': size, '--hud-color': color } as CSSProperties
  return (
    <Tag className={`relative ${className}`} style={style}>
      {CORNERS.map((pos) => (
        <span
          key={pos}
          data-pos={pos}
          aria-hidden="true"
          className={`hud-corner ${animated ? 'animate-hud-corner' : ''}`}
        />
      ))}
      {children}
    </Tag>
  )
}
