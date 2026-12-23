export type IconName =
  | 'ambulance' | 'backpack' | 'bandage' | 'bee' | 'bolt' | 'bone' | 'book' | 'brain' | 'check' | 'clapper'
  | 'clock' | 'cloud' | 'coin' | 'crayon' | 'cross' | 'drop' | 'flame' | 'flower' | 'grapes' | 'hand' | 'heart'
  | 'helmet' | 'helmet-red' | 'kit' | 'lifebuoy' | 'lock' | 'medal' | 'megaphone' | 'music' | 'nose' | 'note' | 'phone'
  | 'police' | 'printer' | 'rescue' | 'rocket' | 'school' | 'shield' | 'siren' | 'star' | 'station' | 'stethoscope'
  | 'table' | 'tree' | 'trophy' | 'warning' | 'face-boy' | 'face-girl' | 'face-calm' | 'face-mom' | 'face-man'
  | 'face-teacher' | 'face-paramedic' | 'face-doctor' | 'face-hero-boy' | 'face-hero-girl'

const files = import.meta.glob<string>('../assets/3d/icons/*.webp', { eager: true, query: '?url', import: 'default' })

export function iconUrl(name: IconName) {
  return files[`../assets/3d/icons/${name}.webp`]
}
