/**
 * Marketing content data — problems, features, pricing, testimonials, FAQs.
 * Kept here so the same source feeds the home, features, pricing, and help pages.
 */
export interface FeatureItem {
  title: string
  short: string
  slug: string
  /** App screen to show for this feature (phone-frame screenshot). */
  screen: string
  /** Real app screen from /public/images/app. Nothing is shown until one exists. */
  screenshot?: 'schedule' | 'batches' | 'checklists'
  problem: string
  solution: string
  benefit: string
  bullets: string[]
  /** Optional guide linked from this feature on /features. */
  guide?: { href: string; label: string }
}

export const FEATURES: FeatureItem[] = [
  {
    title: 'Team Scheduling',
    short: 'Mobile-friendly schedule builder. Alerts, shifts, auto-assignments.',
    slug: 'team-scheduling',
    screen: 'Team schedule — this week',
    screenshot: 'schedule',
    problem:
      'Schedules live in spreadsheets and group texts. Changes get lost, shifts go uncovered, and no-shows blindside you.',
    solution:
      'A drag-and-drop builder your team checks from their phones. Publish once and everyone sees their shifts instantly — with SMS alerts when anything changes.',
    benefit: 'Your team sees their schedule the moment it changes. No more group texts, no more guessing.',
    bullets: [
      'Drag-and-drop shift building',
      'SMS alerts for schedule changes',
      'Self-service availability picking',
      'Overtime flagging before it costs you',
    ],
    guide: {
      href: '/guides/how-to-build-a-weekly-staff-schedule',
      label: 'How to build a weekly staff schedule',
    },
  },
  {
    title: 'Inventory & Par',
    short: 'Real-time inventory levels vs. par sheets. Know what’s running low.',
    slug: 'inventory-par',
    screen: 'Inventory — count to par',
    problem:
      "Par sheets are printed and outdated. You only learn you're out of something when a customer orders it.",
    solution:
      'Live stock levels checked against your pars, with usage trends and low-stock alerts so you reorder at the right time — not too early, not too late.',
    benefit: 'You always know what to order and when. Less waste, fewer 86s, tighter food cost.',
    bullets: [
      'Live stock levels',
      'Par sheet comparison',
      'Usage trending over time',
      'Low-stock alerts',
    ],
  },
  {
    title: 'Recipes, Prep & Yield',
    short: 'Standardized recipes, prep schedules, yield tracking.',
    slug: 'recipes-prep',
    screen: 'Prep list — today’s batches',
    screenshot: 'batches',
    problem:
      'Recipes live in notebooks and people’s heads. Consistency depends on who showed up that morning.',
    solution:
      'Standardized recipes with prep schedules and yield tracking, so every batch comes out the same — no matter who is on the line.',
    benefit: 'Consistent product every shift, and a prep plan your whole team can follow.',
    bullets: [
      'Standardized recipes',
      'Prep scheduling',
      'Yield tracking',
      'Batch documentation',
    ],
  },
  {
    title: 'Compliance & Docs',
    short: 'Digital logs for cleaning, temps, SOPs. Built-in workflows.',
    slug: 'compliance',
    screen: 'Opening checklist & temp log',
    screenshot: 'checklists',
    problem:
      'Cleaning logs and temperature checks are on clipboards — or in someone’s memory. Audits become a scramble.',
    solution:
      'Digital logs for temperatures, cleaning, and SOPs with built-in workflows, so the record is captured as the work happens and you stay audit-ready.',
    benefit: 'Walk into any inspection with a complete, timestamped record already in hand.',
    bullets: [
      'Temperature logs',
      'Cleaning checklists',
      'SOP tracking',
      'Audit-ready documentation',
    ],
  },
]

export interface Testimonial {
  quote: string
  name: string
  role: string
  initials: string
  /** Stand-in copy, not a real customer. Hidden on the site until replaced. */
  placeholder?: boolean
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'I finally know my food cost without spending Sunday night in a spreadsheet. The par alerts alone paid for it.',
    name: 'Sample Owner',
    role: 'Owner-Operator, Multi-Unit Café',
    initials: 'SO',
    placeholder: true,
  },
  {
    quote:
      'Our last health inspection took ten minutes because every log was already there, timestamped and organized.',
    name: 'Sample Manager',
    role: 'General Manager, Neighborhood Bakery',
    initials: 'SM',
    placeholder: true,
  },
]

