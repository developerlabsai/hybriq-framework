import { cn } from '@/lib/utils'
import type { Status } from '@/types/qa'

interface ProgressBarProps {
  label: string
  value: number
  maxValue?: number
  status: Status
  showPercentage?: boolean
}

export function ProgressBar({
  label,
  value,
  maxValue = 100,
  status,
  showPercentage = true,
}: ProgressBarProps) {
  const percentage = Math.min((value / maxValue) * 100, 100)

  const getBarColor = (status: Status) => {
    switch (status) {
      case 'pass':
        return 'bg-lime-500 dark:bg-lime-600'
      case 'warning':
        return 'bg-amber-500 dark:bg-amber-600'
      case 'fail':
        return 'bg-rose-500 dark:bg-rose-600'
    }
  }

  const getStatusIcon = (status: Status) => {
    switch (status) {
      case 'pass':
        return '[✓]'
      case 'warning':
        return '[⚠]'
      case 'fail':
        return '[!]'
    }
  }

  return (
    <div className="flex items-center gap-3">
      <div className="w-32 text-sm text-stone-600 dark:text-stone-400 font-mono truncate">
        {label}
      </div>
      <div className="flex-1 h-4 bg-stone-200 dark:bg-stone-700 rounded overflow-hidden">
        <div
          className={cn('h-full transition-all duration-300', getBarColor(status))}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showPercentage && (
        <div className="w-16 text-sm text-stone-600 dark:text-stone-400 font-mono text-right">
          {Math.round(value)}%
        </div>
      )}
      <div
        className={cn(
          'text-sm font-mono',
          status === 'pass' && 'text-lime-600 dark:text-lime-500',
          status === 'warning' && 'text-amber-600 dark:text-amber-500',
          status === 'fail' && 'text-rose-600 dark:text-rose-500'
        )}
      >
        {getStatusIcon(status)}
      </div>
    </div>
  )
}
