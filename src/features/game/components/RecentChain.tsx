import { ArrowIcon } from '../../../shared/components/ArrowIcon.tsx'
import { SINGLE_WORD_COUNT } from '../../../shared/constants.ts'
import { isFirstIndex, isLastIndex } from '../../../shared/utils.ts'
import type { RecentChainProps } from '../interfaces.ts'
import { countHiddenWords, getRecentWords, hasHiddenWords } from '../utils.ts'
import { ChainWord } from './ChainWord.tsx'

export function RecentChain({ words }: RecentChainProps) {
  const hiddenCount = countHiddenWords(words)

  return (
    <div className="flex flex-col gap-2">
      {hasHiddenWords(words) && (
        <p className="text-sm font-semibold text-muted">
          +{hiddenCount}{' '}
          {hiddenCount === SINGLE_WORD_COUNT ? 'anterior' : 'anteriores'}
        </p>
      )}
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
        {getRecentWords(words).map((word, recentIndex) => {
          const index = hiddenCount + recentIndex

          return (
            <li key={word} className="flex min-w-0 items-center gap-2">
              {!isFirstIndex(index) && (
                <span className="text-muted">
                  <ArrowIcon direction="right" />
                </span>
              )}
              <ChainWord
                word={word}
                isFirst={isFirstIndex(index)}
                isNewest={isLastIndex(index, words.length)}
              />
            </li>
          )
        })}
      </ol>
    </div>
  )
}
