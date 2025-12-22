import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useMockMode } from '@/stores/projectStore'
import { Palette, Type, Component, ChevronRight, Check } from 'lucide-react'

export function DesignSystemPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()

  const mockData = {
    hasColors: true,
    hasTypography: true,
    hasComponents: false,
    colors: {
      primary: '#1C1917',
      secondary: '#65A30D',
      accent: '#0D9488',
    },
    typography: {
      heading: 'DM Sans',
      body: 'DM Sans',
      mono: 'IBM Plex Mono',
    },
  }

  const data = isMock ? mockData : mockData

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
            Design System
          </h1>
          <p className="text-stone-600 dark:text-stone-400 mt-1">
            Define colors, typography, and component specifications
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {/* Colors */}
          <Card className={data.hasColors ? 'border-lime-500' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                    <Palette className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Color Tokens
                      {data.hasColors && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Primary, secondary, accent, and semantic colors</CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {data.hasColors ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasColors && (
              <CardContent className="pt-0">
                <div className="pl-13 flex gap-3">
                  {Object.entries(data.colors).map(([name, color]) => (
                    <div key={name} className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded border border-stone-200 dark:border-stone-700"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-xs text-stone-500 capitalize">{name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>

          {/* Typography */}
          <Card className={data.hasTypography ? 'border-lime-500' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                    <Type className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Typography
                      {data.hasTypography && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Fonts, sizes, weights, line heights</CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {data.hasTypography ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasTypography && (
              <CardContent className="pt-0">
                <div className="pl-13 text-sm text-stone-600 dark:text-stone-400">
                  <span className="font-medium text-stone-900 dark:text-stone-100">Heading:</span> {data.typography.heading} |{' '}
                  <span className="font-medium text-stone-900 dark:text-stone-100">Body:</span> {data.typography.body} |{' '}
                  <span className="font-medium text-stone-900 dark:text-stone-100">Mono:</span> {data.typography.mono}
                </div>
              </CardContent>
            )}
          </Card>

          {/* Components */}
          <Card className={data.hasComponents ? 'border-lime-500' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                    <Component className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Components
                      {data.hasComponents && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Button, Input, Card, Modal specifications</CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {data.hasComponents ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Next phase button */}
        <Button
          className="w-full gap-2"
          size="lg"
          onClick={() => navigate('/new/sections')}
          disabled={!data.hasColors}
        >
          Continue to Sections
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </AppLayout>
  )
}
