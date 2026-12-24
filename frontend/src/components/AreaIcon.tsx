import type { LineIconName } from '../data/adult/lineIcons'
import type { IconName } from '../data/icons'
import { useIsAdultArea } from '../utils/area'
import { Icon3D } from './Icon3D'
import { LineIcon } from './LineIcon'

/** Pages communes : icône 3D chez les petits, icône simple chez les grands. */
export function AreaIcon({ kids, adults, className = '' }: { kids: IconName; adults: LineIconName; className?: string }) {
  return useIsAdultArea() ? <LineIcon name={adults} className={className} /> : <Icon3D name={kids} className={className} />
}
