import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { mockDictionary } from '../../../helpers/dictionary.ts'
import {
  advanceSeconds,
  fakeClock,
  getChainWords,
  getStatValue,
  getWordInput,
  playAcceptedWords,
  renderGameScreen,
} from '../../../helpers/gameScreen.tsx'
import {
  RECENT_WORDS_COUNT,
  TURN_DURATION_SECONDS,
} from '../../../../src/features/game/constants.ts'

const KNOWN_WORDS = ['casa', 'arbol', 'luna', 'agua', 'ala', 'arco']

const LONG_CHAIN = ['casa', 'árbol', 'luna', 'agua', 'ala', 'arco']

function getFullChain(): HTMLElement {
  return screen.getByRole('list', { name: 'Cadena completa' })
}

describe('GameScreen word chain', () => {
  it('shows only the latest words while playing', async () => {
    mockDictionary(KNOWN_WORDS)
    const { user } = await renderGameScreen()

    await playAcceptedWords(user, LONG_CHAIN)

    expect(getChainWords()).toEqual(LONG_CHAIN.slice(-RECENT_WORDS_COUNT))
    expect(screen.getByText('+1 anterior')).toBeInTheDocument()
    expect(getStatValue('Palabras')).toBe(LONG_CHAIN.length)
  })

  it('does not offer the whole chain while every word is visible', async () => {
    mockDictionary(KNOWN_WORDS)
    const { user } = await renderGameScreen()

    await playAcceptedWords(user, ['casa', 'árbol', 'luna'])

    expect(getChainWords()).toEqual(['casa', 'árbol', 'luna'])
    expect(
      screen.queryByRole('button', { name: /Ver las/ }),
    ).not.toBeInTheDocument()
  })

  it('shows the whole chain on demand without leaving the word input', async () => {
    mockDictionary(KNOWN_WORDS)
    const { user } = await renderGameScreen()
    await playAcceptedWords(user, LONG_CHAIN)

    await user.click(
      screen.getByRole('button', {
        name: `Ver las ${LONG_CHAIN.length} palabras`,
      }),
    )

    expect(within(getFullChain()).getAllByRole('listitem')).toHaveLength(
      LONG_CHAIN.length,
    )
    expect(getChainWords()).toEqual(LONG_CHAIN.toReversed())
    expect(screen.getByRole('button', { name: 'Ver menos' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(getWordInput()).toHaveFocus()

    await user.click(screen.getByRole('button', { name: 'Ver menos' }))

    expect(getChainWords()).toEqual(LONG_CHAIN.slice(-RECENT_WORDS_COUNT))
    expect(getWordInput()).toHaveFocus()
  })

  it('shows the whole chain when the game is over', async () => {
    fakeClock()
    mockDictionary(KNOWN_WORDS)
    const { user } = await renderGameScreen()
    await playAcceptedWords(user, LONG_CHAIN)

    advanceSeconds(TURN_DURATION_SECONDS)

    expect(getChainWords()).toEqual(LONG_CHAIN.toReversed())
    expect(
      screen.queryByRole('button', { name: /Ver las|Ver menos/ }),
    ).not.toBeInTheDocument()
  })

  it('lists the whole chain from the newest word to the first one', async () => {
    mockDictionary(KNOWN_WORDS)
    const { user } = await renderGameScreen()
    await playAcceptedWords(user, LONG_CHAIN)

    await user.click(
      screen.getByRole('button', {
        name: `Ver las ${LONG_CHAIN.length} palabras`,
      }),
    )
    const items = within(getFullChain()).getAllByRole('listitem')

    expect(items.at(0)).toHaveTextContent(`${LONG_CHAIN.length}.arco`)
    expect(items.at(-1)).toHaveTextContent('1.casa')
  })

  it('lets keyboard users reach the whole chain to scroll it', async () => {
    fakeClock()
    mockDictionary(KNOWN_WORDS)
    const { user } = await renderGameScreen()
    await playAcceptedWords(user, LONG_CHAIN)
    advanceSeconds(TURN_DURATION_SECONDS)

    await user.tab()

    expect(screen.getByRole('button', { name: 'Volver a jugar' })).toHaveFocus()

    await user.tab()

    expect(getFullChain()).toHaveFocus()
  })
})
