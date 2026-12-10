import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ANSWERS } from '@/lib/content'

/** The questions an owner asks every day, each with what ResCommand does about it. */
export function AnswersSection() {
  return (
    <Section aria-labelledby="answers-heading">
      <SectionHeading
        eyebrow="Sound familiar?"
        title={<span id="answers-heading">The questions you answer every single day</span>}
        subtitle="ResCommand answers them before anyone has to ask you."
      />
      <dl className="mt-14 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
        {ANSWERS.map(({ question, answer }) => (
          <div key={question} className="flex flex-col gap-2 border-t border-line py-6">
            <dt className="text-body font-medium">&ldquo;{question}&rdquo;</dt>
            <dd className="text-[15px] text-grey">{answer}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
