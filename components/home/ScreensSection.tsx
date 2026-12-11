import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { AppShot } from '@/components/ui/AppShot'
import { SCREENS } from '@/lib/content'

/** Four real screens side by side, so the product is on the page and not only described. */
export function ScreensSection() {
  return (
    <Section tone="wash" divider={false} aria-labelledby="screens-heading">
      <SectionHeading
        eyebrow="The app"
        title={<span id="screens-heading">One app. On every phone in the shop.</span>}
        subtitle="What to make, who is on, and what has to get done, for the owner and for the person opening at 4 AM."
      />
      <ul className="mt-11 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
        {SCREENS.map(({ screen, title, copy, alt }) => (
          <li key={screen} className="flex flex-col gap-5">
            <AppShot screen={screen} alt={alt} sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 80vw" />
            <div className="flex flex-col gap-1">
              <h3 className="text-[1.15rem] font-bold leading-tight">{title}</h3>
              <p className="text-[16px] text-grey">{copy}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Button href="/features" variant="link">
          See every feature →
        </Button>
      </div>
    </Section>
  )
}
