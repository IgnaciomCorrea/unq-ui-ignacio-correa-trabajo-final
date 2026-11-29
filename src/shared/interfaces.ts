import type { ComponentPropsWithRef, ReactNode } from 'react'
import type {
  ArrowDirection,
  ChevronDirection,
  ButtonSize,
  ButtonVariant,
  FeedbackTone,
  TileTone,
} from './types.ts'

export interface ButtonProps
  extends Omit<ComponentPropsWithRef<'button'>, 'className'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export interface ArrowIconProps {
  direction: ArrowDirection
}

export interface ChevronIconProps {
  direction: ChevronDirection
}

export interface LetterTile {
  letter: string
  tone: TileTone
}

export interface FeedbackMessageProps {
  id?: string
  tone: FeedbackTone
  children: ReactNode
}

export interface FeedbackIconProps {
  tone: FeedbackTone
}

export interface PointsTextProps {
  points: number
}

export interface BackHomeButtonProps {
  onClick: () => void
}
