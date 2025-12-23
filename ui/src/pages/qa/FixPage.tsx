import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useMockMode } from '@/stores/projectStore'
import { useToast } from '@/components/ui/toast'
import { dataService } from '@/services/dataService'
import type { FixReport } from '@/types/qa'
import {
  Check, FileEdit, AlertTriangle, Loader2, Copy, ChevronRight,
  AlertCircle, Info, CheckCircle2, Clock, ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'

type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'skipped'
type TaskPriority = 'critical' | 'high' | 'medium' | 'low'

interface FixTask {
  id: string
  title: string
  description: string
  category: string
  priority: TaskPriority
  file: string
  line?: number
  status: TaskStatus
  command: string
}

// Mock tasks based on fix report categories
function generateTasksFromReport(report: FixReport): FixTask[] {
  const tasks: FixTask[] = []
  let id = 1

  report.results.forEach(result => {
    // Generate tasks for remaining issues in each category
    for (let i = 0; i < result.remaining; i++) {
      const priority = result.category === 'Security' ? 'critical' :
                       result.category === 'TypeErrors' ? 'high' :
                       result.category === 'Linting' ? 'medium' : 'low'

      tasks.push({
        id: `task-${id++}`,
        title: `Fix ${result.category} issue ${i + 1}`,
        description: getDescriptionForCategory(result.category),
        category: result.category,
        priority,
        file: getExampleFile(result.category),
        line: Math.floor(Math.random() * 200) + 1,
        status: 'pending',
        command: `/qa:fix --category ${result.category.toLowerCase()}`
      })
    }
  })

  return tasks.sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 }
    return priorityOrder[a.priority] - priorityOrder[b.priority]
  })
}

function getDescriptionForCategory(category: string): string {
  const descriptions: Record<string, string> = {
    'Linting': 'ESLint rule violation that affects code consistency',
    'TypeErrors': 'TypeScript type error that could cause runtime issues',
    'Security': 'Security vulnerability that needs immediate attention',
    'Accessibility': 'WCAG accessibility issue affecting user experience',
    'Performance': 'Performance issue impacting load time or responsiveness',
  }
  return descriptions[category] || 'Code quality issue that needs review'
}

function getExampleFile(category: string): string {
  const files: Record<string, string> = {
    'Linting': 'src/components/Button.tsx',
    'TypeErrors': 'src/lib/utils.ts',
    'Security': 'src/api/auth.ts',
    'Accessibility': 'src/components/Modal.tsx',
    'Performance': 'src/hooks/useData.ts',
  }
  return files[category] || 'src/index.ts'
}

function getPriorityColor(priority: TaskPriority): string {
  switch (priority) {
    case 'critical': return 'text-rose-600 bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
    case 'high': return 'text-amber-600 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
    case 'medium': return 'text-blue-600 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800'
    case 'low': return 'text-stone-600 bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700'
  }
}

function getPriorityIcon(priority: TaskPriority) {
  switch (priority) {
    case 'critical': return <AlertCircle className="w-4 h-4" />
    case 'high': return <AlertTriangle className="w-4 h-4" />
    case 'medium': return <Info className="w-4 h-4" />
    case 'low': return <CheckCircle2 className="w-4 h-4" />
  }
}

