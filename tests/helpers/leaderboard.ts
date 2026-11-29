import type { LeaderboardEntry } from '../../src/features/leaderboard/interfaces.ts'
import { indexToPosition } from '../../src/shared/utils.ts'

export function createEntries(scores: readonly number[]): LeaderboardEntry[] {
  return scores.map((score, index) => ({
    id: `entry-${indexToPosition(index)}`,
    playerName: `Jugador ${indexToPosition(index)}`,
    score,
    wordCount: 1,
  }))
}
