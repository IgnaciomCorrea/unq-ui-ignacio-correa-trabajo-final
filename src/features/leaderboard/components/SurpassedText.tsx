import { PointsText } from '../../../shared/components/PointsText.tsx'
import type { SurpassedTextProps } from '../interfaces.ts'

export function SurpassedText({ entry, isOwnScore }: SurpassedTextProps) {
  if (isOwnScore) {
    return (
      <>
        Superaste tu puntaje anterior de <PointsText points={entry.score} />.
      </>
    )
  }

  return (
    <>
      Superaste a {entry.playerName}, que tenía{' '}
      <PointsText points={entry.score} />.
    </>
  )
}
