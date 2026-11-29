import { GAME_CARD_CLASSES } from '../constants.ts'
import type { GameHeaderProps } from '../interfaces.ts'
import { GameStat } from './GameStat.tsx'
import { ScoreGainBadge } from './ScoreGainBadge.tsx'

export function GameHeader({
  playerName,
  score,
  wordCount,
  lastGain,
}: GameHeaderProps) {
  return (
    <header
      className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${GAME_CARD_CLASSES}`}
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold uppercase text-muted">Jugador</p>
        <p className="text-3xl font-bold wrap-anywhere sm:text-4xl">
          {playerName}
        </p>
      </div>
      <dl className="grid shrink-0 grid-cols-2 gap-3">
        <GameStat label="Puntaje" value={score} tone="primary">
          {lastGain && (
            <ScoreGainBadge key={lastGain.id} points={lastGain.points} />
          )}
        </GameStat>
        <GameStat label="Palabras" value={wordCount} tone="neutral" />
      </dl>
    </header>
  )
}
