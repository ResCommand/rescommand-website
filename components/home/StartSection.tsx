import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { START_STEPS } from '@/lib/content'
import { signupUrl } from '@/lib/links'

/** What happens after "Get started", so signing up is not a leap into an empty system. */
export function StartSection() {
  return (
    <Section divider={false} aria-labelledby="start-heading">
      <SectionHeading
        eyebrow="Getting started"
        title={<span id="start-heading">Up and running this week.</span>}
        subtitle="You don’t start from a blank screen, and you don’t set it up alone."
      />
      <ol className="mt-11 grid gap-[18px] md:grid-cols-3">
        {START_STEPS.map(({ title, copy }, index) => (
          <li key={title} className="flex flex-col gap-2.5 rounded-lg border border-line bg-paper p-6 sm:p-7">
            {/* Numbered accent circle, as on The Range */}
            <span
              aria-hidden="true"
              className="optical-pad mb-1 grid h-[38px] w-[38px] place-items-center rounded-full bg-signal font-extrabold text-on-signal"
            >
              {index + 1}
            </span>
            <h3 className="text-[1.2rem] font-bold leading-tight">
              <span className="sr-only">Step {index + 1}: </span>
              {title}
            </h3>
            <p className="text-[16px] text-grey">{copy}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap items-center gap-3.5">
        <Button href={signupUrl()}>Get started</Button>
        <Button href="/demo" variant="secondary">
          Talk to us first
        </Button>
      </div>
    </Section>
  )
}
