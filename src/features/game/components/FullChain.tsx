import { KEYBOARD_FOCUS_TAB_INDEX } from '../../../shared/constants.ts'
import {
  indexToPosition,
  isFirstIndex,
  isLastIndex,
} from '../../../shared/utils.ts'
import type { FullChainProps } from '../interfaces.ts'
import { listNewestFirst } from '../utils.ts'
import { ChainWord } from './ChainWord.tsx'

export function FullChain({ id, words }: FullChainProps) {
  return (
    <ol
      id={id}
      reversed
      tabIndex={KEYBOARD_FOCUS_TAB_INDEX}
      aria-label="Cadena completa"
      className="flex max-h-72 flex-wrap content-start gap-x-4 gap-y-3 overflow-y-auto overscroll-contain rounded-xl p-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {listNewestFirst(words).map(({ word, index }) => (
        <li key={word} className="flex min-w-0 items-center gap-1.5">
          <span
            aria-hidden="true"
            className="text-sm font-semibold tabular-nums text-muted"
          >
            {indexToPosition(index)}.
          </span>
          <ChainWord
            word={word}
            isFirst={isFirstIndex(index)}
            isNewest={isLastIndex(index, words.length)}
          />
        </li>
      ))}
    </ol>
  )
}
