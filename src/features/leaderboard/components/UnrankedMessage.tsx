import { PointsText } from '../../../shared/components/PointsText.tsx'
import { SINGLE_POINT } from '../../../shared/constants.ts'
import { LEADERBOARD_SIZE } from '../constants.ts'
import type { UnrankedMessageProps } from '../interfaces.ts'

export function UnrankedMessage({ ranking }: UnrankedMessageProps) {
  const { pointsShort, lastEntry } = ranking

  return (
    <div className="flex flex-col items-center gap-1">
      <p className="text-xl font-bold text-foreground">
        Esta vez no entraste al top {LEADERBOARD_SIZE}.
      </p>
      <p className="font-medium text-foreground">
        {pointsShort === SINGLE_POINT ? 'Te faltó' : 'Te faltaron'}{' '}
        <PointsText points={pointsShort} /> para superar a{' '}
        {lastEntry.playerName}, que está en el puesto {LEADERBOARD_SIZE}.
      </p>
    </div>
  )
}
