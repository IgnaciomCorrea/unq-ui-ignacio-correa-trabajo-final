import { useId, useState } from 'react'
import { Button } from '../../../shared/components/Button.tsx'
import { ChevronIcon } from '../../../shared/components/ChevronIcon.tsx'
import { GAME_CARD_CLASSES } from '../constants.ts'
import type { WordChainProps } from '../interfaces.ts'
import { hasHiddenWords } from '../utils.ts'
import { FullChain } from './FullChain.tsx'
import { RecentChain } from './RecentChain.tsx'

export function WordChain({
  words,
  isOver,
  onFullChainToggle,
}: WordChainProps) {
  const titleId = useId()
  const fullChainId = useId()
  const [isExpanded, setIsExpanded] = useState(false)
  const hasWords = words.length > 0
  const showsFullChain = isOver || isExpanded
  const canToggle = !isOver && hasHiddenWords(words)

  function handleToggle() {
    setIsExpanded((wasExpanded) => !wasExpanded)
    onFullChainToggle()
  }

  return (
    <section
      aria-labelledby={titleId}
      className={`flex flex-col gap-4 ${GAME_CARD_CLASSES}`}
    >
      <h2 id={titleId} className="text-xl font-bold">
        Tu cadena
      </h2>
      {!hasWords && (
        <p className="text-muted">
          Acá vas a ver las palabras que vayas encadenando.
        </p>
      )}
      {hasWords && showsFullChain && (
        <FullChain id={fullChainId} words={words} />
      )}
      {hasWords && !showsFullChain && <RecentChain words={words} />}
      {canToggle && (
        <div>
          <Button
            variant="secondary"
            size="compact"
            aria-expanded={isExpanded}
            aria-controls={isExpanded ? fullChainId : undefined}
            onClick={handleToggle}
          >
            {isExpanded ? 'Ver menos' : `Ver las ${words.length} palabras`}
            <ChevronIcon direction={isExpanded ? 'up' : 'down'} />
          </Button>
        </div>
      )}
    </section>
  )
}
