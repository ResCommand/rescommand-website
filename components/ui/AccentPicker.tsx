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

// Bright options. Filled buttons use ink text where white would be hard to read;
// eyebrow is a darker shade of each that still reads on white.
const ACCENTS: Accent[] = [
  { name: 'Logo red', signal: '#e0483a', hover: '#c73a2d', on: '#ffffff', link: '#111111', linkHover: '#b4342a', eyebrow: '#b4342a' },
  { name: 'Gold', signal: '#f9ac3a', hover: '#e09a34', on: '#111111', link: '#111111', linkHover: '#7a4f00', eyebrow: '#8a5a00' },
  { name: 'Sunshine', signal: '#facc15', hover: '#eab308', on: '#111111', link: '#111111', linkHover: '#854d0e', eyebrow: '#854d0e' },
  { name: 'Lime', signal: '#84cc16', hover: '#65a30d', on: '#111111', link: '#111111', linkHover: '#3f6212', eyebrow: '#3f6212' },
  { name: 'Green', signal: '#22c55e', hover: '#16a34a', on: '#111111', link: '#111111', linkHover: '#15803d', eyebrow: '#15803d' },
  { name: 'Teal', signal: '#14b8a6', hover: '#0d9488', on: '#111111', link: '#111111', linkHover: '#0f766e', eyebrow: '#0f766e' },
  { name: 'Sky', signal: '#38bdf8', hover: '#0ea5e9', on: '#111111', link: '#111111', linkHover: '#0369a1', eyebrow: '#0369a1' },
  { name: 'Blue', signal: '#3b82f6', hover: '#2563eb', on: '#111111', link: '#111111', linkHover: '#1d4ed8', eyebrow: '#1d4ed8' },
  { name: 'Royal blue', signal: '#2563eb', hover: '#1d4ed8', on: '#ffffff', link: '#2563eb', linkHover: '#1d4ed8', eyebrow: '#2563eb' },
]

const DEFAULT_INDEX = 1 // Gold, matching styles/theme.css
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
      className="fixed bottom-3 right-3 z-[400] flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-2 sm:bottom-4 sm:right-4 sm:gap-2 sm:px-3.5 text-small font-medium text-ink shadow-[0_12px_30px_rgba(17,17,17,0.18)]"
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
            'h-6 w-6 rounded-full border-2 border-white sm:h-7 sm:w-7 ' +
            (i === index ? 'shadow-[0_0_0_2px_rgb(17,17,17)]' : 'shadow-[0_0_0_1px_#e4e3dd]')
          }
        />
      ))}
    </div>
  )
}
