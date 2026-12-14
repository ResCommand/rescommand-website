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
  screenshot?: 'schedule' | 'batches' | 'checklists' | 'home'
  problem: string
  solution: string
  benefit: string
  bullets: string[]
}

export const FEATURES: FeatureItem[] = [
  {
    title: 'Scheduling',
    short: 'The week’s schedule, with a note when a shift changes.',
    slug: 'scheduling',
    screen: 'Team schedule — this week',
    screenshot: 'schedule',
    problem:
      'The schedule lives in a spreadsheet or a group text. When a shift changes, someone still shows up for the old one.',
    solution:
      'You build the week in ResCommand. Change a shift and each person gets one note with what changed for them. You invite the team into the app.',
    benefit: 'The schedule on the phone matches the one you published.',
    bullets: ['Scheduling with shift updates', 'Team invites'],
  },
  {
    title: 'Checklists',
    short: 'Opening and closing tasks by role, plus temperature logs.',
    slug: 'checklists',
    screen: 'Opening checklist and temperature log',
    screenshot: 'checklists',
    problem: 'Opening and closing tasks sit on a clipboard, or in someone’s memory.',
    solution:
      'Checklists are tied to each role. You can see who checked off what, and when. Temperature logs sit with those checklists.',
    benefit: 'The record has a name and a time.',
    bullets: ['Checklists by role', 'Temperature logs'],
  },
  {
    title: 'Inventory and ordering',
    short: 'Counts, an order list you can copy, and a photo import.',
    slug: 'inventory',
    screen: 'Inventory count and order list',
    problem: 'The order gets built from a printed sheet, or from memory.',
    solution:
      'You count what you have and build an order list. Copy order puts that list on the clipboard. You can also start a count from a photo.',
    benefit: 'The order comes from the count you just took.',
    bullets: ['Inventory counts', 'Order lists, with Copy order', 'AI photo inventory import'],
  },
  {
    title: 'Recipes and production',
    short: 'Recipes, SOPs, a suggested make count, and catering.',
    slug: 'recipes',
    screen: 'Donuts to make today',
    screenshot: 'batches',
    problem: 'Recipes live in a notebook. What to make today depends on who is in the kitchen.',
    solution:
      'Recipes and SOPs are in the app. Donut production suggests how many to make today, including catering. Menu planning is there too.',
    benefit: 'The person on the line can follow the recipe and the number for today.',
    bullets: ['Recipes and SOPs', 'Donut production suggestions', 'Catering orders', 'Menu planning'],
  },
  {
    title: 'Home',
    short: 'Who is working, and yesterday’s sales and labor with your POS.',
    slug: 'home',
    screen: 'Home',
    screenshot: 'home',
    problem: 'Yesterday’s sales and labor live in the POS, and you add them up later.',
    solution: 'The Home screen shows who is working, and yesterday’s sales and labor with your POS.',
    benefit: 'You see the day without building a spreadsheet.',
    bullets: ['Home dashboard', 'Sales and labor with your POS'],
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
    copy: 'Inventory counts and an order list, and yesterday’s sales and labor on your home screen, with your POS.',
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
    answer: 'You count inventory and build an order list. Copy order puts that list on the clipboard.',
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
    answer: 'Yesterday’s sales and labor are on your home screen, with your POS.',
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
  { before: 'Par sheets printed six months ago', after: 'Inventory counts and an order list you can copy' },
  { before: 'Recipes in a notebook and in people’s heads', after: 'Recipes and SOPs anyone on the line can follow' },
  { before: 'Cleaning and temp logs on a clipboard', after: 'Checklists and temperature logs that record who did what' },
  { before: 'Catering orders on sticky notes', after: 'Every catering order and its status in one list' },
  { before: 'Sunday night adding up the week', after: 'Sales and labor on your home screen, with your POS' },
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
    copy: 'Everyone gets it on their phone. Duffers was up and running in a day.',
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

/**
 * The only plan lists. Pricing cards, the comparison table, and the help answer
 * all read these. Copy them onto the app sign-up cards as-is.
 * Checked against ResCommand/rescommand (signup fallback + prisma/seed.ts, and
 * the dashboard nav). Dropped "Dedicated account manager" and "Custom
 * integrations" (copy only, no product). Dropped multi-location (no locations
 * model). Social media planner is a real page and stays on Operator, as seeded.
 */
export const CORE_FEATURES = [
  '1 location',
  'Up to 15 team members',
  'Scheduling with shift updates',
  'Checklists by role',
  'Inventory counts and order lists',
  'Recipes and SOPs',
  'Team invites',
  'Home dashboard',
  'Donut production suggestions and catering',
  'Sales and labor with your POS',
  'Temperature logs',
  'AI photo inventory import',
  'Menu planning',
  'Email support',
] as const

export const OPERATOR_FEATURES = [
  'Everything in Core',
  'Up to 35 team members',
  'Social media planner',
  'Priority support',
] as const

// Prices match the plans the app sells at sign-up (plan_pricings): Core $99, Operator $199.
export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Core',
    plan: 'core',
    price: '$99',
    cadence: '/mo',
    blurb: 'For one shop.',
    cta: 'Get started',
    featured: true,
    highlights: [...CORE_FEATURES],
  },
  {
    name: 'Operator',
    plan: 'operator',
    price: '$199',
    cadence: '/mo',
    blurb: 'For a bigger team at one shop.',
    cta: 'Get started',
    highlights: [...OPERATOR_FEATURES],
  },
]

export const PRICING_COMPARISON: PricingFeatureRow[] = [
  { label: 'Locations', starter: '1', pro: '1' },
  { label: 'Team members', starter: 'Up to 15', pro: 'Up to 35' },
  ...CORE_FEATURES.filter(
    (item) => item !== '1 location' && item !== 'Up to 15 team members',
  ).map((label) => ({ label, starter: true as const, pro: true as const })),
  ...OPERATOR_FEATURES.filter(
    (item) => item !== 'Everything in Core' && item !== 'Up to 35 team members',
  ).map((label) => ({ label, starter: false as const, pro: true as const })),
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
    question: 'Is there a setup fee?',
    answer: 'Never. No setup fees, no onboarding fees, no contracts. You can cancel anytime.',
  },
  {
    question: 'What if my team is bigger than 35?',
    answer:
      'We’ve got you. Contact us and we’ll put together a plan sized to your group.',
  },
]
