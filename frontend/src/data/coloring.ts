export type ColoringSheet = { id: string; title: string; access: 'free' | 'premium'; illustration: 'hero' | 'station' | 'friend' | 'kit' | 'ambulance' | 'team' }

export const coloringSheets: ColoringSheet[] = [
  { id: 'saves-the-day', title: 'First Aid Hero Saves the Day', access: 'free', illustration: 'hero' },
  { id: 'rescue-station', title: 'Hero at the Rescue Station', access: 'premium', illustration: 'station' },
  { id: 'helping-friend', title: 'Helping a Friend', access: 'premium', illustration: 'friend' },
  { id: 'kit-adventure', title: 'First Aid Kit Adventure', access: 'premium', illustration: 'kit' },
  { id: 'ambulance-rescue', title: 'Ambulance Rescue', access: 'premium', illustration: 'ambulance' },
  { id: 'hero-team', title: 'The Hero Team', access: 'premium', illustration: 'team' },
]
