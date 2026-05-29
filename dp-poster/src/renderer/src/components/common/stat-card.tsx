import { cn } from '../../lib/utils'

interface StatCardProps {
  label: string
  value: number | string
  description?: string
  pill?: string
  pillColor?: string
  className?: string
}

export default function StatCard({ label, value, description, pill, pillColor, className }: StatCardProps) {
  return (
    <div className={cn('rounded-2xl border border-[#d8ded2] bg-white p-6', className)}>
      <div className="flex items-start justify-between">
        <p className="text-sm text-[#5f6c66]">{label}</p>
        {pill && (
          <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', pillColor ?? 'bg-[#f1f4ec] text-[#5f6c66]')}>
            {pill}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-4xl font-semibold text-[#1f2f2b]">{value}</h3>
      {description && <p className="mt-2 text-sm text-[#5f6c66]">{description}</p>}
    </div>
  )
}
