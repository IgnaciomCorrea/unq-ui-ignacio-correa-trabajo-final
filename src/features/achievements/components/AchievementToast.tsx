import { ACHIEVEMENT_DEFINITIONS } from '../constants.ts'
import type { AchievementState } from '../interfaces.ts'
import { findDefinition } from '../utils.ts'

interface AchievementToastProps {
  justUnlocked: readonly AchievementState[]
}

export function AchievementToast({ justUnlocked }: AchievementToastProps) {
  if (justUnlocked.length === 0) return null

  const latest = justUnlocked[justUnlocked.length - 1]
  const definition = findDefinition(ACHIEVEMENT_DEFINITIONS, latest.id)

  if (!definition) return null

  const extraCount = justUnlocked.length - 1

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      <div className="motion-safe:animate-toast-in flex w-full max-w-sm items-center gap-3 rounded-2xl border-2 border-primary bg-surface px-4 py-3 shadow-lg">
        <span aria-hidden="true" className="text-2xl leading-none">
          {definition.icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-text">
            ¡Logro desbloqueado!
          </p>
          <p className="truncate font-bold text-foreground">{definition.name}</p>
        </div>
        {extraCount > 0 && (
          <span className="shrink-0 text-xs text-muted">+{extraCount} más</span>
        )}
      </div>
    </div>
  )
}
