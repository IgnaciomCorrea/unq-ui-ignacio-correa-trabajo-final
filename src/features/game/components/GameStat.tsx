import { TILE_TONE_CLASSES } from '../../../shared/constants.ts'
import { STAT_LABEL_TONE_CLASSES } from '../constants.ts'
import type { GameStatProps } from '../interfaces.ts'

export function GameStat({ label, value, tone, children }: GameStatProps) {
  return (
    <div
      className={`relative min-w-24 rounded-2xl border-2 px-4 py-2 text-center text-3xl ${TILE_TONE_CLASSES[tone]}`}
    >
      <dt
        className={`text-xs font-semibold uppercase ${STAT_LABEL_TONE_CLASSES[tone]}`}
      >
        {label}
      </dt>
      <dd className="font-bold tabular-nums">
        {value}
        {children}
      </dd>
    </div>
  )
}
