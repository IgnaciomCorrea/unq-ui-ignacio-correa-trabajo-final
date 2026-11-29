import { PROGRAMMATIC_FOCUS_TAB_INDEX } from '../../../shared/constants.ts'
import { useFocusOnMount } from '../../../shared/hooks/useFocusOnMount.ts'
import { RankingMessage } from '../../leaderboard/components/RankingMessage.tsx'
import type { GameOverNoticeProps } from '../interfaces.ts'

export function GameOverNotice({ ranking }: GameOverNoticeProps) {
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
      <RankingMessage ranking={ranking} />
    </div>
  )
}
