import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useMockMode } from '@/stores/projectStore'
import { useToast } from '@/components/ui/toast'
import {
  Search, AlertTriangle, AlertCircle, Info, CheckCircle2,
  Copy, ChevronRight, Loader2, FileCode, Shield, TestTube,
  Zap, Code2, RefreshCw
} from 'lucide-react'
import { cn } from '@/lib/utils'

type GapSeverity = 'critical' | 'high' | 'medium' | 'low'
type GapCategory = 'spec' | 'standards' | 'testing' | 'security' | 'performance' | 'quality'

interface GapIssue {
  id: string
  title: string
  description: string
  severity: GapSeverity
  category: GapCategory
  location: string
  command: string
}

interface GapAnalysis {
  score: number
  issues: GapIssue[]
  timestamp: string
}

// Mock gap analysis data
const mockGapAnalysis: GapAnalysis = {
  score: 72,
  timestamp: new Date().toISOString(),
  issues: [
    {
      id: 'gap-001',
      title: 'Missing input validation',
      description: 'Form inputs lack proper validation before submission',
      severity: 'high',
      category: 'security',
      location: 'src/components/forms/',
      command: '/remediate security --issue gap-001'
    },
    {
      id: 'gap-002',
      title: 'No unit tests for auth module',
      description: 'Authentication module has 0% test coverage',
      severity: 'high',
      category: 'testing',
      location: 'src/auth/',
      command: '/qa:tests --generate auth'
    },
    {
      id: 'gap-003',
      title: 'API endpoint not in spec',
      description: '/api/legacy endpoint exists but is not documented in specification',
      severity: 'medium',
      category: 'spec',
      location: 'src/api/legacy.ts',
      command: '/reverse-spec api'
    },
    {
      id: 'gap-004',
      title: 'N+1 query in dashboard',
      description: 'Dashboard component makes separate queries for each item',
      severity: 'medium',
      category: 'performance',
      location: 'src/pages/Dashboard.tsx:45',
      command: '/remediate performance --issue gap-004'
    },
    {
      id: 'gap-005',
      title: 'Console.log statements in production',
      description: 'Multiple debug statements found in production code',
      severity: 'low',
      category: 'quality',
      location: 'src/services/',
      command: '/qa:fix --category quality'
    },
    {
      id: 'gap-006',
      title: 'Missing error boundary',
      description: 'No error boundaries exist to catch component errors',
      severity: 'high',
      category: 'standards',
      location: 'src/App.tsx',
      command: '/remediate standards --issue gap-006'
    },
    {
      id: 'gap-007',
      title: 'Hardcoded API URL',
      description: 'API base URL is hardcoded instead of using environment variable',
      severity: 'medium',
      category: 'quality',
      location: 'src/services/api.ts:5',
      command: '/remediate quality --issue gap-007'
    },
    {
      id: 'gap-008',
      title: 'Missing ARIA labels',
      description: 'Interactive elements lack accessibility labels',
      severity: 'low',
      category: 'standards',
      location: 'src/components/ui/',
      command: '/qa:fix --category accessibility'
    }
  ]
}

function getSeverityIcon(severity: GapSeverity) {
  switch (severity) {
    case 'critical': return <AlertTriangle className="w-4 h-4" />
    case 'high': return <AlertCircle className="w-4 h-4" />
    case 'medium': return <Info className="w-4 h-4" />
    case 'low': return <CheckCircle2 className="w-4 h-4" />
  }
}

function getSeverityColor(severity: GapSeverity): string {
  switch (severity) {
    case 'critical': return 'text-rose-600 bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
    case 'high': return 'text-amber-600 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
    case 'medium': return 'text-blue-600 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800'
    case 'low': return 'text-stone-600 bg-stone-50 dark:bg-stone-800/50 border-stone-200 dark:border-stone-700'
  }
}

