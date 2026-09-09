export type MissionStatus = 'completed' | 'available' | 'locked'
export type MissionDifficulty = 'easy' | 'medium' | 'hard'

export type EmergencyNumber = {
  label: string
  phone: string
  description: string
  icon: string
}

export type MissionStoryScene =
  | {
      id: string
      type: 'narration'
      character?: 'narrator'
      text: string
      illustration: string
    }
  | {
      id: string
      type: 'dialogue'
      character: string
      text: string
      illustration: string
    }
  | {
      id: string
      type: 'emergencyNumbers'
      illustration: string
      numbers: EmergencyNumber[]
    }
  | {
      id: string
      type: 'callout'
      title: string
      text: string
      illustration: string
    }

export type MissionStoryRecapItem = {
  label: string
  description: string
  icon: string
}

export type MissionStory = {
  introduction: string
  videoUrl?: string
  signLanguageVideoUrl?: string
  scenes: MissionStoryScene[]
  recap: {
    title: string
    items: MissionStoryRecapItem[]
  }
}

export type MissionLevel = {
  id: string
  level: number
  title: string
  description: string
  image: string
  icon: string
  accent: string
  duration: string
  difficulty: MissionDifficulty
  xpReward: number
  status: MissionStatus
  progress: number
  prerequisiteLevelId?: string
  story?: MissionStory
}

export type HeroBadge = {
  id: string
  name: string
  description: string
  icon: string
  color: string
  unlocked: boolean
}
