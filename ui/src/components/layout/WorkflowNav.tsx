import { useLocation, Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useProjectStore } from '@/stores/projectStore'
import {
  NEW_PROJECT_PHASES,
  EXISTING_PROJECT_PHASES,
  QA_PHASES,
  type Phase,
} from '@/types/workflow'

export function WorkflowNav() {
  const location = useLocation()
  const workflow = useProjectStore((state) => state.workflow)

  // Get phases based on current workflow
  const getPhases = (): Phase[] => {
    switch (workflow) {
      case 'new':
        return NEW_PROJECT_PHASES
      case 'existing':
        return EXISTING_PROJECT_PHASES
      case 'qa':
        return QA_PHASES
      default:
        return []
    }
  }

  const phases = getPhases()

  if (phases.length === 0) return null

  // Determine current phase index
  const currentIndex = phases.findIndex((phase) =>
    location.pathname.startsWith(phase.path)
  )

  return (
    <nav className="flex items-center gap-1">
      {phases.map((phase, index) => {
        const isActive = location.pathname.startsWith(phase.path)
        const isCompleted = phase.completed || index < currentIndex
        const isClickable = index <= currentIndex + 1 // Can only go one step ahead

        return (
          <div key={phase.id} className="flex items-center">
            {/* Phase button */}
            <Link
              to={isClickable ? phase.path : '#'}
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : isCompleted
                  ? 'text-lime-600 dark:text-lime-500 hover:bg-stone-100 dark:hover:bg-stone-800'
                  : isClickable
                  ? 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                  : 'text-stone-400 dark:text-stone-600 cursor-not-allowed'
              )}
              onClick={(e) => !isClickable && e.preventDefault()}
            >
              {isCompleted && !isActive && (
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
              )}
              <span className="hidden sm:inline">{phase.title}</span>
              <span className="sm:hidden">{index + 1}</span>
            </Link>

            {/* Connector line */}
            {index < phases.length - 1 && (
              <div
                className={cn(
                  'w-4 h-px mx-1',
                  index < currentIndex
                    ? 'bg-lime-500'
                    : 'bg-stone-300 dark:bg-stone-700'
                )}
              />
            )}
          </div>
        )
      })}
    </nav>
  )
}
