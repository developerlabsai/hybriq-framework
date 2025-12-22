import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useMockMode } from '@/stores/projectStore'
import { FolderOpen, FileCode, Database, ChevronRight } from 'lucide-react'

export function AnalysisPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()

  const mockData = {
    analyzed: true,
    stats: {
      files: 127,
      lines: 15420,
      components: 34,
      routes: 12,
    },
    techStack: {
      frontend: 'React 18 + TypeScript',
      styling: 'Tailwind CSS',
      backend: 'Next.js API Routes',
      database: 'PostgreSQL + Prisma',
    },
  }

  const data = isMock ? mockData : mockData

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
            Codebase Analysis
          </h1>
          <p className="text-stone-600 dark:text-stone-400 mt-1">
            Analyze your existing project structure and technology stack
          </p>
        </div>

        {data.analyzed ? (
          <>
            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardContent className="py-4 text-center">
                  <FileCode className="w-6 h-6 mx-auto text-stone-500 mb-2" />
                  <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                    {data.stats.files}
                  </div>
                  <div className="text-xs text-stone-500">Files</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="py-4 text-center">
                  <FileCode className="w-6 h-6 mx-auto text-stone-500 mb-2" />
                  <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                    {(data.stats.lines / 1000).toFixed(1)}k
                  </div>
                  <div className="text-xs text-stone-500">Lines</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="py-4 text-center">
                  <FolderOpen className="w-6 h-6 mx-auto text-stone-500 mb-2" />
                  <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                    {data.stats.components}
                  </div>
                  <div className="text-xs text-stone-500">Components</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="py-4 text-center">
                  <Database className="w-6 h-6 mx-auto text-stone-500 mb-2" />
                  <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                    {data.stats.routes}
                  </div>
                  <div className="text-xs text-stone-500">Routes</div>
                </CardContent>
              </Card>
            </div>

            {/* Tech stack */}
            <Card>
              <CardHeader>
                <CardTitle>Detected Technology Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {Object.entries(data.techStack).map(([key, value]) => (
                    <div key={key} className="flex justify-between p-3 bg-stone-50 dark:bg-stone-800 rounded-lg">
                      <span className="text-sm text-stone-500 capitalize">{key}</span>
                      <span className="text-sm font-medium text-stone-900 dark:text-stone-100">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Next step */}
            <Button
              className="w-full gap-2"
              size="lg"
              onClick={() => navigate('/existing/sections')}
            >
              Continue to Map Sections
              <ChevronRight className="w-4 h-4" />
            </Button>
          </>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Ready to Analyze</CardTitle>
              <CardDescription>
                We'll scan your codebase to detect the technology stack and structure.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="lg">Start Analysis</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