function getCategoryIcon(category: GapCategory) {
  switch (category) {
    case 'spec': return <FileCode className="w-4 h-4" />
    case 'standards': return <Code2 className="w-4 h-4" />
    case 'testing': return <TestTube className="w-4 h-4" />
    case 'security': return <Shield className="w-4 h-4" />
    case 'performance': return <Zap className="w-4 h-4" />
    case 'quality': return <Code2 className="w-4 h-4" />
  }
}

function getSeverityBadge(severity: GapSeverity) {
  const variants: Record<GapSeverity, 'error' | 'warning' | 'info' | 'default'> = {
    critical: 'error',
    high: 'warning',
    medium: 'info',
    low: 'default'
  }
  return <Badge variant={variants[severity]} className="capitalize">{severity}</Badge>
}

export function GapsPage() {
  const isMock = useMockMode()
  const { success, info } = useToast()
  const [gapAnalysis, setGapAnalysis] = useState<GapAnalysis | null>(null)
  const [loading, setLoading] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null)

  useEffect(() => {
    loadGapAnalysis()
  }, [isMock])

  async function loadGapAnalysis() {
    setLoading(true)
    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 500))
    setGapAnalysis(mockGapAnalysis)
    setLoading(false)
  }

  async function runAnalysis() {
    setAnalyzing(true)
    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 1500))
    setGapAnalysis(mockGapAnalysis)
    setAnalyzing(false)
    success('Analysis Complete', `Found ${mockGapAnalysis.issues.length} issues`)
  }

  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command)
      success('Command Copied', `Run in Claude Code: ${command}`)
    } catch {
      info('Command', command)
    }
  }

  function handleRemediateIssue(issue: GapIssue) {
    setSelectedIssue(issue.id)
    copyCommand(issue.command)
  }

  function handleRemediateAll() {
    const command = '/remediate --all'
    if (isMock) {
      success('Mock Mode', `Would run: ${command}`)
    } else {
      copyCommand(command)
    }
  }

  const filteredIssues = gapAnalysis?.issues.filter(issue => {
    if (activeTab === 'all') return true
    if (activeTab === 'critical') return issue.severity === 'critical' || issue.severity === 'high'
    return issue.category === activeTab
  }) || []

  const criticalCount = gapAnalysis?.issues.filter(i => i.severity === 'critical').length || 0
  const highCount = gapAnalysis?.issues.filter(i => i.severity === 'high').length || 0
  const mediumCount = gapAnalysis?.issues.filter(i => i.severity === 'medium').length || 0
  const lowCount = gapAnalysis?.issues.filter(i => i.severity === 'low').length || 0

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
        </div>
      </AppLayout>
    )
  }

  if (!gapAnalysis) {
    return (
      <AppLayout>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
                Identify Gaps
              </h1>
              <p className="text-stone-600 dark:text-stone-400 mt-1">
                Find issues and improvement opportunities
              </p>
            </div>
            <Badge variant={isMock ? 'warning' : 'success'}>
              {isMock ? 'Mock Mode' : 'Live Mode'}
            </Badge>
          </div>

          <Card className="border-dashed border-2">
            <CardHeader className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-stone-400" />
              </div>
              <CardTitle className="text-stone-500">No Gap Analysis Yet</CardTitle>
              <CardDescription className="max-w-sm mx-auto">
                Run gap analysis to compare your code against specifications and standards.
              </CardDescription>
              <Button className="mt-4" onClick={runAnalysis} disabled={analyzing}>
                {analyzing && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                Run Gap Analysis
              </Button>
            </CardHeader>
          </Card>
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
              Identify Gaps
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              {gapAnalysis.issues.length} issues found across your codebase
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={runAnalysis} disabled={analyzing}>
              {analyzing ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Re-analyze
            </Button>
            <Badge variant={isMock ? 'warning' : 'success'}>
              {isMock ? 'Mock Mode' : 'Live Mode'}
            </Badge>
          </div>
        </div>

        {/* Score and Stats */}
        <div className="grid gap-4 md:grid-cols-5">
          <Card className="md:col-span-1">
            <CardContent className="py-4 text-center">
              <div className={cn(
                "text-4xl font-bold",
                gapAnalysis.score >= 80 ? "text-lime-600" :
                gapAnalysis.score >= 60 ? "text-amber-600" : "text-rose-600"
              )}>
                {gapAnalysis.score}
              </div>
              <div className="text-xs text-stone-500 mt-1">Overall Score</div>
            </CardContent>
          </Card>
          <Card className={criticalCount > 0 ? 'border-rose-200 dark:border-rose-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-2xl font-bold", criticalCount > 0 ? "text-rose-600" : "text-stone-400")}>
                {criticalCount}
              </div>
              <div className="text-xs text-stone-500">Critical</div>
            </CardContent>
          </Card>
          <Card className={highCount > 0 ? 'border-amber-200 dark:border-amber-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-2xl font-bold", highCount > 0 ? "text-amber-600" : "text-stone-400")}>
                {highCount}
              </div>
              <div className="text-xs text-stone-500">High</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4 text-center">
              <div className={cn("text-2xl font-bold", mediumCount > 0 ? "text-blue-600" : "text-stone-400")}>
                {mediumCount}
              </div>
              <div className="text-xs text-stone-500">Medium</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4 text-center">
              <div className="text-2xl font-bold text-stone-400">
                {lowCount}
              </div>
              <div className="text-xs text-stone-500">Low</div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        {(criticalCount > 0 || highCount > 0) && (
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Fix critical and high priority issues first</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Button onClick={handleRemediateAll}>
                  <Copy className="w-4 h-4 mr-2" />
                  Remediate All Issues
                </Button>
                <Button variant="outline" onClick={() => copyCommand('/remediate --priority high')}>
                  Fix High Priority Only
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Issues List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Issues</CardTitle>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="critical">Critical/High</TabsTrigger>
                  <TabsTrigger value="security">Security</TabsTrigger>
                  <TabsTrigger value="testing">Testing</TabsTrigger>
                  <TabsTrigger value="quality">Quality</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            {filteredIssues.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-lime-500 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-stone-900 dark:text-stone-100">
                  No Issues Found
                </h3>
                <p className="text-stone-500 dark:text-stone-400 mt-1">
                  No issues match this filter.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredIssues.map(issue => (
                  <div
                    key={issue.id}
                    onClick={() => handleRemediateIssue(issue)}
                    className={cn(
                      "flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-all",
                      "hover:shadow-md hover:scale-[1.005]",
                      selectedIssue === issue.id
                        ? "ring-2 ring-lime-500 border-lime-500"
                        : "border-stone-200 dark:border-stone-700"
                    )}
                  >
                    {/* Severity Icon */}
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border",
                      getSeverityColor(issue.severity)
                    )}>
                      {getSeverityIcon(issue.severity)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-stone-900 dark:text-stone-100">
                          {issue.title}
                        </span>
                        {getSeverityBadge(issue.severity)}
                        <Badge variant="default" className="text-xs capitalize flex items-center gap-1">
                          {getCategoryIcon(issue.category)}
                          {issue.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
                        {issue.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-stone-500">
                        <code className="px-1.5 py-0.5 bg-stone-100 dark:bg-stone-800 rounded">
                          {issue.location}
                        </code>
                      </div>
                    </div>

                    {/* Action */}
                    <div className="flex items-center gap-1 text-stone-400 shrink-0">
                      <Copy className="w-4 h-4" />
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Next Step */}
        <Card className="bg-lime-50 dark:bg-lime-950/20 border-lime-200 dark:border-lime-800">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-stone-900 dark:text-stone-100">
                  Ready to fix issues?
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400">
                  Click any issue to copy its fix command, then run in Claude Code
                </p>
              </div>
              <Button onClick={() => copyCommand('/remediate')}>
                Start Remediation
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
