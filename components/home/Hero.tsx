import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Label } from '@/components/ui/SectionHeading'
import { AppShot } from '@/components/ui/AppShot'
import { signupUrl } from '@/lib/links'

const CHIPS = ['No contract', 'Built at Duffers Donuts', 'On every phone in the shop']

/** Homepage hero: the outcome, two real screens on a tinted stage, and a way to buy it. */
export function Hero() {
  return (
    <section className="pt-12 sm:pt-16 lg:pt-[72px]">
      <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-11">
        <div className="flex flex-col items-start gap-6 lg:pb-[72px]">
          <Label>For donut shops, bakeries, caf&eacute;s and small restaurants</Label>
          <h1 className="text-hero text-balance">
            Your shop, running at <em className="script-accent">its best.</em>
          </h1>
          <p className="text-[1.3rem] font-semibold leading-tight text-ink-2">
            Make the right amount. Run every shift. Know your numbers.
          </p>
          <p className="max-w-[60ch] text-lead text-ink-2">
            ResCommand is the assistant that helps you run an efficient, profitable shop: what to
            make, who to schedule, what to order.
          </p>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
            <Button href={signupUrl()}>Get started &rarr;</Button>
            <Button href="/demo" variant="secondary">
              Book a demo
            </Button>
            <Button href="/#video" variant="link" className="px-1.5">
              Watch the 2-minute demo
            </Button>
          </div>
          <ul className="check-list flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-grey">
            {CHIPS.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <p className="text-small text-grey">From $99 a month. Cancel anytime.</p>
        </div>

        {/* Tinted stage with two tilted phones, as in The Range's hero */}
        <div
          className="relative mx-auto h-[400px] w-full min-w-0 max-w-[560px] overflow-hidden rounded-[28px] sm:h-[460px] lg:mx-0 lg:h-[540px] lg:max-w-none lg:self-end lg:rounded-b-none"
          style={{ background: 'radial-gradient(closest-side at 50% 55%, var(--tint), transparent 100%)' }}
        >
          <div className="absolute left-[6%] top-[70px] w-[170px] -rotate-[4deg] drop-shadow-[0_26px_40px_rgba(11,13,18,0.25)] sm:w-[200px] lg:top-[86px] lg:w-[226px]">
            <AppShot
              screen="batches"
              alt="ResCommand production screen: donuts to make today and a tray plan by flavor"
              sizes="230px"
              className="rounded-[18px] lg:rounded-[22px]"
              priority
            />
          </div>
          <div className="absolute left-[44%] top-[28px] z-[2] w-[170px] rotate-[3deg] drop-shadow-[0_26px_40px_rgba(11,13,18,0.28)] sm:w-[200px] lg:top-[40px] lg:w-[226px]">
            <AppShot
              screen="home"
              alt="ResCommand home screen on a phone: who is working today and their shifts"
              sizes="230px"
              className="rounded-[18px] lg:rounded-[22px]"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
