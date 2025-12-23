import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useMockMode } from '@/stores/projectStore'
import { useToast } from '@/components/ui/toast'
import {
  FileText, Copy, ChevronRight, Loader2, CheckCircle2,
  Clock, AlertCircle, RefreshCw
} from 'lucide-react'
import { cn } from '@/lib/utils'

type SpecStatus = 'pending' | 'generating' | 'complete' | 'error'

interface SectionSpec {
  id: string
  name: string
  fileCount: number
  status: SpecStatus
  specPath?: string
  lastGenerated?: string
}

// Mock section specs
const mockSectionSpecs: SectionSpec[] = [
  {
    id: 'auth',
    name: 'Authentication',
    fileCount: 8,
    status: 'complete',
    specPath: 'specs/sections/auth/specification.md',
    lastGenerated: '2024-01-15T10:30:00Z'
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    fileCount: 12,
    status: 'complete',
    specPath: 'specs/sections/dashboard/specification.md',
    lastGenerated: '2024-01-14T15:45:00Z'
  },
  {
    id: 'users',
    name: 'User Management',
    fileCount: 6,
    status: 'pending',
  },
  {
    id: 'settings',
    name: 'Settings',
    fileCount: 4,
    status: 'pending',
  }
]

function getStatusIcon(status: SpecStatus) {
  switch (status) {
    case 'complete': return <CheckCircle2 className="w-4 h-4 text-lime-500" />
    case 'generating': return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
    case 'error': return <AlertCircle className="w-4 h-4 text-rose-500" />
    case 'pending': return <Clock className="w-4 h-4 text-stone-400" />
  }
}

function getStatusBadge(status: SpecStatus) {
  switch (status) {
    case 'complete': return <Badge variant="success">Complete</Badge>
    case 'generating': return <Badge variant="info">Generating...</Badge>
    case 'error': return <Badge variant="error">Error</Badge>
    case 'pending': return <Badge variant="default">Pending</Badge>
  }
}

export function SpecsPage() {
  const isMock = useMockMode()
  const { success, info } = useToast()
  const [sections, setSections] = useState<SectionSpec[]>([])
  const [loading, setLoading] = useState(true)
  const [generatingAll, setGeneratingAll] = useState(false)

  useEffect(() => {
    loadSections()
  }, [isMock])

  async function loadSections() {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 500))
    setSections(mockSectionSpecs)
    setLoading(false)
  }

  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command)
      success('Command Copied', `Run in Claude Code: ${command}`)
    } catch {
      info('Command', command)
    }
  }

  async function handleGenerateSpec(section: SectionSpec) {
    const command = `/reverse-spec ${section.id}`
    copyCommand(command)
  }

  async function handleGenerateAll() {
    setGeneratingAll(true)
    const command = '/reverse-spec --all'
    if (isMock) {
      success('Mock Mode', `Would run: ${command}`)
      // Simulate generation
      await new Promise(resolve => setTimeout(resolve, 2000))
    } else {
      copyCommand(command)
    }
    setGeneratingAll(false)
  }

  async function handleRegenerateSpec(section: SectionSpec) {
    const command = `/reverse-spec ${section.id} --force`
    copyCommand(command)
  }

  const completedCount = sections.filter(s => s.status === 'complete').length
  const pendingCount = sections.filter(s => s.status === 'pending').length

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Reverse Specifications
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Generate specifications from existing code
            </p>
          </div>
          <Badge variant={isMock ? 'warning' : 'success'}>
            {isMock ? 'Mock Mode' : 'Live Mode'}
          </Badge>
        </div>

        {/* Progress */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="py-4 text-center">
              <div className="text-3xl font-bold text-stone-900 dark:text-stone-100">
                {sections.length}
              </div>
              <div className="text-sm text-stone-500">Total Sections</div>
            </CardContent>
          </Card>
          <Card className={completedCount > 0 ? 'border-lime-200 dark:border-lime-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", completedCount > 0 ? "text-lime-600" : "text-stone-400")}>
                {completedCount}
              </div>
              <div className="text-sm text-stone-500">Specs Generated</div>
            </CardContent>
          </Card>
          <Card className={pendingCount > 0 ? 'border-amber-200 dark:border-amber-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", pendingCount > 0 ? "text-amber-600" : "text-stone-400")}>
                {pendingCount}
              </div>
              <div className="text-sm text-stone-500">Pending</div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        {pendingCount > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Generate specs for all pending sections</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleGenerateAll} disabled={generatingAll}>
                {generatingAll ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <Copy className="w-4 h-4 mr-2" />
                )}
                Generate All Pending ({pendingCount})
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Sections List */}
        <Card>
          <CardHeader>
            <CardTitle>Sections</CardTitle>
            <CardDescription>Click a section to generate or regenerate its specification</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sections.map(section => (
                <div
                  key={section.id}
                  onClick={() => section.status === 'complete'
                    ? handleRegenerateSpec(section)
                    : handleGenerateSpec(section)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-all",
                    "hover:shadow-md hover:scale-[1.005]",
                    "border-stone-200 dark:border-stone-700"
                  )}
                >
                  {/* Icon */}
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    section.status === 'complete'
                      ? "bg-lime-50 dark:bg-lime-950/30"
                      : "bg-stone-100 dark:bg-stone-800"
                  )}>
                    <FileText className={cn(
                      "w-5 h-5",
                      section.status === 'complete' ? "text-lime-600" : "text-stone-400"
                    )} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-stone-900 dark:text-stone-100">
                        {section.name}
                      </span>
                      {getStatusBadge(section.status)}
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-sm text-stone-500">
                      <span>{section.fileCount} files</span>
                      {section.specPath && (
                        <code className="px-1.5 py-0.5 bg-stone-100 dark:bg-stone-800 rounded text-xs">
                          {section.specPath}
                        </code>
                      )}
                    </div>
                  </div>

                  {/* Status and Action */}
                  <div className="flex items-center gap-2 shrink-0">
                    {getStatusIcon(section.status)}
                    {section.status === 'complete' ? (
                      <RefreshCw className="w-4 h-4 text-stone-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-stone-400" />
                    )}
                    <ChevronRight className="w-4 h-4 text-stone-400" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Step */}
        {completedCount === sections.length && (
          <Card className="bg-lime-50 dark:bg-lime-950/20 border-lime-200 dark:border-lime-800">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-lime-600" />
                  <div>
                    <h3 className="font-medium text-stone-900 dark:text-stone-100">
                      All specs generated!
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      Ready to identify gaps in your codebase
                    </p>
                  </div>
                </div>
                <Button onClick={() => copyCommand('/identify-gaps')}>
                  Identify Gaps
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
