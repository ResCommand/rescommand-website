'use client'

import { useEffect, useState } from 'react'

/**
 * Temporary accent picker, kept on the live site so the owners can compare
 * colors before one is chosen. Remove this component (and its line in
 * app/layout.tsx) once a color is picked, and set it in styles/theme.css.
 */

interface Accent {
  name: string
  signal: string
  hover: string
  /** Text on a filled button. */
  on: string
  /** Link text and its hover: the accent itself when it is dark enough to read. */
  link: string
  linkHover: string
  /** Eyebrow labels and the script word: the accent, or a darker shade when it is too light for white. */
  eyebrow: string
}

const ACCENTS: Accent[] = [
  { name: 'Seven Goats red', signal: '#74141c', hover: '#5a0f15', on: '#ffffff', link: '#74141c', linkHover: '#5a0f15', eyebrow: '#74141c' },
  { name: 'Midnight navy', signal: '#1b2a4a', hover: '#121d35', on: '#ffffff', link: '#1b2a4a', linkHover: '#121d35', eyebrow: '#1b2a4a' },
  { name: 'Rust', signal: '#a3421c', hover: '#853415', on: '#ffffff', link: '#a3421c', linkHover: '#853415', eyebrow: '#a3421c' },
  { name: 'Gold', signal: '#f9ac3a', hover: '#e09a34', on: '#111111', link: '#111111', linkHover: '#7a4f00', eyebrow: '#8a5a00' },
  { name: 'Petrol', signal: '#1d4b55', hover: '#153a42', on: '#ffffff', link: '#1d4b55', linkHover: '#153a42', eyebrow: '#1d4b55' },
  { name: 'Espresso', signal: '#3a2a22', hover: '#2a1e18', on: '#ffffff', link: '#3a2a22', linkHover: '#2a1e18', eyebrow: '#3a2a22' },
]

const DEFAULT_INDEX = 3 // Gold, matching styles/theme.css
const STORAGE_KEY = 'rescommand-accent'

function apply(accent: Accent) {
  const root = document.documentElement.style
  root.setProperty('--signal', accent.signal)
  root.setProperty('--signal-hover', accent.hover)
  root.setProperty('--on-signal', accent.on)
  root.setProperty('--link', accent.link)
  root.setProperty('--link-hover', accent.linkHover)
  root.setProperty('--eyebrow', accent.eyebrow)
}

export function AccentPicker() {
  const [index, setIndex] = useState(DEFAULT_INDEX)

  // Restore the visitor's last pick on this device.
  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(STORAGE_KEY)
    } catch {}
    const found = ACCENTS.findIndex((a) => a.name === saved)
    if (found >= 0 && found !== DEFAULT_INDEX) {
      setIndex(found)
      apply(ACCENTS[found])
    }
  }, [])

  function pick(i: number) {
    setIndex(i)
    apply(ACCENTS[i])
    try {
      localStorage.setItem(STORAGE_KEY, ACCENTS[i].name)
    } catch {}
  }

  const current = ACCENTS[index]

  return (
    <div
      role="group"
      aria-label="Preview accent color"
      className="fixed bottom-4 right-4 z-[400] flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-small font-medium text-ink shadow-[0_12px_30px_rgba(17,17,17,0.18)]"
    >
      <output className="hidden whitespace-nowrap tabular-nums sm:block">
        {current.name} {current.signal}
      </output>
      {ACCENTS.map((accent, i) => (
        <button
          key={accent.name}
          type="button"
          title={accent.name}
          aria-label={accent.name}
          aria-pressed={i === index}
          onClick={() => pick(i)}
          style={{ background: accent.signal }}
          className={
            'h-7 w-7 rounded-full border-2 border-white ' +
            (i === index ? 'shadow-[0_0_0_2px_rgb(17,17,17)]' : 'shadow-[0_0_0_1px_#e4e3dd]')
          }
        />
      ))}
    </div>
  )
}
