import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import type { Grade, Status } from '@/types/qa'

interface ScoreCardProps {
  title: string
  score: number
  grade: Grade
  issueCount: number
  status: Status
  onClick?: () => void
}

export function ScoreCard({
  title,
  score,
  grade,
  issueCount,
  status,
  onClick,
}: ScoreCardProps) {
  const getGradeColor = (grade: Grade) => {
    switch (grade) {
      case 'A':
        return 'text-lime-600 dark:text-lime-500'
      case 'B':
        return 'text-emerald-600 dark:text-emerald-500'
      case 'C':
        return 'text-amber-600 dark:text-amber-500'
      case 'D':
        return 'text-orange-600 dark:text-orange-500'
      case 'F':
        return 'text-rose-600 dark:text-rose-500'
    }
  }

  const getStatusBg = (status: Status) => {
    switch (status) {
      case 'pass':
        return 'bg-lime-50 border-lime-200 dark:bg-lime-950 dark:border-lime-800'
      case 'warning':
        return 'bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800'
      case 'fail':
        return 'bg-rose-50 border-rose-200 dark:bg-rose-950 dark:border-rose-800'
    }
  }

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        getStatusBg(status),
        onClick && 'cursor-pointer'
      )}
      onClick={onClick}
    >
      <CardContent className="py-4">
        <div className="text-center space-y-2">
          <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300">
            {title}
          </h3>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
              {score}/100
            </div>
            <div className={cn('text-3xl font-bold', getGradeColor(grade))}>
              [{grade}]
            </div>
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">
            {issueCount} {issueCount === 1 ? 'issue' : 'issues'}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
