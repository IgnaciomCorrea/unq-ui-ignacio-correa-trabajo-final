import { CROWN_PATH, ICON_VIEW_BOX } from '../constants.ts'

export function CrownIcon() {
  return (
    <svg
      viewBox={ICON_VIEW_BOX}
      fill="currentColor"
      className="size-5 shrink-0"
      aria-hidden="true"
    >
      <path d={CROWN_PATH} />
    </svg>
  )
}
