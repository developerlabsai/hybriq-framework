import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useMockMode } from '@/stores/projectStore'
import { useToast } from '@/components/ui/toast'
import {
  CheckCircle, ChevronRight, Loader2, CheckCircle2,
  XCircle, AlertCircle, Play, RefreshCw
} from 'lucide-react'
import { cn } from '@/lib/utils'

type CheckStatus = 'pending' | 'running' | 'passed' | 'failed' | 'warning'

interface ValidationCheck {
  id: string
  name: string
  description: string
  status: CheckStatus
  details?: string
  command: string
}

interface ValidationResult {
  overallStatus: 'passed' | 'failed' | 'partial'
  checks: ValidationCheck[]
  timestamp: string
}

// Mock validation results
const mockValidation: ValidationResult = {
  overallStatus: 'partial',
  timestamp: new Date().toISOString(),
  checks: [
    {
      id: 'spec-compliance',
      name: 'Spec Compliance',
      description: 'Code matches specifications',
      status: 'passed',
      details: 'All sections match their specifications',
      command: '/validate --check spec'
    },
    {
      id: 'standards',
      name: 'Standards Adherence',
      description: 'Code follows project standards',
      status: 'passed',
      details: 'All coding standards met',
      command: '/validate --check standards'
    },
    {
      id: 'tests',
      name: 'Test Coverage',
      description: 'Tests pass and meet coverage threshold',
      status: 'warning',
      details: 'Coverage at 72%, target is 80%',
      command: '/validate --check tests'
    },
    {
      id: 'security',
      name: 'Security Scan',
      description: 'No critical security vulnerabilities',
      status: 'passed',
      details: 'No critical or high vulnerabilities found',
      command: '/validate --check security'
    },
    {
      id: 'build',
      name: 'Build Success',
      description: 'Application builds without errors',
      status: 'passed',
      details: 'Build completed successfully',
      command: '/validate --check build'
    },
    {
      id: 'lint',
      name: 'Lint Check',
      description: 'No linting errors or warnings',
      status: 'passed',
      details: 'No linting issues found',
      command: '/validate --check lint'
    }
  ]
}

function getStatusIcon(status: CheckStatus) {
  switch (status) {
    case 'passed': return <CheckCircle2 className="w-5 h-5 text-lime-500" />
    case 'failed': return <XCircle className="w-5 h-5 text-rose-500" />
    case 'warning': return <AlertCircle className="w-5 h-5 text-amber-500" />
    case 'running': return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
    case 'pending': return <CheckCircle className="w-5 h-5 text-stone-300" />
  }
}

function getStatusBadge(status: CheckStatus) {
  switch (status) {
    case 'passed': return <Badge variant="success">Passed</Badge>
    case 'failed': return <Badge variant="error">Failed</Badge>
    case 'warning': return <Badge variant="warning">Warning</Badge>
    case 'running': return <Badge variant="info">Running</Badge>
    case 'pending': return <Badge variant="default">Pending</Badge>
  }
}

