import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { CTASection } from '@/components/ui/CTASection'
import { FeatureDetail } from '@/components/features/FeatureDetail'
import { FEATURES } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Features',
  description:
    'Scheduling with shift updates, checklists, inventory counts and order lists, recipes and SOPs, donut production and catering, and sales and labor with your POS.',
  path: '/features',
})

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="What the app does"
        subtitle="Scheduling, checklists, inventory, recipes, production, and the numbers from your POS. For one shop."
      />

      {FEATURES.map((feature, index) => (
        <Section key={feature.slug}>
          <FeatureDetail feature={feature} reverse={index % 2 === 1} />
        </Section>
      ))}

      <CTASection
        title="Ready to see it in action?"
        copy="Book a 20-minute demo and we'll walk you through the features that matter most to your operation."
      />
    </>
  )
}
