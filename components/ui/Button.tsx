import Link from 'next/link'
import { forwardRef } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'link'
type Size = 'sm' | 'md'

const base =
  'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:opacity-50 disabled:pointer-events-none'

// Pill buttons that lift a pixel on hover, as on The Range.
const pill = 'rounded-full border-[1.5px] font-semibold optical-pad transition-[transform,background-color,border-color] hover:-translate-y-px'

const variants: Record<Variant, string> = {
  primary: `${pill} border-transparent bg-signal text-on-signal shadow-accent hover:bg-signal-hover`,
  secondary: `${pill} border-line bg-paper text-ink hover:border-ink/40`,
  link: 'min-h-[44px] font-semibold text-link underline decoration-signal decoration-2 underline-offset-4 hover:text-link-hover',
}

const sizes: Record<Size, string> = {
  sm: 'h-11 px-5 text-[15.5px]',
  md: 'h-[52px] px-7 text-[17px]',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> {
  href?: undefined
}

interface ButtonAsLink extends CommonProps {
  href: string
  external?: boolean
}

type ButtonProps = ButtonAsButton | ButtonAsLink

/**
 * Polymorphic button — renders a styled `<button>` or an `<a>`/`next/link`
 * when an `href` is supplied. `primary` is the filled accent pill, `secondary`
 * the outlined pill beside it, and `link` underlined text for everything else.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, children, ...props },
  ref,
) {
  const classes = cn(base, variants[variant], variant !== 'link' && sizes[size], className)

  if ('href' in props && props.href !== undefined) {
    const { href, external, ...rest } = props as ButtonAsLink
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
          {children}
        </a>
      )
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  const buttonProps = props as ButtonAsButton
  return (
    <button ref={ref} className={classes} {...buttonProps}>
      {children}
    </button>
  )
})
