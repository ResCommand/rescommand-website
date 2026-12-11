import { Button } from '@/components/ui/Button'
import type { PricingTier } from '@/lib/content'
import { signupUrl } from '@/lib/links'
import { cn } from '@/lib/utils'

interface PricingCardProps {
  tier: PricingTier
  ctaHref?: string
}

/**
 * One plan as a bordered card, as on The Range: name, big price, check-marked
 * highlights, full-width button. The featured tier gets the accent border and tag.
 */
export function PricingCard({ tier, ctaHref = signupUrl(tier.plan) }: PricingCardProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col gap-4 rounded-lg border bg-paper px-6 pb-7 pt-8 sm:px-8',
        tier.featured ? 'border-[1.5px] border-signal shadow-accent' : 'border-line',
      )}
    >
      {tier.featured && (
        <span className="optical-pad absolute -top-[13px] left-7 rounded-full bg-signal px-3 pb-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-on-signal">
          Most popular
        </span>
      )}

      <h3 className="text-[14px] font-semibold uppercase tracking-[0.18em] text-grey">{tier.name}</h3>
      <p className="text-[16.5px] text-grey">{tier.blurb}</p>

      <p className="flex items-baseline gap-2 tabular-nums">
        <span className="text-[3.6rem] font-bold leading-none tracking-[-0.04em]">{tier.price}</span>
        <span className="text-[16px] text-grey">per month</span>
      </p>

      <ul className="check-list flex flex-1 flex-col gap-2 text-[16.5px]">
        {tier.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <Button href={ctaHref} variant={tier.featured ? 'primary' : 'secondary'} className="mt-2 w-full">
        {tier.cta}
      </Button>
    </div>
  )
}