export function ValidatePage() {
  const isMock = useMockMode()
  const { success, info } = useToast()
  const [validation, setValidation] = useState<ValidationResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    loadValidation()
  }, [isMock])

  async function loadValidation() {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 500))
    setValidation(mockValidation)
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

  async function runFullValidation() {
    setRunning(true)
    const command = '/validate --all'
    if (isMock) {
      success('Mock Mode', `Would run: ${command}`)
      // Simulate validation
      await new Promise(resolve => setTimeout(resolve, 2000))
    } else {
      copyCommand(command)
    }
    setRunning(false)
  }

  async function rerunCheck(check: ValidationCheck) {
    copyCommand(check.command)
  }

  const passedCount = validation?.checks.filter(c => c.status === 'passed').length || 0
  const failedCount = validation?.checks.filter(c => c.status === 'failed').length || 0
  const warningCount = validation?.checks.filter(c => c.status === 'warning').length || 0
  const totalChecks = validation?.checks.length || 0

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
        </div>
      </AppLayout>
    )
  }

  if (!validation) {
    return (
      <AppLayout>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
                Validate Compliance
              </h1>
              <p className="text-stone-600 dark:text-stone-400 mt-1">
                Verify code against specifications and standards
              </p>
            </div>
            <Badge variant={isMock ? 'warning' : 'success'}>
              {isMock ? 'Mock Mode' : 'Live Mode'}
            </Badge>
          </div>

          <Card className="border-dashed border-2">
            <CardHeader className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-stone-400" />
              </div>
              <CardTitle className="text-stone-500">No Validation Run Yet</CardTitle>
              <CardDescription className="max-w-sm mx-auto">
                Run validation to verify your code meets all requirements.
              </CardDescription>
              <Button className="mt-4" onClick={runFullValidation} disabled={running}>
                {running && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                Run Validation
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
              Validate Compliance
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Verify code against specifications and standards
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={runFullValidation} disabled={running}>
              {running ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Re-run All
            </Button>
            <Badge variant={isMock ? 'warning' : 'success'}>
              {isMock ? 'Mock Mode' : 'Live Mode'}
            </Badge>
          </div>
        </div>

        {/* Overall Status */}
        <Card className={cn(
          validation.overallStatus === 'passed'
            ? 'border-lime-200 dark:border-lime-800 bg-lime-50 dark:bg-lime-950/20'
            : validation.overallStatus === 'failed'
              ? 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/20'
              : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20'
        )}>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {validation.overallStatus === 'passed' ? (
                  <CheckCircle2 className="w-12 h-12 text-lime-600" />
                ) : validation.overallStatus === 'failed' ? (
                  <XCircle className="w-12 h-12 text-rose-600" />
                ) : (
                  <AlertCircle className="w-12 h-12 text-amber-600" />
                )}
                <div>
                  <h2 className={cn(
                    "text-2xl font-bold",
                    validation.overallStatus === 'passed' ? "text-lime-600" :
                    validation.overallStatus === 'failed' ? "text-rose-600" : "text-amber-600"
                  )}>
                    {validation.overallStatus === 'passed' ? 'All Checks Passed' :
                     validation.overallStatus === 'failed' ? 'Validation Failed' :
                     'Validation Incomplete'}
                  </h2>
                  <p className="text-stone-600 dark:text-stone-400">
                    {passedCount} passed, {warningCount} warnings, {failedCount} failed
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-stone-900 dark:text-stone-100">
                  {Math.round((passedCount / totalChecks) * 100)}%
                </div>
                <div className="text-sm text-stone-500">compliance</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className={passedCount > 0 ? 'border-lime-200 dark:border-lime-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", passedCount > 0 ? "text-lime-600" : "text-stone-400")}>
                {passedCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <CheckCircle2 className="w-4 h-4" /> Passed
              </div>
            </CardContent>
          </Card>
          <Card className={warningCount > 0 ? 'border-amber-200 dark:border-amber-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", warningCount > 0 ? "text-amber-600" : "text-stone-400")}>
                {warningCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <AlertCircle className="w-4 h-4" /> Warnings
              </div>
            </CardContent>
          </Card>
          <Card className={failedCount > 0 ? 'border-rose-200 dark:border-rose-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", failedCount > 0 ? "text-rose-600" : "text-stone-400")}>
                {failedCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <XCircle className="w-4 h-4" /> Failed
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4 text-center">
              <div className="text-3xl font-bold text-stone-900 dark:text-stone-100">
                {totalChecks}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <CheckCircle className="w-4 h-4" /> Total Checks
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Checks List */}
        <Card>
          <CardHeader>
            <CardTitle>Validation Checks</CardTitle>
            <CardDescription>Click a check to re-run it individually</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {validation.checks.map(check => (
                <div
                  key={check.id}
                  onClick={() => rerunCheck(check)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-all",
                    "hover:shadow-md hover:scale-[1.005]",
                    check.status === 'passed'
                      ? "border-lime-200 dark:border-lime-800/50"
                      : check.status === 'failed'
                        ? "border-rose-200 dark:border-rose-800/50"
                        : check.status === 'warning'
                          ? "border-amber-200 dark:border-amber-800/50"
                          : "border-stone-200 dark:border-stone-700"
                  )}
                >
                  {/* Status Icon */}
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    check.status === 'passed' ? "bg-lime-50 dark:bg-lime-950/30" :
                    check.status === 'failed' ? "bg-rose-50 dark:bg-rose-950/30" :
                    check.status === 'warning' ? "bg-amber-50 dark:bg-amber-950/30" :
                    "bg-stone-100 dark:bg-stone-800"
                  )}>
                    {getStatusIcon(check.status)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-stone-900 dark:text-stone-100">
                        {check.name}
                      </span>
                      {getStatusBadge(check.status)}
                    </div>
                    <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
                      {check.description}
                    </p>
                    {check.details && (
                      <p className="text-xs text-stone-500 mt-1">
                        {check.details}
                      </p>
                    )}
                  </div>

                  {/* Action */}
                  <div className="flex items-center gap-2 shrink-0">
                    <RefreshCw className="w-4 h-4 text-stone-400" />
                    <ChevronRight className="w-4 h-4 text-stone-400" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Completion */}
        {validation.overallStatus === 'passed' && (
          <Card className="bg-lime-50 dark:bg-lime-950/20 border-lime-200 dark:border-lime-800">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-lime-600" />
                  <div>
                    <h3 className="font-medium text-stone-900 dark:text-stone-100">
                      Validation Complete!
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      Your project is ready for deployment
                    </p>
                  </div>
                </div>
                <Button onClick={() => copyCommand('/export')}>
                  Export Project
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Warnings/Failures */}
        {(failedCount > 0 || warningCount > 0) && (
          <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-6 h-6 text-amber-600" />
                  <div>
                    <h3 className="font-medium text-stone-900 dark:text-stone-100">
                      Issues Found
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      {failedCount > 0 ? `${failedCount} checks failed. ` : ''}
                      {warningCount > 0 ? `${warningCount} warnings. ` : ''}
                      Fix these before proceeding.
                    </p>
                  </div>
                </div>
                <Button onClick={() => copyCommand('/remediate')}>
                  <Play className="w-4 h-4 mr-2" />
                  Fix Issues
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
