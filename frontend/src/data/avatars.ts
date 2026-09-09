export type HeroAvatar = {
  id: string
  name: string
  personality: string
  emoji: string
  color: string
}

export const heroAvatars: HeroAvatar[] = [
  { id: 'medic', name: 'Le secouriste', personality: 'Toujours prêt à aider', emoji: '🩹', color: 'bg-red-100' },
  { id: 'explorer', name: 'L’exploratrice', personality: 'Curieuse et courageuse', emoji: '🧭', color: 'bg-amber-100' },
  { id: 'scientist', name: 'La scientifique', personality: 'Maligne et observatrice', emoji: '🔬', color: 'bg-sky-100' },
  { id: 'adventurer', name: 'L’aventurier', personality: 'Rapide et audacieux', emoji: '🧗', color: 'bg-green-100' },
  { id: 'robot', name: 'Le robot assistant', personality: 'Précis et serviable', emoji: '🤖', color: 'bg-slate-100' },
  { id: 'athlete', name: 'Le héros sportif', personality: 'Énergique et persévérant', emoji: '🏃', color: 'bg-orange-100' },
  { id: 'creative', name: 'L’héroïne créative', personality: 'Imaginative et généreuse', emoji: '🎨', color: 'bg-pink-100' },
  { id: 'helmet', name: 'Le héros casqué', personality: 'Calme et protecteur', emoji: '⛑️', color: 'bg-yellow-100' },
  { id: 'helper', name: 'La gardienne du kit', personality: 'Organisée et attentive', emoji: '🧰', color: 'bg-teal-100' },
]
