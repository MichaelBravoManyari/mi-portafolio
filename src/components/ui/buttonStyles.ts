export type ButtonVariant = 'primary' | 'ghost'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 font-display text-[0.95rem] font-semibold tracking-wide transition-colors duration-200 [clip-path:polygon(0.6rem_0,100%_0,100%_calc(100%-0.6rem),calc(100%-0.6rem)_100%,0_100%,0_0.6rem)]'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-shield text-bg hover:bg-text',
  ghost: 'bg-surface-2 text-text hover:bg-line',
}

/** Clases compartidas por <Button> y <LinkButton>: esquinas cortadas al estilo HUD. */
export function buttonClasses(variant: ButtonVariant = 'primary', extra = '') {
  return `${base} ${variants[variant]} ${extra}`
}
