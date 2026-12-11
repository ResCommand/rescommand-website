import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { PricingCard } from '@/components/pricing/PricingCard'
import { PRICING_TIERS } from '@/lib/content'

/** Homepage pricing teaser: two tiers + link to the full pricing page. */
export function PricingPreview() {
  return (
    <Section id="pricing" tone="wash" divider={false} aria-labelledby="pricing-preview-heading">
      <SectionHeading
        centered
        eyebrow="Pricing"
        title={<span id="pricing-preview-heading">Simple, honest pricing.</span>}
        subtitle="Pay for the first month when you sign up. No contract, no setup fee, cancel anytime."
      />
      <PricingTiers />
      <p className="mx-auto mt-6 max-w-[860px] text-center text-[16.5px] text-grey">
        <b className="font-semibold text-ink">Month to month.</b> Change plans or cancel from Billing in the app.{' '}
        <Button href="/pricing" variant="link">
          See full pricing →
        </Button>
      </p>
    </Section>
  )
}

/** The two plans side by side; shared with the pricing page. */
export function PricingTiers() {
  return (
    <div className="mx-auto mt-12 grid max-w-[860px] gap-8 md:grid-cols-2 md:gap-5">
      {PRICING_TIERS.map((tier) => (
        <PricingCard key={tier.name} tier={tier} />
      ))}
    </div>
  )
}
