import { Section } from './Section'
import { Button } from './Button'

interface CTASectionProps {
  title: string
  copy?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
}

/** Closing call to action at the foot of most pages: an accent-bordered card, as on The Range. */
export function CTASection({
  title,
  copy,
  primaryLabel = 'Book a Demo',
  primaryHref = '/demo',
  secondaryLabel,
  secondaryHref,
}: CTASectionProps) {
  return (
    <Section divider={false}>
      <div className="grid items-center gap-8 rounded-[24px] border border-signal bg-paper p-7 shadow-accent sm:p-10 lg:grid-cols-[minmax(0,1.3fr)_auto] lg:gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="max-w-3xl text-huge text-balance">{title}</h2>
          {copy && <p className="max-w-[60ch] text-lead text-ink-2">{copy}</p>}
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
          <Button href={primaryHref}>{primaryLabel}</Button>
          {secondaryLabel && secondaryHref && (
            <Button href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </Section>
  )
}
