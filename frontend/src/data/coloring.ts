export type ColoringSheet = { id: string; image: string; price: number }

const files = import.meta.glob<string>('../assets/coloring/*.webp', { eager: true, import: 'default' })

/** Dessins au trait générés avec tools/atelier-3d (lines.js). */
const pricePerSheet = 20
const sheetIds = [
  'saves-the-day', 'hero-team', 'ambulance-rescue', 'rescue-station', 'helping-friend', 'kit-adventure',
  'lesson-call', 'lesson-protect', 'lesson-wound', 'lesson-nose', 'lesson-burn', 'lesson-choking', 'lesson-sting', 'lesson-fall',
  'lesson-bleeding', 'lesson-unwell', 'lesson-asleep', 'lesson-fire', 'lesson-quake', 'lesson-flood', 'lesson-comfort', 'lesson-bag',
]

/** Le premier coloriage est gratuit, les autres coûtent quelques pièces du jeu. */
export const coloringSheets: ColoringSheet[] = sheetIds.map((id, index) => ({ id, price: index === 0 ? 0 : pricePerSheet, image: files[`../assets/coloring/${id.replace('lesson-', '')}.webp`] }))
