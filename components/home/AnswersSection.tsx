import { Section } from '@/components/ui/Section'
import { SectionHeading, Label } from '@/components/ui/SectionHeading'
import { ANSWERS, OUTCOMES } from '@/lib/content'

/**
 * The questions an owner asks every day, on the night-blue band: one column per
 * outcome, each question a white card with what ResCommand does about it.
 */
export function AnswersSection() {
  return (
    <Section tone="night" divider={false} aria-labelledby="answers-heading">
      <SectionHeading
        eyebrow="Sound familiar?"
        title={<span id="answers-heading">The questions you answer every single day.</span>}
        subtitle="ResCommand answers them before anyone has to ask you."
      />
      <div className="mt-11 grid gap-[18px] md:grid-cols-3">
        {OUTCOMES.map(({ title }, column) => (
          <div key={title} className="flex flex-col gap-3.5">
            <Label>{title.replace(/\.$/, '')}</Label>
            <dl className="contents">
              {ANSWERS.filter((a) => a.outcome === column).map(({ question, answer }) => (
                <div key={question} className="flex flex-1 flex-col gap-1.5 rounded-[14px] bg-white/[0.97] p-[22px] pb-5 text-ink">
                  <dt className="text-[1.2rem] font-bold leading-tight text-ink">&ldquo;{question}&rdquo;</dt>
                  <dd className="text-[16px] text-slate-500">{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  )
}
