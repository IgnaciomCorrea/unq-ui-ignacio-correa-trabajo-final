import { PointsText } from '../../../shared/components/PointsText.tsx'
import { SINGLE_WORD_COUNT } from '../../../shared/constants.ts'
import type { AchievementCardProps } from '../interfaces.ts'

export function AchievementCard({ state, definition }: AchievementCardProps) {
  const { unlockedBy } = state

  if (!unlockedBy) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-border bg-surface px-4 py-5 text-center opacity-60">
        <span aria-hidden="true" className="text-4xl leading-none">
          🔒
        </span>
        <p className="text-lg font-bold text-muted">???</p>
        <p className="text-xs text-muted">Seguí jugando para descubrirlo</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-primary bg-surface px-4 py-5 text-center">
      <span aria-hidden="true" className="text-4xl leading-none">
        {definition.icon}
      </span>
      <p className="text-base font-bold text-foreground">{definition.name}</p>
      <p className="text-xs text-muted">{definition.description}</p>
      <div className="mt-1 w-full border-t border-border pt-2">
        <p className="text-xs text-muted">
          Logrado por{' '}
          <span className="font-semibold text-foreground">
            {unlockedBy.playerName}
          </span>
        </p>
        <p className="text-xs text-muted">
          <PointsText points={unlockedBy.score} />
          {' · '}
          {unlockedBy.wordCount}{' '}
          {unlockedBy.wordCount === SINGLE_WORD_COUNT ? 'palabra' : 'palabras'}
        </p>
      </div>
    </div>
  )
}
