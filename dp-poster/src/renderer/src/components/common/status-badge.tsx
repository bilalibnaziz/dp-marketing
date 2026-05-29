import type { PostStatus } from '../../../../shared/types'
import { statusLabel, statusColor, cn } from '../../lib/utils'

interface StatusBadgeProps {
  status: PostStatus
  className?: string
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusColor(status), className)}>
      {statusLabel(status)}
    </span>
  )
}