/** The three outcomes under the homepage hero; the answers below are grouped by them. */
export const OUTCOMES = [
  {
    title: 'Make the right amount.',
    copy: 'A suggested batch count for today from your usual day, catering and a buffer, and recipes anyone can follow.',
  },
  {
    title: 'Run every shift.',
    copy: 'The schedule on every phone, and opening and closing checklists tied to each role.',
  },
  {
    title: 'Know your numbers.',
    copy: 'Counts against par, low stock flagged, and yesterday’s sales and labor cost on your home screen.',
  },
] as const

/** Daily questions an owner fields, and what the app does about each, grouped by outcome. */
export const ANSWERS: { question: string; answer: string; outcome: 0 | 1 | 2 }[] = [
  {
    outcome: 0,
    question: 'How many batches do we make today?',
    answer:
      'ResCommand suggests the number from your usual day, today’s catering and a buffer, then turns it into a tray plan.',
  },
  {
    outcome: 1,
    question: 'Who’s opening tomorrow?',
    answer:
      'The week’s schedule is on every phone. Change a shift and each person gets one note with what changed for them.',
  },
  {
    outcome: 1,
    question: 'Did anyone check the fryer oil?',
    answer:
      'Opening and closing checklists are tied to each role, and you can see who checked off what and when.',
  },
  {
    outcome: 2,
    question: 'Are we out of that again?',
    answer:
      'Count against your pars and low stock is flagged, so you reorder before a customer finds out for you.',
  },
  {
    outcome: 0,
    question: 'What’s going out for catering this week?',
    answer:
      'Every catering order sits in one list with its status: quoted, confirmed, invoiced, paid, delivered.',
  },
  {
    outcome: 2,
    question: 'How did we do yesterday?',
    answer:
      'Sales, tickets, average ticket and labor cost are on your home screen. No Sunday night in a spreadsheet.',
  },
]

/** Real app screens shown on the homepage (images in /public/images/app). */
export const SCREENS: {
  screen: 'batches' | 'schedule' | 'checklists' | 'catering'
  title: string
  copy: string
  alt: string
}[] = [
  {
    screen: 'batches',
    title: 'It tells you how many batches to make',
    copy: 'A suggested number for today, and the trays to fill.',
    alt: 'ResCommand production screen: donuts to make today and a tray plan by flavor',
  },
  {
    screen: 'schedule',
    title: 'Build the week in minutes',
    copy: 'Shifts by day, time-off requests and swaps in one place.',
    alt: 'ResCommand team schedule for the week with shifts by person',
  },
  {
    screen: 'checklists',
    title: 'Checklists tied to each role',
    copy: 'See who checked off what, and when.',
    alt: 'ResCommand opening checklist with tasks checked off by named staff',
  },
  {
    screen: 'catering',
    title: 'Every catering order in one place',
    copy: 'Quoted, confirmed, invoiced and paid, at a glance.',
    alt: 'ResCommand catering list with upcoming orders and their status',
  },
]

/** The founder's own words. Do not edit without asking him. */
export const FOUNDER_QUOTE = {
  quote:
    'I didn’t intend to build software. I just needed the right tools and the right insight to make our shop as efficient and profitable as possible.',
  name: 'Shawn Garrison',
  role: 'Founder, Duffers Donuts and ResCommand',
}

export const BEFORE_AFTER = [
  { before: 'The schedule in a spreadsheet and a group text', after: 'One schedule on every phone' },
  { before: 'Par sheets printed six months ago', after: 'Counts against par, with low stock flagged' },
  { before: 'Recipes in a notebook and in people’s heads', after: 'Standard recipes and batch sizes anyone can follow' },
  { before: 'Cleaning and temp logs on a clipboard', after: 'Checklists that record who did what' },
  { before: 'Catering orders on sticky notes', after: 'Every order and its status in one list' },
  { before: 'Sunday night adding up the week', after: 'Sales and labor cost on your home screen' },
]

