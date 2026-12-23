import { iconUrl, type IconName } from '../data/icons'

/** Illustration 3D décorative. Sa taille suit la taille du texte (1em), comme un emoji. */
export function Icon3D({ name, className = '' }: { name: IconName; className?: string }) {
  return <img src={iconUrl(name)} alt="" draggable={false} className={`icon-3d ${className}`} />
}
