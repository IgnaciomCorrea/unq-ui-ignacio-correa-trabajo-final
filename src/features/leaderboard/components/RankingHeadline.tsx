import { FIRST_POSITION } from '../../../shared/constants.ts'
import { LEADERBOARD_SIZE, MEDAL_STYLES } from '../constants.ts'
import type { RankedMessageProps } from '../interfaces.ts'
import { getMedalForPosition } from '../utils.ts'

export function RankingHeadline({ ranking }: RankedMessageProps) {
  const medal = getMedalForPosition(ranking.position)

  if (ranking.position === FIRST_POSITION) {
    return '¡Nuevo récord!'
  }

  if (medal !== undefined) {
    return <>¡Medalla de {MEDAL_STYLES[medal].label}!</>
  }

  return <>¡Entraste al top {LEADERBOARD_SIZE}!</>
}
