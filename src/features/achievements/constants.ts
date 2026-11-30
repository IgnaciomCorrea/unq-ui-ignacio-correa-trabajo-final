import type { AchievementDefinition } from './interfaces.ts'
import { hasAllLetters, isPalindrome, normalizeWord } from './utils.ts'

const VOWELS: readonly string[] = ['a', 'e', 'i', 'o', 'u']

const ALPHABET_A_TO_L: readonly string[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l',
]

const ALPHABET_A_TO_S: readonly string[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o',
  'p', 'q', 'r', 's',
]

const LONG_WORD_MIN_LENGTH = 10
const VERY_LONG_WORD_MIN_LENGTH = 15
const SHORT_WORD_EXACT_LENGTH = 3
const CHAIN_MILESTONE_MEDIUM = 10
const CHAIN_MILESTONE_HIGH = 20
const SCORE_MILESTONE_LOW = 50
const SCORE_MILESTONE_MEDIUM = 100
const SCORE_MILESTONE_HIGH = 200

export const ACHIEVEMENT_DEFINITIONS: readonly AchievementDefinition[] = [
  {
    id: 'all-vowels',
    name: 'Vocalista',
    description: 'Usaste las 5 vocales (A, E, I, O, U) en tus palabras.',
    category: 'letters',
    icon: '🗣️',
    check: ({ chain }) => hasAllLetters(chain, VOWELS),
  },
  {
    id: 'alphabet-first-half',
    name: 'Media carta',
    description: 'Usaste todas las letras de la A a la L en tus palabras.',
    category: 'letters',
    icon: '📖',
    check: ({ chain }) => hasAllLetters(chain, ALPHABET_A_TO_L),
  },
  {
    id: 'alphabet-three-quarters',
    name: 'Casi todo',
    description: 'Usaste todas las letras de la A a la S en tus palabras.',
    category: 'letters',
    icon: '📚',
    check: ({ chain }) => hasAllLetters(chain, ALPHABET_A_TO_S),
  },
  {
    id: 'score-50',
    name: 'Cincuentón',
    description: `Alcanzaste los ${SCORE_MILESTONE_LOW} puntos en una partida.`,
    category: 'score',
    icon: '⭐',
    check: ({ score }) => score >= SCORE_MILESTONE_LOW,
  },
  {
    id: 'score-100',
    name: 'Centenario',
    description: `Alcanzaste los ${SCORE_MILESTONE_MEDIUM} puntos en una partida.`,
    category: 'score',
    icon: '🌟',
    check: ({ score }) => score >= SCORE_MILESTONE_MEDIUM,
  },
  {
    id: 'score-200',
    name: 'Doscientos',
    description: `Alcanzaste los ${SCORE_MILESTONE_HIGH} puntos en una partida.`,
    category: 'score',
    icon: '💫',
    check: ({ score }) => score >= SCORE_MILESTONE_HIGH,
  },
  {
    id: 'long-word',
    name: 'Palabrón',
    description: `Usaste una palabra de ${LONG_WORD_MIN_LENGTH} letras o más.`,
    category: 'words',
    icon: '📏',
    check: ({ justPlayed }) => normalizeWord(justPlayed).length >= LONG_WORD_MIN_LENGTH,
  },
  {
    id: 'very-long-word',
    name: 'Enciclopedia',
    description: `Usaste una palabra de ${VERY_LONG_WORD_MIN_LENGTH} letras o más.`,
    category: 'words',
    icon: '📐',
    check: ({ justPlayed }) => normalizeWord(justPlayed).length >= VERY_LONG_WORD_MIN_LENGTH,
  },
  {
    id: 'short-word',
    name: 'Lo bueno, breve',
    description: `Usaste una palabra de exactamente ${SHORT_WORD_EXACT_LENGTH} letras.`,
    category: 'words',
    icon: '⚡',
    check: ({ justPlayed }) =>
      normalizeWord(justPlayed).length === SHORT_WORD_EXACT_LENGTH,
  },
  {
    id: 'chain-10',
    name: 'Encadenado',
    description: `Encadenaste ${CHAIN_MILESTONE_MEDIUM} palabras en una partida.`,
    category: 'chain',
    icon: '🔗',
    check: ({ chain }) => chain.length >= CHAIN_MILESTONE_MEDIUM,
  },
  {
    id: 'chain-20',
    name: 'Maestro',
    description: `Encadenaste ${CHAIN_MILESTONE_HIGH} palabras en una partida.`,
    category: 'chain',
    icon: '⛓️',
    check: ({ chain }) => chain.length >= CHAIN_MILESTONE_HIGH,
  },
  {
    id: 'palindrome',
    name: 'Espejo',
    description: 'Usaste una palabra que se lee igual al revés.',
    category: 'words',
    icon: '🔄',
    check: ({ justPlayed }) => isPalindrome(justPlayed),
  },
]
