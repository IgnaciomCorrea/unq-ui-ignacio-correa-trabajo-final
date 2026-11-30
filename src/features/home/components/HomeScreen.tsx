import { Button } from '../../../shared/components/Button.tsx'
import { CrownIcon } from '../../../shared/components/CrownIcon.tsx'
import { useFocusOnMount } from '../../../shared/hooks/useFocusOnMount.ts'
import { Leaderboard } from '../../leaderboard/components/Leaderboard.tsx'
import type { HomeScreenProps } from '../interfaces.ts'
import { GameTitle } from './GameTitle.tsx'

export function HomeScreen({
  leaderboardEntries,
  onStartGame,
  onShowRules,
  onShowAchievements,
}: HomeScreenProps) {
  const titleRef = useFocusOnMount<HTMLHeadingElement>()

  return (
    <div className="flex min-h-dvh flex-col">
      <main className="mx-auto grid w-full max-w-2xl flex-1 content-center gap-10 px-4 py-10 sm:px-6 lg:max-w-6xl lg:grid-cols-5 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-10 lg:col-span-3">
          <GameTitle ref={titleRef} />
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button onClick={onStartGame}>Iniciar juego</Button>
            <Button variant="secondary" onClick={onShowRules}>
              ¿Cómo se juega?
            </Button>
            <Button variant="trophy" onClick={onShowAchievements}>
              <CrownIcon />
              Logros
            </Button>
          </div>
        </div>
        <div className="lg:col-span-2">
          <Leaderboard entries={leaderboardEntries} />
        </div>
      </main>
      <footer className="px-4 pb-6 text-center text-sm text-muted">
        Construido por{' '}
        <span className="font-semibold text-foreground">Ignacio Correa</span>
      </footer>
    </div>
  )
}
