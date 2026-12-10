import Image from 'next/image'
import { cn } from '@/lib/utils'

export type AppScreen =
  | 'home'
  | 'today'
  | 'schedule'
  | 'checklists'
  | 'batches'
  | 'catering'
  | 'sales'
  | 'team'

interface AppShotProps {
  screen: AppScreen
  /** What the screen shows, for screen readers. */
  alt: string
  className?: string
  priority?: boolean
  sizes?: string
}

/** A real ResCommand screen on a phone, taken from the product demo. */
export function AppShot({ screen, alt, className, priority, sizes = '(min-width: 1024px) 300px, 60vw' }: AppShotProps) {
  return (
    <Image
      src={`/images/app/${screen}.jpg`}
      alt={alt}
      width={540}
      height={1145}
      sizes={sizes}
      priority={priority}
      className={cn('h-auto w-full max-w-[300px]', className)}
    />
  )
}
