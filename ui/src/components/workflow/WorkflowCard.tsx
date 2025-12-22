import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface WorkflowCardProps {
  title: string
  description: string
  icon: ReactNode
  path: string
  onClick?: () => void
  variant?: 'default' | 'primary' | 'accent'
  features?: string[]
}

export function WorkflowCard({
  title,
  description,
  icon,
  path,
  onClick,
  variant = 'default',
  features = [],
}: WorkflowCardProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (onClick) onClick()
    navigate(path)
  }

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-md group relative overflow-hidden',
        variant === 'primary' && 'border-stone-900 dark:border-stone-100',
        variant === 'accent' && 'border-lime-500'
      )}
      onClick={handleClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div
            className={cn(
              'w-12 h-12 rounded-lg flex items-center justify-center mb-3',
              variant === 'primary'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                : variant === 'accent'
                ? 'bg-lime-100 text-lime-700 dark:bg-lime-900 dark:text-lime-300'
                : 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
            )}
          >
            {icon}
          </div>
          <ArrowRight
            className="w-5 h-5 text-stone-400 dark:text-stone-600 group-hover:text-stone-900 dark:group-hover:text-stone-100 group-hover:translate-x-1 transition-all"
            strokeWidth={1.5}
          />
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      {features.length > 0 && (
        <CardContent>
          <ul className="space-y-1.5">
            {features.map((feature, i) => (
              <li
                key={i}
                className="text-sm text-stone-600 dark:text-stone-400 flex items-center gap-2"
              >
                <span className="w-1 h-1 rounded-full bg-stone-400 dark:bg-stone-600" />
                {feature}
              </li>
            ))}
          </ul>
        </CardContent>
      )}
    </Card>
  )
}
