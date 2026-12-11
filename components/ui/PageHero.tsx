import type { ReactNode } from 'react'
import { Container } from './Container'
import { Label } from './SectionHeading'

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  children?: ReactNode
}

/** Inner-page hero: tiny label, one huge line, one small supporting line. */
export function PageHero({ eyebrow, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Soft accent glow in the corner, like the tinted stage behind The Range's phones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full"
        style={{ background: 'radial-gradient(closest-side, var(--tint), transparent)' }}
      />
      <Container className="relative pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pt-24">
        <div className="flex flex-col items-start gap-6">
          {eyebrow && <Label>{eyebrow}</Label>}
          <h1 className="max-w-4xl text-hero text-balance">{title}</h1>
          {subtitle && <p className="max-w-[60ch] text-lead text-ink-2">{subtitle}</p>}
          {children}
        </div>
      </Container>
    </section>
  )
}
