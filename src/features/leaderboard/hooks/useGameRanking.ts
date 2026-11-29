import { useEffect, useEffectEvent, useState } from 'react'
import type { GameRankingOptions } from '../interfaces.ts'
import type { RankingResult } from '../types.ts'
import { rankResult } from '../utils.ts'

export function useGameRanking({
  result,
  isOver,
  leaderboardEntries,
  onGameOver,
}: GameRankingOptions): RankingResult {
  const [previousEntries] = useState(leaderboardEntries)
  const reportGameOver = useEffectEvent(() => onGameOver(result))

  useEffect(() => {
    if (isOver) {
      reportGameOver()
    }
  }, [isOver])

  return rankResult(previousEntries, result)
}
