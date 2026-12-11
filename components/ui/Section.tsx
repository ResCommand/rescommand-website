import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Container } from './Container'

interface SectionProps {
  className?: string
  containerClassName?: string
  /** When false, children are rendered without the inner Container wrapper. */
  contained?: boolean
  /** Hairline divider above the section. On by default; off for the first section on a page. */
  divider?: boolean
  /** Background: white, the light wash, or the night-blue band. */
  tone?: 'paper' | 'wash' | 'night'
  id?: string
  children: ReactNode
  'aria-labelledby'?: string
}

/** Full-width vertical section: white with a hairline above, or a wash / night band. */
export function Section({
  className,
  containerClassName,
  contained = true,
  divider = true,
  tone = 'paper',
  id,
  children,
  ...rest
}: SectionProps) {
  // A colored band separates itself; only white-on-white sections need the hairline.
  const hairline = divider && contained && tone === 'paper'
  return (
    <section
      id={id}
      data-tone={tone}
      className={cn(
        'section',
        hairline && 'pt-0 sm:pt-0 lg:pt-0',
        tone === 'wash' && 'bg-wash',
        tone === 'night' && 'night bg-night text-white',
        className,
      )}
      {...rest}
    >
      {contained ? (
        <Container className={cn(hairline && 'border-t border-line pt-16 sm:pt-20 lg:pt-24', containerClassName)}>
          {children}
        </Container>
      ) : (
        children
      )}
    </section>
  )
}
