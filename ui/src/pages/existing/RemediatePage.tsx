import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useMockMode } from '@/stores/projectStore'
import { useToast } from '@/components/ui/toast'
import {
  Wrench, Copy, ChevronRight, Loader2, CheckCircle2,
  Clock, Play, Pause
} from 'lucide-react'
import { cn } from '@/lib/utils'

type FixStatus = 'pending' | 'in_progress' | 'fixed' | 'skipped'
type FixPriority = 'critical' | 'high' | 'medium' | 'low'

interface FixItem {
  id: string
  title: string
  description: string
  priority: FixPriority
  status: FixStatus
  category: string
  location: string
  command: string
}

// Mock fix items from gap analysis
const mockFixItems: FixItem[] = [
  {
    id: 'fix-001',
    title: 'Add input validation',
    description: 'Implement form validation for user inputs',
    priority: 'high',
    status: 'fixed',
    category: 'Security',
    location: 'src/components/forms/',
    command: '/remediate security --issue fix-001'
  },
  {
    id: 'fix-002',
    title: 'Add auth module tests',
    description: 'Write unit tests for authentication module',
    priority: 'high',
    status: 'in_progress',
    category: 'Testing',
    location: 'src/auth/',
    command: '/qa:tests --generate auth'
  },
  {
    id: 'fix-003',
    title: 'Document legacy API',
    description: 'Add specification for legacy endpoint',
    priority: 'medium',
    status: 'pending',
    category: 'Spec',
    location: 'src/api/legacy.ts',
    command: '/remediate spec --issue fix-003'
  },
  {
    id: 'fix-004',
    title: 'Optimize dashboard queries',
    description: 'Fix N+1 query pattern in dashboard',
    priority: 'medium',
    status: 'pending',
    category: 'Performance',
    location: 'src/pages/Dashboard.tsx',
    command: '/remediate performance --issue fix-004'
  },
  {
    id: 'fix-005',
    title: 'Add error boundary',
    description: 'Implement React error boundary for crash protection',
    priority: 'high',
    status: 'fixed',
    category: 'Standards',
    location: 'src/App.tsx',
    command: '/remediate standards --issue fix-005'
  },
  {
    id: 'fix-006',
    title: 'Remove console.log',
    description: 'Remove debug statements from production code',
    priority: 'low',
    status: 'pending',
    category: 'Quality',
    location: 'src/services/',
    command: '/qa:fix --category quality'
  }
]

function getPriorityBadge(priority: FixPriority) {
  const variants: Record<FixPriority, 'error' | 'warning' | 'info' | 'default'> = {
    critical: 'error',
    high: 'warning',
    medium: 'info',
    low: 'default'
  }
  return <Badge variant={variants[priority]} className="capitalize">{priority}</Badge>
}

function getStatusIcon(status: FixStatus) {
  switch (status) {
    case 'fixed': return <CheckCircle2 className="w-4 h-4 text-lime-500" />
    case 'in_progress': return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
    case 'skipped': return <Pause className="w-4 h-4 text-stone-400" />
    case 'pending': return <Clock className="w-4 h-4 text-stone-400" />
  }
}

function getStatusBadge(status: FixStatus) {
  switch (status) {
    case 'fixed': return <Badge variant="success">Fixed</Badge>
    case 'in_progress': return <Badge variant="info">In Progress</Badge>
    case 'skipped': return <Badge variant="default">Skipped</Badge>
    case 'pending': return <Badge variant="default">Pending</Badge>
  }
}

