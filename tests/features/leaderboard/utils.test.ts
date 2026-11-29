import { describe, expect, it } from 'vitest'
import {
  LEADERBOARD_SIZE,
  MIN_SCORE_LEAD,
} from '../../../src/features/leaderboard/constants.ts'
import type { LeaderboardEntry } from '../../../src/features/leaderboard/interfaces.ts'
import {
  addEntry,
  isSamePlayer,
  rankEntries,
  rankResult,
} from '../../../src/features/leaderboard/utils.ts'
import { createEntries } from '../../helpers/leaderboard.ts'

const FULL_SCORES = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10]

function newEntry(score: number): LeaderboardEntry {
  return { id: 'new', playerName: 'Nacho', score, wordCount: 1 }
}

function getScores(entries: readonly LeaderboardEntry[]): number[] {
  return entries.map((entry) => entry.score)
}

describe('rankEntries', () => {
  it(`sorts by score and keeps the best ${LEADERBOARD_SIZE}`, () => {
    const entries = createEntries([5, 1, ...FULL_SCORES])

    expect(getScores(rankEntries(entries))).toEqual(FULL_SCORES)
  })
})

describe('addEntry', () => {
  it('puts the new score in its place', () => {
    const entries = addEntry(createEntries([30, 10]), newEntry(20))

    expect(getScores(entries)).toEqual([30, 20, 10])
  })

  it('puts a tied score below the one that was already there', () => {
    const entries = addEntry(createEntries([20]), newEntry(20))

    expect(entries.map((entry) => entry.id)).toEqual(['entry-1', 'new'])
  })

  it('keeps several scores of the same player', () => {
    const previous: LeaderboardEntry = {
      id: 'previous',
      playerName: 'Nacho',
      score: 10,
      wordCount: 2,
    }

    const entries = addEntry([previous], newEntry(20))

    expect(entries.map((entry) => entry.playerName)).toEqual(['Nacho', 'Nacho'])
    expect(getScores(entries)).toEqual([20, 10])
  })

  it(`drops whoever falls out of the top ${LEADERBOARD_SIZE}`, () => {
    const entries = addEntry(createEntries(FULL_SCORES), newEntry(55))

    expect(entries).toHaveLength(LEADERBOARD_SIZE)
    expect(getScores(entries)).not.toContain(10)
  })
})

describe('isSamePlayer', () => {
  it('ignores case, accents and surrounding spaces', () => {
    expect(isSamePlayer(' Nacho ', 'nachó')).toBe(true)
    expect(isSamePlayer('Nacho', 'Tincho')).toBe(false)
  })
})

describe('rankResult', () => {
  it('opens an empty ranking in the first position', () => {
    expect(rankResult([], newEntry(4))).toEqual({
      kind: 'ranked',
      position: 1,
      surpassed: undefined,
      surpassesOwnScore: false,
    })
  })

  it('takes a free position without surpassing anyone', () => {
    expect(rankResult(createEntries([30, 20]), newEntry(5))).toMatchObject({
      kind: 'ranked',
      position: 3,
      surpassed: undefined,
    })
  })

  it('surpasses the player whose position it takes', () => {
    const entries = createEntries([30, 20, 10])

    expect(rankResult(entries, newEntry(25))).toMatchObject({
      kind: 'ranked',
      position: 2,
      surpassed: entries[1],
      surpassesOwnScore: false,
    })
  })

  it('needs more points than a tied player to surpass them', () => {
    const entries = createEntries([30, 20, 10])

    expect(rankResult(entries, newEntry(20))).toMatchObject({
      position: 3,
      surpassed: entries[2],
    })
  })

  it('notices when the player surpasses their own score', () => {
    const entries: LeaderboardEntry[] = [
      { id: 'old', playerName: 'nacho', score: 10, wordCount: 2 },
    ]

    expect(rankResult(entries, newEntry(15))).toMatchObject({
      position: 1,
      surpassesOwnScore: true,
    })
  })

  it('says how many points were missing to enter a full ranking', () => {
    const entries = createEntries(FULL_SCORES)
    const lastScore = FULL_SCORES.at(-1) ?? 0

    expect(rankResult(entries, newEntry(lastScore - 3))).toEqual({
      kind: 'unranked',
      pointsShort: 3 + MIN_SCORE_LEAD,
      lastEntry: entries.at(-1),
    })
    expect(rankResult(entries, newEntry(lastScore))).toMatchObject({
      kind: 'unranked',
      pointsShort: MIN_SCORE_LEAD,
    })
  })
})
