import { Button } from '@/components/ui/Button'
import { AppShot } from '@/components/ui/AppShot'
import { cn } from '@/lib/utils'
import type { FeatureItem } from '@/lib/content'

interface FeatureDetailProps {
  feature: FeatureItem
  /** Alternates the screenshot side for rhythm down the page. */
  reverse?: boolean
}

/** One feature per screen: huge line, problem → solution → benefit, hairline bullets, the app. */
export function FeatureDetail({ feature, reverse: reverseProp = false }: FeatureDetailProps) {
  // Without a screenshot there is no second column to alternate with.
  const reverse = reverseProp && Boolean(feature.screenshot)

  return (
    <div
      id={feature.slug}
      className={cn(
        'grid scroll-mt-24 items-center gap-14 lg:gap-20',
        feature.screenshot && 'lg:grid-cols-[minmax(0,1fr)_300px]',
      )}
    >
      <div className={cn('flex flex-col items-start gap-6', reverse && 'lg:order-2')}>
        <h2 className="text-huge text-balance">{feature.title}</h2>

        <div className="flex max-w-text flex-col gap-3 text-[16.5px] text-grey">
          <p>
            <span className="font-semibold text-ink">The problem: </span>
            {feature.problem}
          </p>
          <p>
            <span className="font-semibold text-ink">How we solve it: </span>
            {feature.solution}
          </p>
          <p>
            <span className="font-semibold text-ink">What that means for you: </span>
            {feature.benefit}
          </p>
        </div>

        <ul className="check-list flex w-full max-w-text flex-col gap-2.5 rounded-md border border-line bg-paper p-6 text-[16.5px]">
          {feature.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <Button href="/demo" variant="link">
          See demo →
        </Button>
        {feature.guide && (
          <Button href={feature.guide.href} variant="link">
            {feature.guide.label}
          </Button>
        )}
      </div>

      {feature.screenshot && (
        <div className={cn(reverse && 'lg:order-1')}>
          <AppShot screen={feature.screenshot} alt={`ResCommand app: ${feature.screen}`} className="mx-auto" />
        </div>
      )}
    </div>
  )
}