export function RemediatePage() {
  const isMock = useMockMode()
  const { success, info } = useToast()
  const [fixes, setFixes] = useState<FixItem[]>([])
  const [loading, setLoading] = useState(true)
  const [remediating, setRemediating] = useState(false)

  useEffect(() => {
    loadFixes()
  }, [isMock])

  async function loadFixes() {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 500))
    setFixes(mockFixItems)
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

  function handleFixItem(item: FixItem) {
    copyCommand(item.command)
  }

  async function handleRemediateAll() {
    setRemediating(true)
    const command = '/remediate --all'
    if (isMock) {
      success('Mock Mode', `Would run: ${command}`)
      await new Promise(resolve => setTimeout(resolve, 2000))
    } else {
      copyCommand(command)
    }
    setRemediating(false)
  }

  async function handleRemediateHighPriority() {
    const command = '/remediate --priority high'
    copyCommand(command)
  }

  const fixedCount = fixes.filter(f => f.status === 'fixed').length
  const pendingCount = fixes.filter(f => f.status === 'pending').length
  const inProgressCount = fixes.filter(f => f.status === 'in_progress').length
  const progress = fixes.length > 0 ? Math.round((fixedCount / fixes.length) * 100) : 0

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
              Remediate Issues
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Fix identified gaps and bring code into compliance
            </p>
          </div>
          <Badge variant={isMock ? 'warning' : 'success'}>
            {isMock ? 'Mock Mode' : 'Live Mode'}
          </Badge>
        </div>

        {/* Progress */}
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-medium text-stone-900 dark:text-stone-100">
                  Remediation Progress
                </h3>
                <p className="text-sm text-stone-500">
                  {fixedCount} of {fixes.length} issues fixed
                </p>
              </div>
              <span className={cn(
                "text-3xl font-bold",
                progress >= 80 ? "text-lime-600" :
                progress >= 50 ? "text-amber-600" : "text-rose-600"
              )}>
                {progress}%
              </span>
            </div>
            <div className="h-3 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full transition-all duration-500",
                  progress >= 80 ? "bg-lime-500" :
                  progress >= 50 ? "bg-amber-500" : "bg-rose-500"
                )}
                style={{ width: `${progress}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className={fixedCount > 0 ? 'border-lime-200 dark:border-lime-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-2xl font-bold", fixedCount > 0 ? "text-lime-600" : "text-stone-400")}>
                {fixedCount}
              </div>
              <div className="text-xs text-stone-500 flex items-center justify-center gap-1 mt-1">
                <CheckCircle2 className="w-3 h-3" /> Fixed
              </div>
            </CardContent>
          </Card>
          <Card className={inProgressCount > 0 ? 'border-blue-200 dark:border-blue-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-2xl font-bold", inProgressCount > 0 ? "text-blue-600" : "text-stone-400")}>
                {inProgressCount}
              </div>
              <div className="text-xs text-stone-500 flex items-center justify-center gap-1 mt-1">
                <Loader2 className="w-3 h-3" /> In Progress
              </div>
            </CardContent>
          </Card>
          <Card className={pendingCount > 0 ? 'border-amber-200 dark:border-amber-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-2xl font-bold", pendingCount > 0 ? "text-amber-600" : "text-stone-400")}>
                {pendingCount}
              </div>
              <div className="text-xs text-stone-500 flex items-center justify-center gap-1 mt-1">
                <Clock className="w-3 h-3" /> Pending
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4 text-center">
              <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {fixes.length}
              </div>
              <div className="text-xs text-stone-500 flex items-center justify-center gap-1 mt-1">
                <Wrench className="w-3 h-3" /> Total
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        {pendingCount > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Process multiple fixes at once</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Button onClick={handleRemediateAll} disabled={remediating}>
                  {remediating ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Play className="w-4 h-4 mr-2" />
                  )}
                  Fix All Pending ({pendingCount})
                </Button>
                <Button variant="outline" onClick={handleRemediateHighPriority}>
                  Fix High Priority Only
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Fixes List */}
        <Card>
          <CardHeader>
            <CardTitle>Issues to Fix</CardTitle>
            <CardDescription>Click an issue to copy its fix command</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {fixes.map(item => (
                <div
                  key={item.id}
                  onClick={() => item.status !== 'fixed' && handleFixItem(item)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-lg border transition-all",
                    item.status === 'fixed'
                      ? "opacity-60"
                      : "cursor-pointer hover:shadow-md hover:scale-[1.005]",
                    "border-stone-200 dark:border-stone-700"
                  )}
                >
                  {/* Icon */}
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    item.status === 'fixed'
                      ? "bg-lime-50 dark:bg-lime-950/30"
                      : item.priority === 'critical' || item.priority === 'high'
                        ? "bg-amber-50 dark:bg-amber-950/30"
                        : "bg-stone-100 dark:bg-stone-800"
                  )}>
                    <Wrench className={cn(
                      "w-5 h-5",
                      item.status === 'fixed' ? "text-lime-600" :
                      item.priority === 'critical' || item.priority === 'high'
                        ? "text-amber-600" : "text-stone-400"
                    )} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-stone-900 dark:text-stone-100">
                        {item.title}
                      </span>
                      {getPriorityBadge(item.priority)}
                      {getStatusBadge(item.status)}
                      <Badge variant="default" className="text-xs">{item.category}</Badge>
                    </div>
                    <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
                      {item.description}
                    </p>
                    <code className="text-xs text-stone-500 mt-1 inline-block">
                      {item.location}
                    </code>
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-2 shrink-0">
                    {getStatusIcon(item.status)}
                    {item.status !== 'fixed' && (
                      <>
                        <Copy className="w-4 h-4 text-stone-400" />
                        <ChevronRight className="w-4 h-4 text-stone-400" />
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Step */}
        {fixedCount === fixes.length && (
          <Card className="bg-lime-50 dark:bg-lime-950/20 border-lime-200 dark:border-lime-800">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-lime-600" />
                  <div>
                    <h3 className="font-medium text-stone-900 dark:text-stone-100">
                      All issues fixed!
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      Ready to validate your code
                    </p>
                  </div>
                </div>
                <Button onClick={() => copyCommand('/validate')}>
                  Run Validation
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
