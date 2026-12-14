import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { CTASection } from '@/components/ui/CTASection'
import { Accordion, type AccordionItemData } from '@/components/ui/Accordion'
import { FaqJsonLd } from '@/components/seo/JsonLd'
import { SITE } from '@/lib/constants'
import { CORE_FEATURES, OPERATOR_FEATURES } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Help & FAQ',
  description:
    'Answers to common questions about ResCommand, getting started, pricing & billing, features, integrations, and support.',
  path: '/help',
})

interface HelpGroup {
  heading: string
  items: { question: string; answer: string }[]
}

const HELP: HelpGroup[] = [
  {
    heading: 'Getting Started',
    items: [
      {
        question: 'How do I sign up?',
        answer:
          'Pick a plan on the pricing page and create your account. You pay for the first month at sign-up and you’re in right away. Prefer to see it first? Book a demo and we’ll walk you through it.',
      },
      {
        question: 'Is there a free trial?',
        answer:
          'No. You pay for your first month when you sign up. There’s no contract and no setup fee, and you can cancel anytime. Watch the 2-minute demo or book a walkthrough if you want to see it before you buy.',
      },
      {
        question: 'What does the onboarding process look like?',
        answer:
          'We help you invite your team, build your first schedule, and set up your counts and checklists. Duffers was up and running in a day.',
      },
      {
        question: 'Do you offer a demo first?',
        answer:
          'Absolutely. Book a 20-minute demo and we’ll walk you through the features that matter most to your operation.',
      },
    ],
  },
  {
    heading: 'Pricing & Billing',
    items: [
      {
        question: 'What’s included in each plan?',
        answer:
          `Core ($99 a month): ${CORE_FEATURES.join(', ')}. Operator ($199 a month): ${OPERATOR_FEATURES.join(', ')}.`,
      },
      {
        question: 'Can I change plans anytime?',
        answer:
          'Yes — upgrade or downgrade whenever you need. Changes take effect on your next billing cycle and we prorate the difference.',
      },
      {
        question: 'Do you offer annual discounts?',
        answer: 'No. Plans are billed monthly. There is no annual plan.',
      },
      {
        question: 'What happens if I cancel?',
        answer:
          'You can cancel anytime — no contracts, no cancellation fees. Your data stays available for export through the end of your billing period.',
      },
      {
        question: 'Do you have volume discounts for multi-unit operators?',
        answer:
          'Operator covers up to 35 team members at one shop. If your team is bigger than that, contact us.',
      },
    ],
  },
  {
    heading: 'Features & Functionality',
    items: [
      {
        question: 'Can I import my current scheduling data?',
        answer:
          'No. You invite your team, then build the first schedule in the app.',
      },
      {
        question: 'Is ResCommand mobile-friendly?',
        answer:
          'Yes. The schedule, checklists, and inventory counts work on a phone.',
      },
      {
        question: 'Can I set up different user permissions?',
        answer:
          'Yes — assign roles so owners, managers, and staff each see exactly what they need and nothing they don’t.',
      },
      {
        question: 'How do I add recipes to the system?',
        answer:
          'Add recipes and SOPs. Donut production suggests how many to make today, including catering.',
      },
      {
        question: 'Can I customize par sheets?',
        answer:
          'You count each item and build an order list. Copy order puts that list on the clipboard.',
      },
    ],
  },
  {
    heading: 'Integration & API',
    items: [
      {
        question: 'Does ResCommand connect to other tools?',
        answer:
          'Yesterday’s sales and labor come in with your POS. We do not connect to accounting, and a plan does not include custom integrations.',
      },
      {
        question: 'Is there an API?',
        answer:
          'Managers can create API tokens in the app. That is not a custom integration, and it is not limited to Operator.',
      },
      {
        question: 'Can I export my data?',
        answer: 'Always. Your data is yours — export it anytime in standard formats.',
      },
    ],
  },
  {
    heading: 'Support & Account',
    items: [
      {
        question: 'How do I contact support?',
        answer: `Email us at ${SITE.supportEmail} and we’ll get back to you quickly. Operator plans include priority support.`,
      },
      {
        question: 'What’s your response time?',
        answer:
          'We aim to respond within one business day — faster for Operator customers and anything time-sensitive on the floor.',
      },
      {
        question: 'Do you offer training?',
        answer:
          'Yes. Onboarding includes hands-on setup help, and we have guides plus live support whenever you need a refresher.',
      },
      {
        question: 'Can I change my account password?',
        answer: 'Anytime, from your account settings. Reach out if you ever get locked out and we’ll help.',
      },
    ],
  },
]

export default function HelpPage() {
  const allFaqs = HELP.flatMap((group) => group.items)

  return (
    <>
      <FaqJsonLd items={allFaqs} />

      <PageHero
        eyebrow="Help Center"
        title="How Can We Help?"
        subtitle="Answers to common questions about ResCommand."
      />

      <Section>
        <div className="flex max-w-3xl flex-col gap-16">
          {HELP.map((group) => (
            <div key={group.heading} className="flex flex-col gap-4">
              <h2 className="text-label font-medium uppercase text-grey">{group.heading}</h2>
              <Accordion items={group.items as AccordionItemData[]} allowMultiple />
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Still Have Questions?"
        copy="Reach out to our team. We're here to help."
        primaryLabel="Email Support"
        primaryHref={`mailto:${SITE.supportEmail}`}
      />
    </>
  )
}
