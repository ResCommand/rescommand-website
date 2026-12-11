import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  titleClassName?: string
  /** Center the heading block, for pricing and FAQ heads. */
  centered?: boolean
}

/** Accent eyebrow + one heavy line + one lead paragraph. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as: Heading = 'h2',
  className,
  titleClassName,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-4', centered ? 'items-center text-center' : 'items-start', className)}>
      {eyebrow && <Label>{eyebrow}</Label>}
      <Heading className={cn('max-w-3xl text-balance', Heading === 'h1' ? 'text-hero' : 'text-huge', titleClassName)}>
        {title}
      </Heading>
      {subtitle && <p className={cn('max-w-[60ch] text-lead text-ink-2', centered && 'mx-auto')}>{subtitle}</p>}
    </div>
  )
}

/** Small all-caps eyebrow in the accent — the only place all-caps is allowed. */
export function Label({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cn('text-label font-bold uppercase text-eyebrow', className)}>{children}</span>
}
