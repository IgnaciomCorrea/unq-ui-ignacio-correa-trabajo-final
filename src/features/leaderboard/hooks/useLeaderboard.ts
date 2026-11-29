import { useState } from 'react'
import { EXAMPLE_ENTRIES } from '../constants.ts'
import type { GameResult, LeaderboardState } from '../interfaces.ts'
import { addEntry, createEntry, rankEntries } from '../utils.ts'

export function useLeaderboard(): LeaderboardState {
  const [entries, setEntries] = useState(() => rankEntries(EXAMPLE_ENTRIES))

  function recordScore(result: GameResult) {
    const entry = createEntry(result, Date.now())

    setEntries((currentEntries) => addEntry(currentEntries, entry))
  }

  return { entries, recordScore }
}
