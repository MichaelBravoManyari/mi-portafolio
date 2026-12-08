import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { buttonClasses, type ButtonVariant } from './buttonStyles'

interface VariantProp {
  variant?: ButtonVariant
}

export function Button({
  variant,
  className,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & VariantProp) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />
}

export function LinkButton({
  variant,
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & VariantProp & { href: string }) {
  return <a className={buttonClasses(variant, className)} {...props} />
}
