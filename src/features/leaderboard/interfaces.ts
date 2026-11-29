import type { MedalKind, RankingResult } from './types.ts'

export interface GameResult {
  playerName: string
  score: number
  wordCount: number
}

export interface LeaderboardEntry extends GameResult {
  id: string
}

export interface RankedResult {
  kind: 'ranked'
  position: number
  surpassed: LeaderboardEntry | undefined
  surpassesOwnScore: boolean
}

export interface UnrankedResult {
  kind: 'unranked'
  pointsShort: number
  lastEntry: LeaderboardEntry
}

export interface LeaderboardState {
  entries: LeaderboardEntry[]
  recordScore: (result: GameResult) => void
}

export interface GameRankingOptions {
  result: GameResult
  isOver: boolean
  leaderboardEntries: readonly LeaderboardEntry[]
  onGameOver: (result: GameResult) => void
}

export interface MedalStyle {
  body: string
  number: string
  label: string
}

export interface LeaderboardProps {
  entries: LeaderboardEntry[]
}

export interface LeaderboardSlotProps {
  position: number
  entry: LeaderboardEntry | undefined
}

export interface RankBadgeProps {
  position: number
  withMedal: boolean
}

export interface MedalProps {
  kind: MedalKind
  position: number
}

export interface PlayerResultProps {
  entry: LeaderboardEntry
}

export interface RankingMessageProps {
  ranking: RankingResult
}

export interface RankedMessageProps {
  ranking: RankedResult
}

export interface UnrankedMessageProps {
  ranking: UnrankedResult
}

export interface PointsTextProps {
  points: number
}

export interface SurpassedTextProps {
  entry: LeaderboardEntry
  isOwnScore: boolean
}
