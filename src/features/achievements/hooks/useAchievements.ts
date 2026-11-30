import { useState } from 'react'
import { ACHIEVEMENT_DEFINITIONS } from '../constants.ts'
import type {
  AchievementState,
  AchievementUnlock,
  AchievementsState,
  CheckContext,
} from '../interfaces.ts'
import type { AchievementId } from '../types.ts'
import { getNewlyUnlocked } from '../utils.ts'

interface HookState {
  achievements: readonly AchievementState[]
  justUnlocked: readonly AchievementState[]
}

function buildInitialState(): HookState {
  return {
    achievements: ACHIEVEMENT_DEFINITIONS.map((def) => ({ id: def.id })),
    justUnlocked: [],
  }
}

export function useAchievements(): AchievementsState {
  const [state, setState] = useState<HookState>(buildInitialState)

  function checkGameEvent(ctx: CheckContext, unlock: AchievementUnlock) {
    setState((prev) => {
      const alreadyUnlocked = new Set<AchievementId>(
        prev.achievements
          .filter((a) => a.unlockedBy !== undefined)
          .map((a) => a.id),
      )
      const newIds = getNewlyUnlocked(ACHIEVEMENT_DEFINITIONS, alreadyUnlocked, ctx)
      if (newIds.length === 0) return prev
      const newStates: readonly AchievementState[] = newIds.map((id) => ({
        id,
        unlockedBy: unlock,
      }))
      return {
        achievements: prev.achievements.map((achievement) =>
          newIds.includes(achievement.id)
            ? { ...achievement, unlockedBy: unlock }
            : achievement,
        ),
        justUnlocked: [...prev.justUnlocked, ...newStates],
      }
    })
  }

  function acknowledgeUnlocks() {
    setState((prev) => ({ ...prev, justUnlocked: [] }))
  }

  return {
    achievements: state.achievements,
    justUnlocked: state.justUnlocked,
    checkGameEvent,
    acknowledgeUnlocks,
  }
}
