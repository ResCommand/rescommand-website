import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  /** White lettering for dark backgrounds such as the footer. */
  inverted?: boolean
}

/**
 * The ResCommand script wordmark with the coffee cup. The cup is drawn as a mask
 * filled with the accent color, so it follows the accent picker; the lettering
 * stays ink (or white). Both pieces are cut from the same 148px-tall artwork, so
 * side by side at one height they line up exactly. The surrounding link carries
 * the accessible name.
 */
export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <span className={cn('flex h-7 items-stretch sm:h-[34px]', className)}>
      <span
        aria-hidden="true"
        className="aspect-[152/148] h-full shrink-0 bg-signal"
        style={{
          WebkitMaskImage: 'url(/brand/rescommand-cup-mask.png)',
          maskImage: 'url(/brand/rescommand-cup-mask.png)',
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
        }}
      />
      <Image
        src={inverted ? '/brand/rescommand-wordmark-white.png' : '/brand/rescommand-wordmark.png'}
        alt=""
        width={1046}
        height={148}
        priority={!inverted}
        className="h-full w-auto"
      />
    </span>
  )
}
