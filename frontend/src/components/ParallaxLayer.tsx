import type { ReactNode } from 'react'

export function ParallaxLayer({ speed, className = '', children }: { speed: number; className?: string; children: ReactNode }) {
  return <div data-parallax-speed={speed} className={`parallax-layer ${className}`}>{children}</div>
}
