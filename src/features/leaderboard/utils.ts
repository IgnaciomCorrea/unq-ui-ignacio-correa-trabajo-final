import { NOT_FOUND_INDEX, SPANISH_LOCALE } from '../../shared/constants.ts'
import {
  getLastItem,
  indexToPosition,
  positionToIndex,
} from '../../shared/utils.ts'
import { LEADERBOARD_SIZE, MIN_SCORE_LEAD, PODIUM_MEDALS } from './constants.ts'
import type { GameResult, LeaderboardEntry } from './interfaces.ts'
import type { MedalKind, RankingResult } from './types.ts'

export function getEntryAtPosition(
  entries: LeaderboardEntry[],
  position: number,
): LeaderboardEntry | undefined {
  return entries.at(positionToIndex(position))
}

export function getMedalForPosition(position: number): MedalKind | undefined {
  return PODIUM_MEDALS.at(positionToIndex(position))
}

export function rankEntries(
  entries: readonly LeaderboardEntry[],
): LeaderboardEntry[] {
  return entries
    .toSorted((first, second) => second.score - first.score)
    .slice(0, LEADERBOARD_SIZE)
}

function findInsertIndex(
  entries: readonly LeaderboardEntry[],
  score: number,
): number {
  const index = entries.findIndex((entry) => entry.score < score)

  return index === NOT_FOUND_INDEX ? entries.length : index
}

export function addEntry(
  entries: readonly LeaderboardEntry[],
  entry: LeaderboardEntry,
): LeaderboardEntry[] {
  return entries
    .toSpliced(findInsertIndex(entries, entry.score), 0, entry)
    .slice(0, LEADERBOARD_SIZE)
}

export function createEntry(
  result: GameResult,
  playedAt: number,
): LeaderboardEntry {
  return { id: String(playedAt), ...result }
}

export function isSamePlayer(firstName: string, secondName: string): boolean {
  return (
    firstName
      .trim()
      .localeCompare(secondName.trim(), SPANISH_LOCALE, {
        sensitivity: 'base',
      }) === 0
  )
}

export function rankResult(
  entries: readonly LeaderboardEntry[],
  result: GameResult,
): RankingResult {
  const index = findInsertIndex(entries, result.score)
  const lastEntry = getLastItem(entries)

  if (index >= LEADERBOARD_SIZE && lastEntry !== undefined) {
    return {
      kind: 'unranked',
      pointsShort: lastEntry.score - result.score + MIN_SCORE_LEAD,
      lastEntry,
    }
  }

  const surpassed = entries.at(index)

  return {
    kind: 'ranked',
    position: indexToPosition(index),
    surpassed,
    surpassesOwnScore:
      surpassed !== undefined &&
      isSamePlayer(surpassed.playerName, result.playerName),
  }
}
