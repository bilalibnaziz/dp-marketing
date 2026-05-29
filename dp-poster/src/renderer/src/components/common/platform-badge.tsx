import type { Platform } from '../../../../shared/types'
import { platformLabel } from '../../lib/utils'

interface PlatformBadgeProps {
  platform: Platform
}

const COLORS: Record<Platform, string> = {
  facebook: 'bg-blue-100 text-blue-700',
  instagram: 'bg-purple-100 text-purple-700',
  tiktok: 'bg-gray-900 text-white',
  linkedin: 'bg-blue-100 text-blue-800',
  youtube: 'bg-red-100 text-red-700',
  google_business: 'bg-green-100 text-green-700',
  pinterest: 'bg-red-100 text-red-600',
  x: 'bg-gray-100 text-gray-900',
}

export default function PlatformBadge({ platform }: PlatformBadgeProps) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${COLORS[platform] ?? 'bg-gray-100 text-gray-600'}`}>
      {platformLabel(platform)}
    </span>
  )
}
