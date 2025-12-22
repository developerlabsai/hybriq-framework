import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useMockMode } from '@/stores/projectStore'
import { Target, Map, Cpu, ChevronRight, Check } from 'lucide-react'

export function ProductPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()

  // Mock data for demo
  const mockData = {
    hasVision: true,
    hasRoadmap: true,
    hasTechStack: false,
    vision: {
      name: 'StackGTM',
      description: 'AI-powered go-to-market platform for SaaS startups',
      problems: ['Manual GTM processes', 'Disconnected tools', 'No AI assistance'],
    },
    roadmap: [
      { id: 'auth', title: 'Authentication', priority: 1 },
      { id: 'dashboard', title: 'Dashboard', priority: 2 },
      { id: 'campaigns', title: 'Campaigns', priority: 3 },
    ],
  }

  const data = isMock ? mockData : mockData

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
            Product Planning
          </h1>
          <p className="text-stone-600 dark:text-stone-400 mt-1">
            Define your product vision, roadmap, and technology stack
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {/* Vision */}
          <Card className={data.hasVision ? 'border-lime-500' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                    <Target className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Product Vision
                      {data.hasVision && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Problem, users, unique value proposition</CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {data.hasVision ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasVision && (
              <CardContent className="pt-0">
                <div className="pl-13 space-y-2 text-sm text-stone-600 dark:text-stone-400">
                  <p><strong className="text-stone-900 dark:text-stone-100">{data.vision.name}</strong> - {data.vision.description}</p>
                  <p className="text-xs">Problems: {data.vision.problems.join(', ')}</p>
                </div>
              </CardContent>
            )}
          </Card>

          {/* Roadmap */}
          <Card className={data.hasRoadmap ? 'border-lime-500' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                    <Map className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Product Roadmap
                      {data.hasRoadmap && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Feature sections and priorities</CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {data.hasRoadmap ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasRoadmap && (
              <CardContent className="pt-0">
                <div className="pl-13 space-y-1">
                  {data.roadmap.map((section, i) => (
                    <div key={section.id} className="flex items-center gap-2 text-sm">
                      <span className="text-stone-400">{i + 1}.</span>
                      <span className="text-stone-900 dark:text-stone-100">{section.title}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>

          {/* Tech Stack */}
          <Card className={data.hasTechStack ? 'border-lime-500' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Technology Stack
                      {data.hasTechStack && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Frontend, backend, database, styling</CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {data.hasTechStack ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Next phase button */}
        <Button
          className="w-full gap-2"
          size="lg"
          onClick={() => navigate('/new/design-system')}
          disabled={!data.hasVision || !data.hasRoadmap}
        >
          Continue to Design System
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </AppLayout>
  )
}
