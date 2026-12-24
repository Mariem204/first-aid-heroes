import type { LineIconName } from '../data/adult/lineIcons'
import { lineIconPaths } from '../data/adult/lineIcons'

/** Icône simple au trait, pour l'espace adultes. Prend la couleur et la taille du texte. */
export function LineIcon({ name, className = '' }: { name: LineIconName; className?: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={`block h-[1em] w-[1em] shrink-0 ${className}`}><path d={lineIconPaths[name]} /></svg>
}
