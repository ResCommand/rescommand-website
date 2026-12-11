import { Container } from '@/components/ui/Container'
import { OUTCOMES } from '@/lib/content'

/** Three outcomes under the hero, each topped with an accent rule, as on The Range. */
export function OutcomesSection() {
  return (
    <section aria-label="What ResCommand does">
      <Container className="grid gap-6 pt-14 md:grid-cols-3 md:gap-9">
        {OUTCOMES.map(({ title, copy }) => (
          <div key={title} className="flex flex-col gap-2 border-t-[3px] border-signal pt-[18px]">
            <h2 className="text-[1.9rem] leading-[1.02]">{title}</h2>
            <p className="text-grey">{copy}</p>
          </div>
        ))}
      </Container>
    </section>
  )
}
