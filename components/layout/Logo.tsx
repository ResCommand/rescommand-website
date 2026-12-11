import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
}

/**
 * Typographic wordmark in ink, matching the app. The colored Ops Scope lockup
 * (public/brand) stays available for places outside the ink-and-paper system.
 */
export function Logo({ className }: LogoProps) {
  return (
    <span className={cn('text-[24px] font-extrabold leading-none tracking-[-0.04em] text-ink optical-pad', className)}>
      ResCommand
    </span>
  )
}
