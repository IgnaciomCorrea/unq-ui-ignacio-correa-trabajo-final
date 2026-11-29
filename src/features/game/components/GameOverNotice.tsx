import { PointsText } from '../../../shared/components/PointsText.tsx'
import {
  PROGRAMMATIC_FOCUS_TAB_INDEX,
  SINGLE_WORD_COUNT,
} from '../../../shared/constants.ts'
import { useFocusOnMount } from '../../../shared/hooks/useFocusOnMount.ts'
import { RankingMessage } from '../../leaderboard/components/RankingMessage.tsx'
import type { GameOverNoticeProps } from '../interfaces.ts'

export function GameOverNotice({
  score,
  wordCount,
  ranking,
}: GameOverNoticeProps) {
  const noticeRef = useFocusOnMount<HTMLDivElement>()

  return (
    <div
      ref={noticeRef}
      role="alert"
      tabIndex={PROGRAMMATIC_FOCUS_TAB_INDEX}
      className="flex w-full flex-col gap-3 rounded-xl border-2 border-primary bg-background px-4 py-4 text-center outline-none"
    >
      <p className="text-lg font-bold text-primary-text">
        ¡Se acabó el tiempo! La partida terminó.
      </p>
      <p className="text-lg font-semibold text-foreground">
        Encadenaste {wordCount}{' '}
        {wordCount === SINGLE_WORD_COUNT ? 'palabra' : 'palabras'} y sumaste{' '}
        <PointsText points={score} />.
      </p>
      <RankingMessage ranking={ranking} />
    </div>
  )
}
