import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  /** White lettering (red cup kept) for dark backgrounds such as the footer. */
  inverted?: boolean
}

/** The ResCommand script wordmark with the coffee cup. The link around it carries the accessible name. */
export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <Image
      src={inverted ? '/brand/rescommand-logo-white.png' : '/brand/rescommand-logo.png'}
      alt=""
      width={1198}
      height={148}
      priority={!inverted}
      className={cn('h-7 w-auto sm:h-[34px]', className)}
    />
  )
}
