import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Layers, ArrowLeft } from 'lucide-react'
import { WorkflowNav } from './WorkflowNav'
import { ThemeToggle } from './ThemeToggle'
import { DataModeToggle } from './DataModeToggle'
import { Button } from '@/components/ui/button'
import { useProjectStore } from '@/stores/projectStore'

interface AppLayoutProps {
  children: ReactNode
  title?: string
  backTo?: string
  backLabel?: string
  showWorkflowNav?: boolean
}

export function AppLayout({
  children,
  title,
  backTo,
  backLabel = 'Back',
  showWorkflowNav = true,
}: AppLayoutProps) {
  const navigate = useNavigate()
  const workflow = useProjectStore((state) => state.workflow)

  const isSubPage = !!backTo
  const showNav = showWorkflowNav && workflow

  return (
    <div className="min-h-screen bg-background animate-fade-in flex flex-col">
      {/* Header */}
      <header className="border-b border-stone-200 dark:border-stone-800 bg-card/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="px-4 sm:px-6 py-3">
          {isSubPage ? (
            /* Sub-page header with back button */
            <div className="max-w-4xl mx-auto flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(backTo)}
                className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 -ml-2"
              >
                <ArrowLeft className="w-4 h-4 mr-2" strokeWidth={1.5} />
                {backLabel}
              </Button>
              {title && (
                <>
                  <div className="h-4 w-px bg-stone-200 dark:bg-stone-700" />
                  <h1 className="text-sm font-medium text-stone-900 dark:text-stone-100 truncate">
                    {title}
                  </h1>
                </>
              )}
              <div className="ml-auto flex items-center gap-2">
                <DataModeToggle />
                <ThemeToggle />
              </div>
            </div>
          ) : (
            /* Main page header with workflow nav */
            <div className="flex items-center justify-between gap-4">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-stone-900 dark:bg-stone-100 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-white dark:text-stone-900" strokeWidth={1.5} />
                </div>
                <span className="text-sm font-semibold text-stone-900 dark:text-stone-100 hidden sm:inline">
                  SpecKit
                </span>
              </div>

              {/* Workflow Navigation - centered */}
              {showNav && (
                <div className="flex-1 flex justify-center">
                  <WorkflowNav />
                </div>
              )}

              {/* Right side controls */}
              <div className="flex items-center gap-2">
                <DataModeToggle />
                <ThemeToggle />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-8 flex justify-center">
        <a
          href="https://github.com/your-repo/speckit-ui"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-stone-400 dark:text-stone-500 hover:text-stone-600 dark:hover:text-stone-400 transition-colors group"
        >
          <span className="text-xs">Powered by</span>
          <div className="w-5 h-5 rounded bg-stone-300 dark:bg-stone-600 flex items-center justify-center transition-colors group-hover:bg-stone-400 dark:group-hover:bg-stone-500">
            <Layers className="w-3 h-3 text-stone-100 dark:text-stone-900" strokeWidth={1.5} />
          </div>
          <span className="text-xs font-medium">SpecKit UI</span>
        </a>
      </footer>
    </div>
  )
}
