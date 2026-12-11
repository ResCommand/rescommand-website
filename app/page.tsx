import { Hero } from '@/components/home/Hero'
import { OutcomesSection } from '@/components/home/OutcomesSection'
import { AnswersSection } from '@/components/home/AnswersSection'
import { ScreensSection } from '@/components/home/ScreensSection'
import { BeforeAfterSection } from '@/components/home/BeforeAfterSection'
import { ProofSection } from '@/components/home/ProofSection'
import { VideoSection } from '@/components/home/VideoSection'
import { StartSection } from '@/components/home/StartSection'
import { PricingPreview } from '@/components/home/PricingPreview'
import { CTASection } from '@/components/ui/CTASection'
import { SITE } from '@/lib/constants'
import { signupUrl } from '@/lib/links'
import { pageMetadata } from '@/lib/seo'

const homeTitle = `${SITE.name} | Your shop, running at its best.`

export const metadata = {
  ...pageMetadata({
    title: homeTitle,
    description:
      'ResCommand is the assistant that helps you run an efficient, profitable shop: what to make, who to schedule, what to order. From $99 a month, no contract.',
    path: '/',
  }),
  // Absolute so the layout template does not append the brand name again.
  title: { absolute: homeTitle },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <OutcomesSection />
      <BeforeAfterSection />
      <ScreensSection />
      <AnswersSection />
      <ProofSection />
      <VideoSection />
      <StartSection />
      <PricingPreview />
      <CTASection
        title="Ready to run better?"
        copy="Pick a plan and you’re in today. Or book a demo and we’ll walk you through it."
        primaryLabel="Get started"
        primaryHref={signupUrl()}
        secondaryLabel="Book a demo"
        secondaryHref="/demo"
      />
    </>
  )
}
