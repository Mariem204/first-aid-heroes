import type { CSSProperties } from 'react'
import type { IconName } from '../data/icons'
import { HeroAvatar } from './HeroAvatar'
import { Icon3D } from './Icon3D'

const orbitIcons: IconName[] = ['ambulance', 'heart', 'kit', 'star', 'stethoscope', 'bandage', 'phone', 'shield']

/** Les icônes tournent autour de l'héroïne : elles passent devant elle, puis derrière. */
export function HeroOrbit() {
  return <div className="hero-orbit" aria-hidden="true">
    <span className="hero-orbit-ring" />
    <HeroAvatar avatarId="hero-girl" className="hero-orbit-hero" />
    {orbitIcons.map((icon, index) => <span key={icon} className="hero-orbit-item" style={{ '--start': `${(index * 360) / orbitIcons.length}deg` } as CSSProperties}><Icon3D name={icon} /></span>)}
  </div>
}
