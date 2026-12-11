import Image from 'next/image'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { DUFFERS_STATS, FOUNDER_QUOTE, TESTIMONIALS } from '@/lib/content'

/** Where ResCommand comes from: the shop it was built in, in that shop's own words. */
export function ProofSection() {
  const quote = TESTIMONIALS.find((t) => !t.placeholder)

  return (
    <Section divider={false} aria-labelledby="proof-heading">
      <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            eyebrow="Built at Duffers Donuts"
            title={<span id="proof-heading">Built in a working shop, not a boardroom.</span>}
          />
          <figure className="flex max-w-text flex-col gap-4">
            <blockquote className="text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-ink text-balance">
              &ldquo;{FOUNDER_QUOTE.quote}&rdquo;
            </blockquote>
            <figcaption className="text-small">
              <span className="block font-semibold text-ink">{FOUNDER_QUOTE.name}</span>
              <span className="block text-grey">{FOUNDER_QUOTE.role}</span>
            </figcaption>
          </figure>
          <p className="max-w-text text-lead text-ink-2">
            ResCommand started at Duffers Donuts, a scratch-made donut shop in Charleston. Every
            feature had to earn its place there first.
          </p>
          <Button href="/about" variant="link">
            Read how Duffers uses ResCommand →
          </Button>
        </div>

        <div className="flex flex-col gap-10">
          <Image
            src="/images/duffers-storefront.jpg"
            alt="A glazed donut held up in front of the Duffers Donuts storefront"
            width={768}
            height={1024}
            sizes="(min-width: 1024px) 420px, 90vw"
            className="aspect-[4/5] w-full max-w-[440px] rounded-[24px] object-cover shadow-phone"
          />
          {quote && (
            <figure className="flex flex-col gap-5 border-t border-line pt-6">
              <blockquote className="text-body text-ink">
                &ldquo;{quote.quote}&rdquo;
              </blockquote>
              <figcaption className="text-small">
                <span className="block font-medium text-ink">{quote.name}</span>
                <span className="block text-grey">{quote.role}</span>
              </figcaption>
            </figure>
          )}

          {DUFFERS_STATS.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-8 border-b border-line">
              {DUFFERS_STATS.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1 border-t border-line py-4">
                  <dt className="text-huge">{value}</dt>
                  <dd className="text-small text-grey">{label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </Section>
  )
}
