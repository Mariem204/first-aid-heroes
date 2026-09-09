import type { HeroBadge } from '../types/missionTypes'

export const heroBadges: HeroBadge[] = [
  { id: 'first-responder', name: 'First Responder', description: 'Terminer les premiers réflexes.', icon: '🩹', color: 'bg-red-100', unlocked: true },
  { id: 'calm-hero', name: 'Calm Hero', description: 'Garder son calme face à un défi.', icon: '❤️', color: 'bg-pink-100', unlocked: false },
  { id: 'emergency-hero', name: 'Emergency Hero', description: 'Savoir appeler les secours.', icon: '📞', color: 'bg-sky-100', unlocked: false },
]
