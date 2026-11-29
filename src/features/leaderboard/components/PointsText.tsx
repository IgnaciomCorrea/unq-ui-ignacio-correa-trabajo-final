import { SINGLE_POINT } from '../../../shared/constants.ts'
import type { PointsTextProps } from '../interfaces.ts'

export function PointsText({ points }: PointsTextProps) {
  return (
    <>
      {points} {points === SINGLE_POINT ? 'punto' : 'puntos'}
    </>
  )
}
