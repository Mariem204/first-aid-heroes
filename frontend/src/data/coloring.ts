export type LessonIllustration = 'call' | 'protect' | 'wound' | 'nose' | 'burn' | 'choking' | 'sting' | 'fall'
export type ColoringSheet = { id: string; title: string; access: 'free' | 'premium'; illustration: 'hero' | 'station' | 'friend' | 'kit' | 'ambulance' | 'team' | LessonIllustration }

export const coloringSheets: ColoringSheet[] = [
  { id: 'saves-the-day', title: 'First Aid Hero Saves the Day', access: 'free', illustration: 'hero' },
  { id: 'rescue-station', title: 'Hero at the Rescue Station', access: 'premium', illustration: 'station' },
  { id: 'helping-friend', title: 'Helping a Friend', access: 'premium', illustration: 'friend' },
  { id: 'kit-adventure', title: 'First Aid Kit Adventure', access: 'premium', illustration: 'kit' },
  { id: 'ambulance-rescue', title: 'Ambulance Rescue', access: 'premium', illustration: 'ambulance' },
  { id: 'hero-team', title: 'The Hero Team', access: 'premium', illustration: 'team' },
  { id: 'lesson-call', title: 'I call for help', access: 'free', illustration: 'call' },
  { id: 'lesson-protect', title: 'Safety first', access: 'free', illustration: 'protect' },
  { id: 'lesson-wound', title: 'I wash and protect', access: 'free', illustration: 'wound' },
  { id: 'lesson-nose', title: 'I pinch my nose', access: 'free', illustration: 'nose' },
  { id: 'lesson-burn', title: 'Water on the burn', access: 'free', illustration: 'burn' },
  { id: 'lesson-choking', title: 'I sit down to eat', access: 'free', illustration: 'choking' },
  { id: 'lesson-sting', title: 'Watch out for the bee', access: 'free', illustration: 'sting' },
  { id: 'lesson-fall', title: 'I keep my arm still', access: 'free', illustration: 'fall' },
]
