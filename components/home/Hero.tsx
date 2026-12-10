import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Label } from '@/components/ui/SectionHeading'
import { AppShot } from '@/components/ui/AppShot'
import { signupUrl } from '@/lib/links'

// Faint oversized phrase behind the headline, like the app login.
const BACKDROP = ['Open to', 'close.']

/** Homepage hero: the outcome, the product on a phone, and a way to buy it. */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -left-[0.05em] top-4 select-none whitespace-nowrap text-[clamp(120px,22vw,330px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-ghost sm:top-8"
      >
        {BACKDROP[0]}
        <br />
        {BACKDROP[1]}
      </p>

      <Container className="relative pb-20 pt-14 sm:pb-28 sm:pt-24 lg:pt-28">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          <div className="flex flex-col items-start gap-6">
            <Label>For donut shops, bakeries, caf&eacute;s and small restaurants</Label>
            <h1 className="max-w-4xl text-hero text-balance">Your shop, running at its best.</h1>
            <p className="max-w-text text-body text-grey">
              ResCommand is the assistant that helps you run an efficient, profitable shop: what to
              make, who to schedule, what to order.
            </p>
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6">
              <Button href={signupUrl()}>Get started</Button>
              <Button href="/demo" variant="link">
                Book a demo
              </Button>
              <Button href="/#video" variant="link">
                Watch the 2-minute demo
              </Button>
            </div>
            <p className="text-small text-grey">From $99 a month. No contract. Cancel anytime.</p>
          </div>

          <AppShot
            screen="home"
            alt="ResCommand home screen on a phone: who is working today and their shifts"
            className="mx-auto"
            priority
          />
        </div>
      </Container>
    </section>
  )
}
