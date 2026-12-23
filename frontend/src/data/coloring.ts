export type ColoringSheet = { id: string; image: string }

const files = import.meta.glob<string>('../assets/coloring/*.webp', { eager: true, import: 'default' })

/** Dessins au trait générés avec tools/atelier-3d (lines.js). Tous les coloriages sont gratuits. */
const sheetIds = [
  'saves-the-day', 'hero-team', 'ambulance-rescue', 'rescue-station', 'helping-friend', 'kit-adventure',
  'lesson-call', 'lesson-protect', 'lesson-wound', 'lesson-nose', 'lesson-burn', 'lesson-choking', 'lesson-sting', 'lesson-fall',
  'lesson-bleeding', 'lesson-unwell', 'lesson-asleep', 'lesson-fire', 'lesson-quake', 'lesson-flood', 'lesson-comfort', 'lesson-bag',
]

export const coloringSheets: ColoringSheet[] = sheetIds.map((id) => ({ id, image: files[`../assets/coloring/${id.replace('lesson-', '')}.webp`] }))
