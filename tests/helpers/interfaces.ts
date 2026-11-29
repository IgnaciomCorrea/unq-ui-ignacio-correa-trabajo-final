import type { UserEvent } from '@testing-library/user-event'
import type { Mock } from 'vitest'
import type { GameResult } from '../../src/features/leaderboard/interfaces.ts'
import type { DictionaryAnswer, FetchMock } from './types.ts'

export interface PendingDictionary {
  fetchMock: FetchMock
  answer: DictionaryAnswer
}

export interface RenderedGameScreen {
  user: UserEvent
  onExit: Mock<() => void>
  onPlayAgain: Mock<() => void>
  onGameOver: Mock<(result: GameResult) => void>
}