/** The separate tools the before/after section strikes through. */
export const JUGGLED_TOOLS = [
  'Group texts',
  'Spreadsheets',
  'Printed par sheets',
  'Recipe notebooks',
  'Clipboards',
  'Sticky notes',
]

/**
 * Real numbers from Duffers Donuts for the homepage proof block, e.g.
 * { value: '120', label: 'recipes' }. Empty until the shop supplies them:
 * the block stays hidden rather than showing made-up figures.
 */
export const DUFFERS_STATS: { value: string; label: string }[] = []

export const START_STEPS = [
  {
    title: 'Pick a plan and create your account',
    copy: 'You pay for the first month and you’re in. No contract, no setup fee, cancel anytime.',
  },
  {
    title: 'Bring what you already have',
    copy: 'Upload your recipes and inventory sheets and the import builds them out. Stuck? We help you set it up.',
  },
  {
    title: 'Add your team and publish the first schedule',
    copy: 'Everyone gets it on their phone. Most shops are up and running within a day.',
  },
]

export interface PricingTier {
  name: string
  /** Plan key the app's sign-up understands (`/signup?plan=`). */
  plan: 'core' | 'operator'
  price: string
  cadence: string
  blurb: string
  cta: string
  featured?: boolean
  highlights: string[]
}

export interface PricingFeatureRow {
  label: string
  starter: string | boolean
  pro: string | boolean
}

// Keep these in step with the plans the app sells at sign-up (plan_pricings).
export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Core',
    plan: 'core',
    price: '$99',
    cadence: '/mo',
    blurb: 'Everything one shop needs to run like a big operation.',
    cta: 'Get started',
    highlights: [
      '1 location',
      'Up to 15 team members',
      'Scheduling, inventory, recipes, production sheets & SOPs',
      'AI recipe & inventory import',
      'Email support',
    ],
  },
  {
    name: 'Operator',
    plan: 'operator',
    price: '$199',
    cadence: '/mo',
    blurb: 'For bigger teams and operators with more than one shop.',
    cta: 'Get started',
    featured: true,
    highlights: [
      'Multiple locations',
      'Up to 35 team members',
      'Everything in Core',
      'Social media planner',
      'Priority support',
    ],
  },
]

export const PRICING_COMPARISON: PricingFeatureRow[] = [
  { label: 'Locations', starter: '1', pro: 'Multiple' },
  { label: 'Team Members', starter: 'Up to 15', pro: 'Up to 35' },
  { label: 'Scheduling', starter: true, pro: true },
  { label: 'Inventory & Par', starter: true, pro: true },
  { label: 'Recipes & Production Sheets', starter: true, pro: true },
  { label: 'SOPs & Checklists', starter: true, pro: true },
  { label: 'AI Recipe & Inventory Import', starter: true, pro: true },
  { label: 'Social Media Planner', starter: false, pro: true },
  { label: 'Priority Support', starter: false, pro: true },
]

export const PRICING_FAQ = [
  {
    question: 'Is there a free trial?',
    answer:
      'No. You pay for your first month when you sign up. There is no contract and no setup fee, and you can cancel anytime. If you want to see it before you buy, watch the 2-minute demo or book a walkthrough with us.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Pick a plan, create your account, and pay for the first month. You land in your own workspace with a short setup checklist: bring in your recipes and inventory, add your team, and build your first schedule.',
  },
  {
    question: 'Can I change plans anytime?',
    answer:
      'Yes. Upgrade or downgrade whenever you need to. Changes take effect on your next billing cycle and we prorate the difference.',
  },
  {
    question: 'Do you offer discounts for annual billing?',
    answer:
      'We do — annual plans save you roughly two months versus paying monthly. Reach out and we’ll set it up.',
  },
  {
    question: 'Is there a setup fee?',
    answer: 'Never. No setup fees, no onboarding fees, no contracts. You can cancel anytime.',
  },
  {
    question: 'What if my team is bigger than 35?',
    answer:
      'We’ve got you. Contact us and we’ll put together a plan sized to your group.',
  },
]