export function FixPage() {
  const isMock = useMockMode()
  const { success, info } = useToast()
  const [report, setReport] = useState<FixReport | null>(null)
  const [tasks, setTasks] = useState<FixTask[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTask, setSelectedTask] = useState<string | null>(null)

  useEffect(() => {
    dataService.setMode(isMock)
    loadReport()
  }, [isMock])

  async function loadReport() {
    setLoading(true)
    try {
      const data = await dataService.getFixReport()
      setReport(data)
      setTasks(generateTasksFromReport(data))
    } finally {
      setLoading(false)
    }
  }

  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command)
      success('Command Copied', `Run in Claude Code: ${command}`)
    } catch {
      info('Command', command)
    }
  }

  function handleFixTask(task: FixTask) {
    if (isMock) {
      success('Mock Mode', `Would run: ${task.command}`)
    } else {
      copyCommand(task.command)
    }
  }

  function handleFixAll() {
    const command = '/qa:fix --all'
    if (isMock) {
      success('Mock Mode', `Would run: ${command}`)
    } else {
      copyCommand(command)
    }
  }

  function handleFixCategory(category: string) {
    const command = `/qa:fix --category ${category.toLowerCase()}`
    if (isMock) {
      success('Mock Mode', `Would run: ${command}`)
    } else {
      copyCommand(command)
    }
  }

  if (loading || !report) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
        </div>
      </AppLayout>
    )
  }

  const criticalCount = tasks.filter(t => t.priority === 'critical').length
  const highCount = tasks.filter(t => t.priority === 'high').length
  const pendingCount = tasks.filter(t => t.status === 'pending').length

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Fix Issues
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Review and fix identified issues with Claude Code
            </p>
          </div>
          <Badge variant={isMock ? 'warning' : 'success'}>
            {isMock ? 'Mock Mode' : 'Live Mode'}
          </Badge>
        </div>

        {/* Info banner */}
        {!isMock && (
          <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>How it works:</strong> Click on a task to copy the fix command.
              Paste it in Claude Code to review and apply the fix with full control.
            </p>
          </div>
        )}

        {/* Summary Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="py-4 text-center">
              <div className="text-3xl font-bold text-stone-900 dark:text-stone-100">
                {pendingCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <Clock className="w-4 h-4" />
                Tasks Pending
              </div>
            </CardContent>
          </Card>
          <Card className={criticalCount > 0 ? 'border-rose-200 dark:border-rose-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", criticalCount > 0 ? "text-rose-600" : "text-stone-400")}>
                {criticalCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <AlertCircle className="w-4 h-4" />
                Critical
              </div>
            </CardContent>
          </Card>
          <Card className={highCount > 0 ? 'border-amber-200 dark:border-amber-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", highCount > 0 ? "text-amber-600" : "text-stone-400")}>
                {highCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <AlertTriangle className="w-4 h-4" />
                High Priority
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4 text-center">
              <div className="text-3xl font-bold text-lime-600">
                {report.totalFixed}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <Check className="w-4 h-4" />
                Already Fixed
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Fix multiple issues at once by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button onClick={handleFixAll}>
                {isMock ? null : <Copy className="w-4 h-4 mr-2" />}
                Fix All Issues
              </Button>
              {report.results.filter(r => r.remaining > 0).map(result => (
                <Button
                  key={result.category}
                  variant="outline"
                  onClick={() => handleFixCategory(result.category)}
                >
                  {isMock ? null : <Copy className="w-4 h-4 mr-2" />}
                  Fix {result.category} ({result.remaining})
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Task List */}
        <Card>
          <CardHeader>
            <CardTitle>Tasks to Review</CardTitle>
            <CardDescription>
              Click a task to copy the fix command to clipboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            {tasks.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-lime-500 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-stone-900 dark:text-stone-100">
                  All Clear!
                </h3>
                <p className="text-stone-500 dark:text-stone-400 mt-1">
                  No issues found that need fixing.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {tasks.map(task => (
                  <div
                    key={task.id}
                    onClick={() => {
                      setSelectedTask(task.id)
                      handleFixTask(task)
                    }}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-all",
                      "hover:shadow-md hover:scale-[1.01]",
                      selectedTask === task.id
                        ? "ring-2 ring-lime-500 border-lime-500"
                        : "border-stone-200 dark:border-stone-700",
                      getPriorityColor(task.priority)
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                      task.priority === 'critical' ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-600' :
                      task.priority === 'high' ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-600' :
                      task.priority === 'medium' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600' :
                      'bg-stone-100 dark:bg-stone-700 text-stone-600'
                    )}>
                      {getPriorityIcon(task.priority)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-stone-900 dark:text-stone-100 truncate">
                          {task.title}
                        </span>
                        <Badge variant="default" className="shrink-0 text-xs">
                          {task.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-stone-600 dark:text-stone-400 truncate mt-0.5">
                        {task.description}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-stone-500 dark:text-stone-500 flex items-center gap-1">
                          <FileEdit className="w-3 h-3" />
                          {task.file}
                          {task.line && `:${task.line}`}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        variant={task.priority === 'critical' ? 'error' :
                                task.priority === 'high' ? 'warning' : 'default'}
                        className="capitalize"
                      >
                        {task.priority}
                      </Badge>
                      {isMock ? (
                        <ExternalLink className="w-5 h-5 text-stone-400" />
                      ) : (
                        <Copy className="w-5 h-5 text-stone-400" />
                      )}
                      <ChevronRight className="w-5 h-5 text-stone-400" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Verification Status */}
        <Card>
          <CardHeader>
            <CardTitle>Last Verification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-600 dark:text-stone-400">Linter</span>
              <div
                className={cn(
                  'flex items-center gap-1 text-sm font-medium',
                  report.linterPassed ? 'text-lime-600' : 'text-rose-600'
                )}
              >
                {report.linterPassed ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                {report.linterPassed ? 'Passed' : 'Issues Found'}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-600 dark:text-stone-400">Tests</span>
              <div
                className={cn(
                  'flex items-center gap-1 text-sm font-medium',
                  report.testsPassed ? 'text-lime-600' : 'text-rose-600'
                )}
              >
                {report.testsPassed ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                {report.testsPassed ? 'Passed' : 'Issues Found'}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-600 dark:text-stone-400">Build</span>
              <div
                className={cn(
                  'flex items-center gap-1 text-sm font-medium',
                  report.buildPassed ? 'text-lime-600' : 'text-rose-600'
                )}
              >
                {report.buildPassed ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                {report.buildPassed ? 'Passed' : 'Issues Found'}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
