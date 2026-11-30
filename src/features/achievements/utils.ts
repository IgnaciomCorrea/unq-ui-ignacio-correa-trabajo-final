import type { AchievementDefinition, CheckContext } from './interfaces.ts'
import type { AchievementId } from './types.ts'

export function normalizeWord(word: string): string {
  return word.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export function getLettersUsed(chain: readonly string[]): Set<string> {
  const letters = new Set<string>()
  for (const word of chain) {
    for (const char of normalizeWord(word)) {
      if (char >= 'a' && char <= 'z') {
        letters.add(char)
      }
    }
  }
  return letters
}

export function hasAllLetters(
  chain: readonly string[],
  required: readonly string[],
): boolean {
  const used = getLettersUsed(chain)
  return required.every((letter) => used.has(letter))
}

export function isPalindrome(word: string): boolean {
  const normalized = normalizeWord(word)
  if (normalized.length < 3) return false
  return normalized === [...normalized].reverse().join('')
}

export function findDefinition(
  definitions: readonly AchievementDefinition[],
  id: AchievementId,
): AchievementDefinition | undefined {
  return definitions.find((def) => def.id === id)
}

export function getNewlyUnlocked(
  definitions: readonly AchievementDefinition[],
  alreadyUnlocked: ReadonlySet<AchievementId>,
  ctx: CheckContext,
): AchievementId[] {
  return definitions
    .filter((def) => !alreadyUnlocked.has(def.id) && def.check(ctx))
    .map((def) => def.id)
}
