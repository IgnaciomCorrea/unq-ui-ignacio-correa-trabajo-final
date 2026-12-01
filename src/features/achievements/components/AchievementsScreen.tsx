import { BackHomeButton } from '../../../shared/components/BackHomeButton.tsx'
import { PROGRAMMATIC_FOCUS_TAB_INDEX } from '../../../shared/constants.ts'
import { useFocusOnMount } from '../../../shared/hooks/useFocusOnMount.ts'
import { ACHIEVEMENT_DEFINITIONS } from '../constants.ts'
import type { AchievementsScreenProps } from '../interfaces.ts'
import { findDefinition } from '../utils.ts'
import { AchievementCard } from './AchievementCard.tsx'

export function AchievementsScreen({
  achievements,
  onBackHome,
}: AchievementsScreenProps) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>()
  const unlockedCount = achievements.filter((a) => a.unlockedBy !== undefined).length
  const total = ACHIEVEMENT_DEFINITIONS.length

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-10">
      <BackHomeButton onClick={onBackHome} />
      <div>
        <h1
          ref={headingRef}
          tabIndex={PROGRAMMATIC_FOCUS_TAB_INDEX}
          className="text-3xl font-bold text-foreground outline-none sm:text-4xl"
        >
          Logros
        </h1>
        <p className="mt-1 text-sm text-muted">
          {unlockedCount} de {total} desbloqueados
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {achievements.map((state) => {
          const definition = findDefinition(ACHIEVEMENT_DEFINITIONS, state.id)
          if (!definition) return null
          return (
            <li key={state.id}>
              <AchievementCard state={state} definition={definition} />
            </li>
          )
        })}
      </ul>
    </main>
  )
}
