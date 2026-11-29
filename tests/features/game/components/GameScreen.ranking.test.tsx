import { screen, waitFor, within } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { TURN_DURATION_SECONDS } from '../../../../src/features/game/constants.ts'
import type { LeaderboardEntry } from '../../../../src/features/leaderboard/interfaces.ts'
import { mockDictionary } from '../../../helpers/dictionary.ts'
import {
  advanceSeconds,
  fakeClock,
  playAcceptedWords,
  renderGameScreen,
} from '../../../helpers/gameScreen.tsx'
import { createEntries } from '../../../helpers/leaderboard.ts'

const KNOWN_WORDS = ['casa', 'arbol']

const FINAL_SCORE = 9

function createEntry(playerName: string, score: number): LeaderboardEntry {
  return { id: `${playerName}-${score}`, playerName, score, wordCount: 1 }
}

async function finishGame(user: UserEvent) {
  await playAcceptedWords(user, ['casa', 'árbol'])
  advanceSeconds(TURN_DURATION_SECONDS)
}

describe('GameScreen ranking', () => {
  beforeEach(() => {
    fakeClock()
    mockDictionary(KNOWN_WORDS)
  })

  it('reports the final result once when the game is over', async () => {
    const { user, onGameOver } = await renderGameScreen('Lucía')

    await finishGame(user)

    expect(onGameOver).toHaveBeenCalledExactlyOnceWith({
      playerName: 'Lucía',
      score: FINAL_SCORE,
      wordCount: 2,
    })
  })

  it('does not report the game while it is being played', async () => {
    const { user, onGameOver } = await renderGameScreen('Lucía')

    await playAcceptedWords(user, ['casa'])

    expect(onGameOver).not.toHaveBeenCalled()
  })

  it.each([
    {
      situation: 'the player beats the example scores',
      entries: undefined,
      headline: '¡Entraste al top 10!',
      detail:
        'Quedaste en el puesto 5 de los mejores puntajes. Superaste a Ser, que tenía 4 puntos.',
    },
    {
      situation: 'the player beats the best score',
      entries: [createEntry('Tincho', 5)],
      headline: '¡Nuevo récord!',
      detail: 'Superaste a Tincho, que tenía 5 puntos.',
    },
    {
      situation: 'the player reaches the podium',
      entries: [createEntry('Tincho', 20), createEntry('Manuel', 5)],
      headline: '¡Medalla de plata!',
      detail:
        'Quedaste en el puesto 2 de los mejores puntajes. Superaste a Manuel, que tenía 5 puntos.',
    },
    {
      situation: 'the player beats their own score',
      entries: [createEntry('lucia', 3)],
      headline: '¡Nuevo récord!',
      detail: 'Superaste tu puntaje anterior de 3 puntos.',
    },
    {
      situation: 'the player does not reach a full ranking',
      entries: createEntries([100, 90, 80, 70, 60, 50, 40, 30, 20, 11]),
      headline: 'Esta vez no entraste al top 10.',
      detail:
        'Te faltaron 3 puntos para superar a Jugador 10, que está en el puesto 10.',
    },
    {
      situation: 'the player ties the last position',
      entries: createEntries([100, 90, 80, 70, 60, 50, 40, 30, 20, 9]),
      headline: 'Esta vez no entraste al top 10.',
      detail: 'Te faltó 1 punto para superar a Jugador 10',
    },
  ])(
    'tells the result when $situation',
    async ({ entries, headline, detail }) => {
      const { user } = await renderGameScreen('Lucía', entries)

      await finishGame(user)
      const notice = screen.getByRole('alert')

      expect(notice).toHaveTextContent('¡Se acabó el tiempo! La partida terminó.')
      expect(notice).toHaveTextContent(headline)
      expect(notice).toHaveTextContent(detail)
    },
  )

  it('does not report an abandoned game', async () => {
    const { user, onExit, onGameOver } = await renderGameScreen('Lucía')
    await playAcceptedWords(user, ['casa'])

    await user.click(screen.getByRole('button', { name: 'Abandonar partida' }))
    const dialog = await screen.findByRole('dialog', {
      name: 'Estás en una partida',
    })
    await user.click(
      within(dialog).getByRole('button', { name: 'Sí, abandonar' }),
    )

    await waitFor(() => expect(onExit).toHaveBeenCalledOnce())
    expect(onGameOver).not.toHaveBeenCalled()
  })
})
