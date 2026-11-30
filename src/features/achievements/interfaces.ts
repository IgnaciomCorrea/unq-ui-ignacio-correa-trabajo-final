import type { AchievementCategory, AchievementId } from './types.ts'

export interface CheckContext {
  chain: readonly string[]
  score: number
  justPlayed: string
}

export interface AchievementUnlock {
  playerName: string
  score: number
  wordCount: number
}

export interface AchievementState {
  id: AchievementId
  unlockedBy?: AchievementUnlock
}

export interface AchievementDefinition {
  id: AchievementId
  name: string
  description: string
  category: AchievementCategory
  icon: string
  check: (ctx: CheckContext) => boolean
}

export interface AchievementsState {
  achievements: readonly AchievementState[]
  justUnlocked: readonly AchievementState[]
  checkGameEvent: (ctx: CheckContext, unlock: AchievementUnlock) => void
  acknowledgeUnlocks: () => void
}

export interface AchievementCardProps {
  state: AchievementState
  definition: AchievementDefinition
}

export interface AchievementsScreenProps {
  achievements: readonly AchievementState[]
  onBackHome: () => void
}
