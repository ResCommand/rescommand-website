import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Label } from '@/components/ui/SectionHeading'
import { BEFORE_AFTER } from '@/lib/content'

/** The pile of tools a small shop runs on, next to what replaces each one. */
export function BeforeAfterSection() {
  return (
    <Section aria-labelledby="before-after-heading">
      <SectionHeading
        eyebrow="Before and after"
        title={<span id="before-after-heading">Six things you juggle. One place to run them.</span>}
      />
      <div className="mt-14 max-w-4xl">
        <div className="hidden grid-cols-2 gap-x-10 pb-3 md:grid">
          <Label>How it runs now</Label>
          <Label>With ResCommand</Label>
        </div>
        <ul className="border-b border-line">
          {BEFORE_AFTER.map(({ before, after }) => (
            <li key={before} className="grid gap-x-10 gap-y-1 border-t border-line py-4 text-[15px] md:grid-cols-2">
              <span className="text-grey-light line-through decoration-grey-light/60">{before}</span>
              <span className="font-medium">{after}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
