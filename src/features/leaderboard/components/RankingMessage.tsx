import type { RankingMessageProps } from '../interfaces.ts'
import { RankedMessage } from './RankedMessage.tsx'
import { UnrankedMessage } from './UnrankedMessage.tsx'

export function RankingMessage({ ranking }: RankingMessageProps) {
  switch (ranking.kind) {
    case 'ranked':
      return <RankedMessage ranking={ranking} />
    case 'unranked':
      return <UnrankedMessage ranking={ranking} />
  }
}
