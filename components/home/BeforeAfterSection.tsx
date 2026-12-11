import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BEFORE_AFTER, JUGGLED_TOOLS } from '@/lib/content'

/** The pile of tools a small shop runs on, next to what replaces it: two cards, as on The Range. */
export function BeforeAfterSection() {
  return (
    <Section divider={false} aria-labelledby="before-after-heading">
      <SectionHeading
        eyebrow="How most shops run today"
        title={<span id="before-after-heading">Six things you juggle. One place to run them.</span>}
        subtitle="Running a shop is a hundred small calls a day, and most of them live in a group text, a clipboard and somebody’s memory."
      />
      <div className="mt-11 grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-3.5 rounded-lg border border-dashed border-[#cbd5e1] bg-[#f8fafc] p-6 sm:p-10">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.18em] text-grey">Before</p>
          <h3 className="text-[1.5rem] font-bold leading-tight">A clipboard and a group text</h3>
          <ul className="dash-list flex flex-col gap-[11px] text-[17px] text-grey">
            {BEFORE_AFTER.map(({ before }) => (
              <li key={before}>{before}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3.5 rounded-lg border border-signal bg-paper p-6 shadow-accent sm:p-10">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.18em] text-eyebrow">With ResCommand</p>
          <h3 className="text-[1.5rem] font-bold leading-tight">One app on every phone in the shop</h3>
          <ul className="check-list flex flex-col gap-[11px] text-[17px]">
            {BEFORE_AFTER.map(({ after }) => (
              <li key={after}>{after}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-7 text-label font-bold uppercase text-eyebrow">Tools shops usually juggle separately</p>
      <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Tools ResCommand replaces">
        {JUGGLED_TOOLS.map((tool) => (
          <li
            key={tool}
            className="optical-pad rounded-full border border-tint-line bg-tint px-4 pb-[7px] text-[16px] font-medium text-ink-2 line-through decoration-signal"
          >
            {tool}
          </li>
        ))}
      </ul>
    </Section>
  )
}
