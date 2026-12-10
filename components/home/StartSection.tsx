import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Label } from '@/components/ui/SectionHeading'
import { START_STEPS } from '@/lib/content'
import { signupUrl } from '@/lib/links'

/** What happens after "Get started", so signing up is not a leap into an empty system. */
export function StartSection() {
  return (
    <Section aria-labelledby="start-heading">
      <SectionHeading
        eyebrow="Getting started"
        title={<span id="start-heading">Up and running this week</span>}
        subtitle="You don’t start from a blank screen, and you don’t set it up alone."
      />
      <ol className="mt-14 grid gap-x-10 md:grid-cols-3">
        {START_STEPS.map(({ title, copy }, index) => (
          <li key={title} className="flex flex-col gap-2 border-t border-line py-6">
            <Label>Step {index + 1}</Label>
            <h3 className="text-body font-medium">{title}</h3>
            <p className="text-[15px] text-grey">{copy}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6">
        <Button href={signupUrl()}>Get started</Button>
        <Button href="/demo" variant="link">
          Talk to us first
        </Button>
      </div>
    </Section>
  )
}
