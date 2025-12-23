import { Layers, FilePlus, FolderSearch, Shield } from 'lucide-react'
import { WorkflowCard } from '@/components/workflow/WorkflowCard'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { DataModeToggle } from '@/components/layout/DataModeToggle'
import { useProjectStore } from '@/stores/projectStore'

export function WelcomePage() {
  const setWorkflow = useProjectStore((state) => state.setWorkflow)

  return (
    <div className="min-h-screen bg-background animate-fade-in flex flex-col">
      {/* Header */}
      <header className="border-b border-stone-200 dark:border-stone-800 bg-card/80 backdrop-blur-sm">
        <div className="px-6 py-4 flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-stone-900 dark:bg-stone-100 flex items-center justify-center">
              <Layers className="w-5 h-5 text-white dark:text-stone-900" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                HybrIQ
              </h1>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                AI-Powered Development Framework
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <DataModeToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="max-w-3xl w-full space-y-8">
          {/* Hero */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-semibold text-stone-900 dark:text-stone-100">
              Welcome to HybrIQ Framework
            </h2>
            <p className="text-lg text-stone-600 dark:text-stone-400 max-w-xl mx-auto">
              Choose your workflow to get started with AI-powered specification-driven development.
            </p>
          </div>

          {/* Workflow cards */}
          <div className="grid gap-6 md:grid-cols-3">
            <WorkflowCard
              title="New Project"
              description="Build from scratch with specs"
              icon={<FilePlus className="w-6 h-6" strokeWidth={1.5} />}
              path="/new/product"
              variant="primary"
              onClick={() => setWorkflow('new')}
              features={[
                'Define product vision',
                'Create design system',
                'Build section by section',
              ]}
            />

            <WorkflowCard
              title="Existing Project"
              description="Bring under spec control"
              icon={<FolderSearch className="w-6 h-6" strokeWidth={1.5} />}
              path="/existing/analyze"
              onClick={() => setWorkflow('existing')}
              features={[
                'Analyze codebase',
                'Map sections',
                'Identify gaps',
              ]}
            />

            <WorkflowCard
              title="QA Audit"
              description="Quality check completed apps"
              icon={<Shield className="w-6 h-6" strokeWidth={1.5} />}
              path="/qa/audit"
              variant="accent"
              onClick={() => setWorkflow('qa')}
              features={[
                'Code quality analysis',
                'Security audit (OWASP)',
                'Test coverage report',
              ]}
            />
          </div>

          {/* Quick tip */}
          <div className="text-center">
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Tip: Use the{' '}
              <span className="font-medium text-stone-700 dark:text-stone-300">
                Mock/Live toggle
              </span>{' '}
              in the header to switch between demo data and real file system.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 flex justify-center">
        <div className="flex items-center gap-2 text-stone-400 dark:text-stone-500">
          <span className="text-xs">Powered by</span>
          <div className="w-5 h-5 rounded bg-stone-300 dark:bg-stone-600 flex items-center justify-center">
            <Layers className="w-3 h-3 text-stone-100 dark:text-stone-900" strokeWidth={1.5} />
          </div>
          <span className="text-xs font-medium">HybrIQ Framework</span>
        </div>
      </footer>
    </div>
  )
}
