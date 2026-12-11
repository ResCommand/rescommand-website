// tailwind.config.ts
// ResCommand Design System - Tailwind Configuration
// White page, heavy type, one accent. Values live in styles/theme.css.

import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

const huge = { lineHeight: '1.02', letterSpacing: '-0.035em', fontWeight: '800' }

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Channel form so opacity modifiers (bg-paper/90) work
        paper: 'rgb(var(--paper-rgb) / <alpha-value>)',
        wash: 'var(--wash)',
        night: 'var(--night)',
        tint: { DEFAULT: 'var(--tint)', line: 'var(--tint-line)' },
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
        'ink-2': 'var(--ink-2)',
        eyebrow: 'var(--eyebrow)',
        grey: {
          DEFAULT: 'var(--grey)', // Supporting text
          light: 'var(--grey-light)', // Metadata, captions
        },
        line: 'var(--line)', // Hairline dividers
        ghost: 'var(--ghost)', // Faint layered background word
        signal: {
          DEFAULT: 'var(--signal)', // Buttons, links, active nav — nothing else
          hover: 'var(--signal-hover)',
        },
        'on-signal': 'var(--on-signal)', // Text on a filled button
        link: {
          DEFAULT: 'var(--link)', // Link text (underlined in the signal color)
          hover: 'var(--link-hover)',
        },
        danger: 'var(--danger)', // Form errors only
      },
      fontFamily: {
        sans: ['var(--font-spartan)', 'Avenir Next', ...defaultTheme.fontFamily.sans],
        script: ['var(--font-pacifico)', 'Brush Script MT', 'cursive'],
      },
      fontSize: {
        // Huge lines — one per section
        hero: ['clamp(2.7rem, 6.4vw, 4.8rem)', { ...huge, lineHeight: '0.98' }],
        huge: ['clamp(2rem, 4vw, 3.1rem)', huge],
        lead: ['1.2rem', { lineHeight: '1.5' }],

        // Everything else stays small
        body: ['18px', { lineHeight: '1.5' }],
        small: ['15px', { lineHeight: '1.5' }],
        label: ['12.5px', { lineHeight: '1.4', letterSpacing: '0.18em' }],
      },
      maxWidth: {
        container: '1200px',
        text: '640px',
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      boxShadow: {
        accent: '0 8px 24px var(--shadow)',
        phone: '0 26px 50px rgba(11, 13, 18, 0.28)',
      },
      backgroundImage: {
        night: 'var(--night-gradient)',
      },
      transitionDuration: {
        DEFAULT: '150ms',
      },
      screens: {
        xs: '320px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    // Custom component utilities for common layout patterns
    function ({ addComponents }: { addComponents: (components: Record<string, unknown>) => void }) {
      addComponents({
        // Centered, max-width container with a 16px mobile gutter
        '.container-safe': {
          '@apply mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8': {},
        },
        // Full-width section with generous vertical rhythm
        '.section': {
          '@apply w-full py-16 sm:py-20 lg:py-24': {},
        },
      })
    },
  ],
}

export default config
