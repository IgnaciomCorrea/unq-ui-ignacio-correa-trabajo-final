import type { RankedMessageProps } from '../interfaces.ts'
import { getMedalForPosition } from '../utils.ts'
import { Medal } from './Medal.tsx'
import { RankingHeadline } from './RankingHeadline.tsx'
import { SurpassedText } from './SurpassedText.tsx'

export function RankedMessage({ ranking }: RankedMessageProps) {
  const medal = getMedalForPosition(ranking.position)

  return (
    <div className="flex flex-col items-center gap-1">
      <p className="flex items-center gap-2 text-xl font-bold text-foreground">
        {medal !== undefined && (
          <span aria-hidden="true">
            <Medal kind={medal} position={ranking.position} />
          </span>
        )}
        <RankingHeadline ranking={ranking} />
      </p>
      <p className="font-medium text-foreground">
        Quedaste en el puesto {ranking.position} de los mejores puntajes.
        {ranking.surpassed !== undefined && (
          <>
            {' '}
            <SurpassedText
              entry={ranking.surpassed}
              isOwnScore={ranking.surpassesOwnScore}
            />
          </>
        )}
      </p>
    </div>
  )
}
