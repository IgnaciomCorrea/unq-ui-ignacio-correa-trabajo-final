import { act, render, screen, within } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { vi } from 'vitest'
import { MS_PER_SECOND } from '../../src/features/game/constants.ts'
import { EXAMPLE_ENTRIES } from '../../src/features/leaderboard/constants.ts'
import type { AchievementsState } from '../../src/features/achievements/interfaces.ts'
import type { LeaderboardEntry } from '../../src/features/leaderboard/interfaces.ts'
import type { RenderedGameScreen } from './interfaces.ts'

function makeAchievementsMock(): AchievementsState {
  return {
    achievements: [],
    justUnlocked: [],
    checkGameEvent: vi.fn(),
    acknowledgeUnlocks: vi.fn(),
  }
}

export async function renderGameScreen(
  playerName = 'Nacho',
  leaderboardEntries: readonly LeaderboardEntry[] = EXAMPLE_ENTRIES,
): Promise<RenderedGameScreen> {
  vi.resetModules()
  const { GameScreen } = await import(
    '../../src/features/game/components/GameScreen.tsx'
  )
  const onExit = vi.fn()
  const onPlayAgain = vi.fn()
  const onGameOver = vi.fn()
  const user = userEvent.setup()

  render(
    <GameScreen
      playerName={playerName}
      leaderboardEntries={leaderboardEntries}
      achievements={makeAchievementsMock()}
      onGameOver={onGameOver}
      onExit={onExit}
      onPlayAgain={onPlayAgain}
    />,
  )

  return { user, onExit, onPlayAgain, onGameOver }
}

export function getWordInput(): HTMLElement {
  return screen.getByRole('textbox', { name: 'Tu palabra' })
}

export async function playWord(user: UserEvent, word: string) {
  const input = getWordInput()

  await user.clear(input)
  await user.type(input, `${word}{Enter}`)
}

export async function playAcceptedWords(
  user: UserEvent,
  words: readonly string[],
) {
  for (const word of words) {
    await playWord(user, word)
    await screen.findByText(`¡Bien! «${word}»`, { exact: false })
  }
}

export function getStatValue(label: string): number {
  const value = screen.getByText(label).nextElementSibling?.firstChild

  return Number(value?.textContent)
}

function readAccessibleText(element: Element): string {
  const copy = element.cloneNode(true)

  if (!(copy instanceof Element)) {
    return ''
  }

  copy
    .querySelectorAll('[aria-hidden="true"]')
    .forEach((hidden) => hidden.remove())

  return copy.textContent ?? ''
}

export function getChainWords(): string[] {
  const chain = screen.getByRole('region', { name: 'Tu cadena' })

  return within(chain).queryAllByRole('listitem').map(readAccessibleText)
}

export function getNextLetterHint(): HTMLElement {
  return screen.getByText(/La próxima palabra empieza con/)
}

export function fakeClock() {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] })
}

export function advanceSeconds(seconds: number) {
  act(() => {
    vi.advanceTimersByTime(seconds * MS_PER_SECOND)
  })
}
