import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
}

export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1f4ec]">
          <Icon className="h-6 w-6 text-[#5f6c66]" />
        </div>
      )}
      <h3 className="text-base font-semibold text-[#1f2f2b]">{title}</h3>
      {description && <p className="mt-1 max-w-xs text-sm text-[#5f6c66]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
