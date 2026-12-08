interface SectionHeadingProps {
  id: string
  title: string
  subtitle?: string
}

export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <header className="mb-10 max-w-[68ch] sm:mb-12">
      <h2 id={id} className="flex items-center gap-3 font-display text-3xl font-bold sm:text-[2.5rem] sm:leading-tight">
        <span aria-hidden="true" className="h-[0.6em] w-1.5 bg-shield" />
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-lg text-muted">{subtitle}</p>}
    </header>
  )
}
