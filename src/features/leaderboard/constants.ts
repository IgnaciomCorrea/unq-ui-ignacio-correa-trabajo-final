import { indexToPosition } from '../../shared/utils.ts'
import type { LeaderboardEntry, MedalStyle } from './interfaces.ts'
import type { MedalKind } from './types.ts'

export const LEADERBOARD_SIZE = 10

export const MIN_SCORE_LEAD = 1

export const EXAMPLE_ENTRIES: readonly LeaderboardEntry[] = [
  { id: 'example-nacho', playerName: 'Nacho', score: 25, wordCount: 5 },
  { id: 'example-tincho', playerName: 'Tincho', score: 19, wordCount: 4 },
  { id: 'example-manuel', playerName: 'Manuel', score: 14, wordCount: 3 },
  { id: 'example-herny', playerName: 'Herny', score: 9, wordCount: 2 },
  { id: 'example-ser', playerName: 'Ser', score: 4, wordCount: 1 },
]

export const LEADERBOARD_POSITIONS = Array.from(
  { length: LEADERBOARD_SIZE },
  (_, index) => indexToPosition(index),
)

export const PODIUM_MEDALS: readonly MedalKind[] = ['gold', 'silver', 'bronze']

export const MEDAL_STYLES: Record<MedalKind, MedalStyle> = {
  gold: {
    body: 'fill-medal-gold stroke-medal-gold-dark',
    number: 'fill-medal-gold-dark',
    label: 'oro',
  },
  silver: {
    body: 'fill-medal-silver stroke-medal-silver-dark',
    number: 'fill-medal-silver-dark',
    label: 'plata',
  },
  bronze: {
    body: 'fill-medal-bronze stroke-medal-bronze-dark',
    number: 'fill-medal-bronze-dark',
    label: 'bronce',
  },
}

const MEDAL_WIDTH = 32

const MEDAL_HEIGHT = 40

const MEDAL_RADIUS = 11

const MEDAL_STROKE_WIDTH = 2

export const MEDAL_SVG = {
  viewBox: `0 0 ${MEDAL_WIDTH} ${MEDAL_HEIGHT}`,
  centerX: MEDAL_WIDTH / 2,
  centerY: MEDAL_HEIGHT - MEDAL_RADIUS - MEDAL_STROKE_WIDTH,
  radius: MEDAL_RADIUS,
  strokeWidth: MEDAL_STROKE_WIDTH,
  leftRibbonPath: 'M6 0h7l6 17h-7z',
  rightRibbonPath: 'M26 0h-7l-6 17h7z',
} as const
